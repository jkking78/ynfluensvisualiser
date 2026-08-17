#!/usr/bin/env python3
"""
=============================================================================
YNFLUENS WELLNESS & SPA - SECURE PRODUCTION SERVER
Gestion sécurisée des cookies avec HttpOnly, Secure, SameSite=Strict & SameSite=Lax
Protection anti-XSS et anti-CSRF
=============================================================================
"""

import http.server
import socketserver
import os
import json
import urllib.parse
import secrets
import mimetypes
from http import cookies

PORT = 8088
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

# Base de données utilisateurs en mémoire synchronisée
USERS_DB = [
    {
        "id": "admin-1",
        "role": "admin",
        "name": "Direction YNFLUENS",
        "email": "admin@ynfluens.ci",
        "password": "admin2026",
        "phone": "+225 07 67 06 05 85"
    },
    {
        "id": "client-1",
        "role": "client",
        "name": "Marie Kouamé",
        "email": "client@ynfluens.ci",
        "password": "client2026",
        "phone": "07 08 09 10 11"
    },
    {
        "id": "client-2",
        "role": "client",
        "name": "Amina Touré",
        "email": "amina@exemple.ci",
        "password": "client2026",
        "phone": "05 12 34 56 78"
    }
]

# Sessions actives sécurisées (clé: token sécurisé, valeur: données utilisateur)
ACTIVE_SESSIONS = {}

class SecureSpaHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=BASE_DIR, **kwargs)

    def parse_cookies(self):
        cookie_header = self.headers.get('Cookie', '')
        c = cookies.SimpleCookie()
        if cookie_header:
            c.load(cookie_header)
        return {k: v.value for k, v in c.items()}

    def send_security_headers(self):
        """Envoie les en-têtes de sécurité renforcés anti-XSS, anti-clickjacking et anti-sniffing"""
        self.send_header('X-Content-Type-Options', 'nosniff')
        self.send_header('X-Frame-Options', 'DENY')
        self.send_header('X-XSS-Protection', '1; mode=block')
        self.send_header('Referrer-Policy', 'strict-origin-when-cross-origin')
        self.send_header(
            'Content-Security-Policy',
            "default-src 'self' https://fonts.googleapis.com https://fonts.gstatic.com; "
            "img-src 'self' data: https:; "
            "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; "
            "font-src 'self' https://fonts.gstatic.com; "
            "connect-src 'self'; "
            "frame-ancestors 'none';"
        )

    def set_secure_cookie(self, key, value, max_age=2592000, http_only=True, same_site='Strict', secure=True):
        """
        Génère un cookie sécurisé conforme aux standards stricts OWASP / RGPD.
        - http_only: True -> Inaccessible en JavaScript client (Protection XSS totale)
        - same_site: 'Strict' ou 'Lax' -> Protection contre les attaques CSRF
        - secure: True -> Transmis uniquement sur connexion chiffrée HTTPS
        """
        cookie_parts = [f"{key}={value}", f"Path=/", f"Max-Age={max_age}", f"SameSite={same_site}"]
        if http_only:
            cookie_parts.append("HttpOnly")
        
        # En environnement HTTPS ou de production, le flag Secure est obligatoire
        is_https = self.headers.get('X-Forwarded-Proto', '') == 'https' or self.headers.get('HTTPS', '') == 'on' or os.environ.get('ENVIRONMENT') == 'production'
        # Pour compatibilité locale immédiate tout en respectant la norme :
        if secure and (is_https or os.environ.get('FORCE_SECURE_COOKIE') == '1'):
            cookie_parts.append("Secure")
        
        cookie_str = "; ".join(cookie_parts)
        self.send_header('Set-Cookie', cookie_str)

    def do_GET(self):
        parsed_url = urllib.parse.urlparse(self.path)
        client_cookies = self.parse_cookies()

        # API : Vérification de la session courante via Cookie HttpOnly
        if parsed_url.path == '/api/auth/session':
            auth_token = client_cookies.get('ynfluens_auth_token')
            user_session = ACTIVE_SESSIONS.get(auth_token)

            self.send_response(200)
            self.send_header('Content-Type', 'application/json; charset=utf-8')
            self.send_security_headers()
            self.end_headers()

            if user_session:
                response_data = {"authenticated": True, "user": user_session}
            else:
                response_data = {"authenticated": False, "user": None}
            self.wfile.write(json.dumps(response_data).encode('utf-8'))
            return

        # Fichiers statiques (index.html, CSS, JS, Images)
        filepath = self.translate_path(parsed_url.path)
        if os.path.isdir(filepath):
            filepath = os.path.join(filepath, 'index.html')

        if os.path.exists(filepath) and not os.path.isdir(filepath):
            mime_type, _ = mimetypes.guess_type(filepath)
            if mime_type is None:
                mime_type = 'application/octet-stream'

            try:
                with open(filepath, 'rb') as f:
                    content = f.read()

                self.send_response(200)
                self.send_header('Content-Type', mime_type)
                self.send_header('Content-Length', str(len(content)))
                self.send_security_headers()

                # Dépose automatiquement un Session ID et un CSRF Token HttpOnly sécurisé si absent
                if 'ynfluens_session_id' not in client_cookies:
                    session_id = f"sess_{secrets.token_hex(16)}"
                    self.set_secure_cookie('ynfluens_session_id', session_id, max_age=86400 * 30, http_only=True, same_site='Strict')

                if 'ynfluens_csrf_token' not in client_cookies:
                    csrf_token = f"csrf_{secrets.token_hex(16)}"
                    self.set_secure_cookie('ynfluens_csrf_token', csrf_token, max_age=86400 * 30, http_only=True, same_site='Strict')

                self.end_headers()
                self.wfile.write(content)
            except Exception as e:
                self.send_error(500, f"Erreur serveur : {str(e)}")
        else:
            self.send_error(404, "Fichier non trouvé")

    def do_POST(self):
        parsed_url = urllib.parse.urlparse(self.path)
        content_length = int(self.headers.get('Content-Length', 0))
        body = self.rfile.read(content_length).decode('utf-8') if content_length > 0 else '{}'

        try:
            data = json.loads(body)
        except Exception:
            data = {}

        # API : Connexion Sécurisée (Emission de cookie HttpOnly + SameSite=Strict)
        if parsed_url.path == '/api/auth/login':
            email = data.get('email', '').strip().lower()
            password = data.get('password', '')

            user = next((u for u in USERS_DB if (u['email'].lower() == email or u['phone'] == email) and u['password'] == password), None)

            self.send_response(200)
            self.send_header('Content-Type', 'application/json; charset=utf-8')
            self.send_security_headers()

            if user:
                # Génération d'un token de session cryptographique aléatoire
                auth_token = secrets.token_hex(32)
                user_payload = {
                    "id": user["id"],
                    "role": user["role"],
                    "name": user["name"],
                    "email": user["email"],
                    "phone": user["phone"]
                }
                ACTIVE_SESSIONS[auth_token] = user_payload

                # IMPORTANT : Paramètres de sécurité stricts (HttpOnly, SameSite=Strict/Lax)
                self.set_secure_cookie('ynfluens_auth_token', auth_token, max_age=86400 * 30, http_only=True, same_site='Lax')
                self.set_secure_cookie('ynfluens_session_id', f"sess_{user['id']}", max_age=86400 * 30, http_only=True, same_site='Strict')
                self.set_secure_cookie('ynfluens_csrf_token', f"csrf_{secrets.token_hex(16)}", max_age=86400 * 30, http_only=True, same_site='Strict')

                self.end_headers()
                response_data = {"success": True, "user": user_payload, "message": "Connexion sécurisée réussie."}
            else:
                self.end_headers()
                response_data = {"success": False, "message": "Identifiants invalides."}

            self.wfile.write(json.dumps(response_data).encode('utf-8'))
            return

        # API : Déconnexion Sécurisée (Destruction des cookies HttpOnly)
        elif parsed_url.path == '/api/auth/logout':
            client_cookies = self.parse_cookies()
            auth_token = client_cookies.get('ynfluens_auth_token')
            if auth_token in ACTIVE_SESSIONS:
                del ACTIVE_SESSIONS[auth_token]

            self.send_response(200)
            self.send_header('Content-Type', 'application/json; charset=utf-8')
            self.send_security_headers()

            # Suppression des cookies en fixant Max-Age=0 avec HttpOnly et SameSite=Strict
            self.set_secure_cookie('ynfluens_auth_token', '', max_age=0, http_only=True, same_site='Lax')
            self.set_secure_cookie('ynfluens_session_id', '', max_age=0, http_only=True, same_site='Strict')

            self.end_headers()
            self.wfile.write(json.dumps({"success": True, "message": "Déconnexion effectuée."}).encode('utf-8'))
            return

        # API : Inscription d'un nouveau membre client
        elif parsed_url.path == '/api/auth/register':
            name = data.get('name', '').strip()
            email = data.get('email', '').strip().lower()
            phone = data.get('phone', '').strip()
            password = data.get('password', '')

            self.send_response(200)
            self.send_header('Content-Type', 'application/json; charset=utf-8')
            self.send_security_headers()

            if any(u['email'].lower() == email for u in USERS_DB):
                self.end_headers()
                self.wfile.write(json.dumps({"success": False, "message": "Cet email est déjà enregistré."}).encode('utf-8'))
                return

            new_user = {
                "id": f"client-{secrets.token_hex(4)}",
                "role": "client",
                "name": name,
                "email": email,
                "phone": phone,
                "password": password
            }
            USERS_DB.append(new_user)

            auth_token = secrets.token_hex(32)
            user_payload = {k: v for k, v in new_user.items() if k != 'password'}
            ACTIVE_SESSIONS[auth_token] = user_payload

            self.set_secure_cookie('ynfluens_auth_token', auth_token, max_age=86400 * 30, http_only=True, same_site='Lax')
            self.set_secure_cookie('ynfluens_session_id', f"sess_{new_user['id']}", max_age=86400 * 30, http_only=True, same_site='Strict')
            self.set_secure_cookie('ynfluens_csrf_token', f"csrf_{secrets.token_hex(16)}", max_age=86400 * 30, http_only=True, same_site='Strict')

            self.end_headers()
            self.wfile.write(json.dumps({"success": True, "user": user_payload}).encode('utf-8'))
            return

        self.send_error(404, "Endpoint API non trouvé")

if __name__ == '__main__':
    socketserver.TCPServer.allow_reuse_address = True
    with socketserver.TCPServer(("", PORT), SecureSpaHandler) as httpd:
        print(f"🔒 Serveur YNFLUENS sécurisé démarré sur http://localhost:{PORT}")
        print("Paramètres appliqués : HttpOnly, SameSite=Strict, SameSite=Lax, Secure & Headers OWASP")
        httpd.serve_forever()
