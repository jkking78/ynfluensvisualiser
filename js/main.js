/**
 * ==========================================================================
 * YNFLUENS WELLNESS & SPA - MASTER JAVASCRIPT
 * Architecture ES6+ : Réservation 7j/7 jusqu'à 22h, Espaces Client & Admin,
 * Suivi de Soins à Double Déclenchement & Validation Admin
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  initStore();
  initSpotlightGlow();
  initHeaderAndNav();
  initMobileMenu();
  initStatsCounter();
  initDiagnosticQuiz();
  initServicesAccordions();
  initBeforeAfterSlider();
  initBookingModal();
  initAuthAndPortals();
  initCookieSystem();
  initSmoothScroll();
});

/* --------------------------------------------------------------------------
   0. LOCAL STORE & DATABASE INITIALIZATION
   -------------------------------------------------------------------------- */
const STORE_KEYS = {
  USERS: 'ynfluens_users_v2',
  SESSION: 'ynfluens_session_v2',
  APPOINTMENTS: 'ynfluens_appointments_v2',
  SUIVIS: 'ynfluens_suivis_v2',
  SERVICES: 'ynfluens_services_v2',
};

const SPA_PHONE = '2250767060585';

function initStore() {
  // Initial Services Catalog (Reprenant l'ancien et nouveau catalogue YNFLUENS)
  if (!localStorage.getItem(STORE_KEYS.SERVICES)) {
    const defaultServices = [
      {
        id: 'srv-visage-1',
        name: 'Soin Visage Hydra-Glow Prestige',
        category: 'visage',
        categoryLabel: 'Visage & Éclat',
        price: '35 000 FCFA',
        duration: '60 minutes',
        objective: 'Éclat instantané, détoxification cutanée, resserrement des pores et hydratation repulpante sans éviction.',
        description: 'Véritable rituel rénovateur pour peaux exposées au climat tropical. Hydro-dermabrasion douce, extraction indolore, infusion d’acide hyaluronique pur et luminothérapie LED.',
        steps: [
          'Double nettoyage botanique & bain de vapeur d’ozone',
          'Exfoliation enzymatique & désincrustation douce',
          'Infusion d’actifs repulpants & sérum antioxydant',
          'Modelage relaxant aux pierres de quartz & masque LED'
        ],
        active: true,
        popular: true
      },
      {
        id: 'srv-visage-2',
        name: 'Soin Expert Visage Gamme Académie & Éclat Suprême',
        category: 'visage',
        categoryLabel: 'Visage & Académie',
        price: '40 000 FCFA',
        duration: '75 minutes',
        objective: 'Régénération cellulaire profonde, atténuation des ridules et uniformisation du teint.',
        description: 'Protocole exclusif utilisant les produits de la prestigieuse Gamme Académie. Masque collagène bio-actif et modelage liftant manuel.',
        steps: [
          'Diagnostic de peau informatisé & démaquillage doux',
          'Gommage végétal doux aux micro-billes',
          'Application du sérum tenseur Gamme Académie',
          'Masque thermo-actif régénérant & crème protectrice'
        ],
        active: true,
        popular: false
      },
      {
        id: 'srv-visage-3',
        name: 'Soin Visage Détox Purifiant & Anti-Imperfections',
        category: 'visage',
        categoryLabel: 'Visage & Éclat',
        price: '30 000 FCFA',
        duration: '60 minutes',
        objective: 'Matification longue durée, assainissement des pores et réduction des brillances.',
        description: 'Soin ciblé pour peaux mixtes à grasses. Masque purifiant à l’argile verte volcanique et bain de vapeur purifiante.',
        steps: [
          'Nettoyage purifiant moussant aux extraits d’arbre à thé',
          'Extraction minutieuse des impuretés & haute fréquence',
          'Masque purifiant matifiant & apaisant',
          'Fluide hydratant non comédogène & protection UV'
        ],
        active: true,
        popular: false
      },
      {
        id: 'srv-hammam-1',
        name: 'Hammam Impérial & Gommage au Savon Noir',
        category: 'hammam',
        categoryLabel: 'Hammam & Corps',
        price: '30 000 FCFA',
        duration: '75 minutes',
        objective: 'Élimination radicale des peaux mortes, purification des pores et régénération cellulaire totale.',
        description: 'Immergez-vous dans la chaleur bienfaisante de notre hammam traditionnel marbré à Cocody. Enduction au savon noir d’eucalyptus et gommage kessa vigoureux.',
        steps: [
          'Bain de vapeur humide et relaxation aux huiles essentielles',
          'Application du savon noir naturel à l’eucalyptus',
          'Gommage corporel tonique au gant Kessa stérilisé',
          'Enveloppement au rhassoul et rinçage à l’eau de rose'
        ],
        active: true,
        popular: true
      },
      {
        id: 'srv-hammam-2',
        name: 'Gommage Corps aux Sels Précieux & Karité Pur',
        category: 'hammam',
        categoryLabel: 'Hammam & Corps',
        price: '28 000 FCFA',
        duration: '45 minutes',
        objective: 'Grain de peau infiniment soyeux, élimination des rugosités et nutrition en profondeur.',
        description: 'Exfoliation revigorante combinant sels marins et beurre de karité bio ivoirien chauffé aux agrumes.',
        steps: [
          'Brumisation florale d’accueil et réchauffement cutané',
          'Gommage circulaire aux cristaux de sel et karité fouetté',
          'Douche à jets massants tièdes délassants',
          'Onction finale d’huile satinée parfumée'
        ],
        active: true,
        popular: false
      },
      {
        id: 'srv-massage-1',
        name: 'Massage Signature Relaxant YNFLUENS',
        category: 'massage',
        categoryLabel: 'Massage Relaxant',
        price: '40 000 FCFA',
        duration: '60 - 90 minutes',
        objective: 'Libération des tensions nerveuses, décontraction musculaire profonde et lâcher-prise émotionnel.',
        description: 'Alliance subtile d’effleurages balinais, de pétrissages suédois et de pierres volcaniques chaudes le long de la colonne vertébrale.',
        steps: [
          'Bain de pieds chaud aux sels minéraux et lavande',
          'Choix de l’élixir d’huile tiède (Fleur d’oranger ou Cèdre)',
          'Massage personnalisé corps entier dos, jambes et crâne',
          'Application de pierres chaudes et réveil en douceur'
        ],
        active: true,
        popular: true
      },
      {
        id: 'srv-massage-2',
        name: 'Massage aux Pierres Chaudes Volcaniques',
        category: 'massage',
        categoryLabel: 'Massage Pierres Chaudes',
        price: '45 000 FCFA',
        duration: '75 minutes',
        objective: 'Détente musculaire intense, dissolution des blocages énergétiques et élimination du stress.',
        description: 'Pierres de basalte chauffées disposées sur les méridiens d’énergie et glissées avec une huile précieuse.',
        steps: [
          'Onction initiale d’huile tiède de sésame et lavande',
          'Placement des pierres chaudes sur les chakras majeurs',
          'Modelage fluide et enveloppant avec les galets chauds',
          'Relaxation finale et tisane bio détoxifiante'
        ],
        active: true,
        popular: false
      },
      {
        id: 'srv-coiffure-1',
        name: 'Soin Capillaire Profond Botox/Hydra & Brushing VIP',
        category: 'coiffure',
        categoryLabel: 'Coiffure & Soins',
        price: '30 000 FCFA',
        duration: '90 minutes',
        objective: 'Réparation intense de la fibre capillaire, brillance miroir et coiffage impeccable.',
        description: 'Bain d’huiles végétales, soin botox enrichi en kératine sous casque micro-vapeur et brushing soyeux.',
        steps: [
          'Diagnostic cuir chevelu et shampooing purifiant',
          'Application mèche à mèche du soin botox réparateur',
          'Activation thermique par micro-vapeur hydratante',
          'Brushing haute tenue ou coiffage personnalisé'
        ],
        active: true,
        popular: false
      },
      {
        id: 'srv-coiffure-2',
        name: 'Coiffure & Entretien Cheveux Nappy Bio',
        category: 'coiffure',
        categoryLabel: 'Coiffure Nappy',
        price: '25 000 FCFA',
        duration: '60 minutes',
        objective: 'Sublimation des boucles naturelles, hydratation des textures crépues et frisées.',
        description: 'Rituel spécialisé pour cheveux naturels : démêlage doux, nutrition intense au beurre de mangue et karité brut.',
        steps: [
          'Shampooing clarifiant sans sulfate',
          'Bain d’huile chaud & masque démêlant aux extraits naturels',
          'Définition des boucles ou tresses protectrices soignées',
          'Sérum de scellage d’hydratation et brillance'
        ],
        active: true,
        popular: false
      },
      {
        id: 'srv-cils-1',
        name: 'Extension de Cils Volume Russe & Pose Cils à Cils',
        category: 'cils-sourcils',
        categoryLabel: 'Cils & Sourcils',
        price: '30 000 FCFA',
        duration: '90 minutes',
        objective: 'Regard intense, courbure sur-mesure et tenue longue durée sans mascara.',
        description: 'Pose professionnelle de bouquets ultra-légers en soie pour un regard glamour et un effet étoffé naturel.',
        steps: [
          'Dégraissage et pose des patchs hydrogel protecteurs',
          'Cartographie du regard et choix de la courbure',
          'Pose méticuleuse cil par cil avec colle médicale hypoallergénique',
          'Brossage de finition et fixation'
        ],
        active: true,
        popular: true
      },
      {
        id: 'srv-cils-2',
        name: 'Restructuration Sourcils & Microblading Haute Précision',
        category: 'cils-sourcils',
        categoryLabel: 'Cils & Sourcils',
        price: '35 000 FCFA',
        duration: '60 minutes',
        objective: 'Ligne de sourcils parfaite, comblement des clairsemés et harmonie du visage.',
        description: 'Tracé personnalisé selon la morphologie du visage, épilation au fil et restructuration poil par poil.',
        steps: [
          'Mesure morphologique du visage au compas doré',
          'Épilation nette au fil de coton et à la pince de précision',
          'Pigmentation ou teinture henné végétal sur-mesure',
          'Gel fixateur et conseils d’entretien'
        ],
        active: true,
        popular: false
      },
      {
        id: 'srv-maquillage-1',
        name: 'Maquillage Professionnel Événementiel & Soirée Glamour',
        category: 'maquillage',
        categoryLabel: 'Maquillage',
        price: '25 000 FCFA',
        duration: '45 minutes',
        objective: 'Mise en beauté sophistiquée, teint zéro défaut résistant à la chaleur et éclairage photo.',
        description: 'Sublimez vos soirées avec un maquillage haute tenue adapté à votre carnation et votre tenue.',
        steps: [
          'Préparation de la peau avec base lissante fixatrice',
          'Correction du teint haute couvrance & contouring subtil',
          'Mise en valeur des yeux (smoky ou cut-crease) & lèvres',
          'Fixateur anti-transfert longue tenue'
        ],
        active: true,
        popular: false
      },
      {
        id: 'srv-onglerie-1',
        name: 'Mani-Pédi Spa Prestige & Pose Semi-Permanent',
        category: 'onglerie',
        categoryLabel: 'Onglerie & Spa',
        price: '25 000 FCFA',
        duration: '75 minutes',
        objective: 'Mains et pieds impeccables, cuticules soignées et tenue éclatante 3 semaines.',
        description: 'Nettoyage russe des cuticules, gommage exfoliant doux, modelage relaxant au beurre de mangue et pose de vernis.',
        steps: [
          'Bain émollient et limage sur-mesure de l’ongle',
          'Nettoyage cuticules russe et ponçage délicat',
          'Massage nourrissant mains & avant-bras',
          'Pose de base protectrice, couleur et top coat miroir'
        ],
        active: true,
        popular: true
      },
      {
        id: 'srv-epilation-1',
        name: 'Épilation Douceur Cire Végétale Peaux Sensibles',
        category: 'epilation',
        categoryLabel: 'Épilation Douceur',
        price: '18 000 FCFA',
        duration: '45 minutes',
        objective: 'Précision nette, repousse ralentie et zéro irritation même sur zones sensibles.',
        description: 'Cire végétale à la camomille et calendula respectant la sensibilité cutanée, sérum apaisant post-épilation.',
        steps: [
          'Désinfection et talcage protecteur de la zone',
          'Application de la cire tiède pelable ultra-douce',
          'Retrait précis et net sans casser le poil',
          'Huile apaisante anti-repousse et massage réconfortant'
        ],
        active: true,
        popular: false
      },
      {
        id: 'srv-maries-1',
        name: 'Rituel Nuptial & Soin des Mariés Haute Couture',
        category: 'maries',
        categoryLabel: 'Packs Mariés',
        price: '95 000 FCFA',
        duration: '180 minutes (3h)',
        objective: 'Rayonner pour le plus beau jour de votre vie avec une préparation holistique tout-en-un.',
        description: 'Privatisation d’une cabine prestige, hammam oriental, gommage satiné, soin visage Hydra-Glow, massage complet et mise en beauté.',
        steps: [
          'Accueil VIP avec coupe sans alcool, macarons et peignoir brodé',
          'Hammam privé & Gommage intégral au savon noir et kessa',
          'Soin Visage Hydra-Glow illuminateur spécial photo',
          'Massage relaxant aux huiles tièdes + Onglerie Prestige'
        ],
        active: true,
        popular: true
      },
      {
        id: 'srv-networking-1',
        name: 'Privatisation Sanctuaire & Afterwork VIP (Sur Devis)',
        category: 'networking',
        categoryLabel: 'Privatisation & Club',
        price: '150 000 FCFA',
        duration: 'Demi-Journée / Soirée',
        objective: 'Événement d’affaires ou privé exclusif combinant détente et networking haut de gamme.',
        description: 'Mise à disposition privative de nos installations (Hammam, lounge, cabines) avec service traiteur bien-être.',
        steps: [
          'Accueil personnalisé des invités et remise des pass VIP',
          'Accès libre aux rituels spa et détente encadrés',
          'Cocktail dînatoire détox & bar à infusions premium',
          'Session d’échanges d’affaires et networking feutré'
        ],
        active: true,
        popular: false
      }
    ];
    localStorage.setItem(STORE_KEYS.SERVICES, JSON.stringify(defaultServices));
  }
  // Initial Users
  if (!localStorage.getItem(STORE_KEYS.USERS)) {
    const defaultUsers = [
      {
        id: 'admin-1',
        role: 'admin',
        name: 'Direction YNFLUENS',
        email: 'admin@ynfluens.ci',
        password: 'admin2026',
        phone: '+225 07 67 06 05 85',
      },
      {
        id: 'client-1',
        role: 'client',
        name: 'Marie Kouamé',
        email: 'client@ynfluens.ci',
        password: 'client2026',
        phone: '07 08 09 10 11',
      },
      {
        id: 'client-2',
        role: 'client',
        name: 'Amina Touré',
        email: 'amina@exemple.ci',
        password: 'client2026',
        phone: '05 12 34 56 78',
      },
    ];
    localStorage.setItem(STORE_KEYS.USERS, JSON.stringify(defaultUsers));
  }

  // Initial Appointments (Including Night slots up to 22h)
  if (!localStorage.getItem(STORE_KEYS.APPOINTMENTS)) {
    const defaultAppointments = [
      {
        id: 'apt-1',
        clientId: 'client-1',
        clientName: 'Marie Kouamé',
        clientPhone: '07 08 09 10 11',
        service: 'Soin Visage Hydra-Glow Prestige',
        price: '35 000 FCFA',
        date: '2026-08-25',
        timeSlot: '20:00',
        notes: 'Séance nocturne après le travail',
        status: 'confirmed',
        createdAt: '2026-08-17',
      },
      {
        id: 'apt-2',
        clientId: 'client-1',
        clientName: 'Marie Kouamé',
        clientPhone: '07 08 09 10 11',
        service: 'Hammam Impérial & Gommage au Savon Noir',
        price: '30 000 FCFA',
        date: '2026-08-12',
        timeSlot: '17:00',
        notes: 'Rituel détox complet',
        status: 'completed',
        createdAt: '2026-08-10',
      },
      {
        id: 'apt-3',
        clientId: 'client-2',
        clientName: 'Amina Touré',
        clientPhone: '05 12 34 56 78',
        service: 'Rituel Nuptial & Soin des Mariés Haute Couture',
        price: '95 000 FCFA',
        date: '2026-08-28',
        timeSlot: '21:00',
        notes: 'Préparation mariage civil',
        status: 'pending',
        createdAt: '2026-08-17',
      },
    ];
    localStorage.setItem(STORE_KEYS.APPOINTMENTS, JSON.stringify(defaultAppointments));
  }

  // Initial Suivis (Personalized skin & wellness tracking records)
  if (!localStorage.getItem(STORE_KEYS.SUIVIS)) {
    const defaultSuivis = [
      {
        id: 'suivi-1',
        clientId: 'client-1',
        clientName: 'Marie Kouamé',
        clientPhone: '07 08 09 10 11',
        service: 'Soin Visage Hydra-Glow Prestige',
        date: '2026-08-13',
        status: 'validated',
        clientNotes: 'Ma peau est beaucoup plus nette et lumineuse. Légère sensation de tiraillement le matin au réveil.',
        adminNotes: 'Diagnostic Thérapeute : Réaction normale après micro-exfoliation enzymatique. Le renouvellement cellulaire est actif.',
        routine: 'Appliquer l’élixir hydratant au karité bio matin et soir. Toujours appliquer une protection solaire SPF50 avant toute sortie.',
        validatedBy: 'Direction YNFLUENS',
        updatedAt: '2026-08-14',
      },
      {
        id: 'suivi-2',
        clientId: 'client-1',
        clientName: 'Marie Kouamé',
        clientPhone: '07 08 09 10 11',
        service: 'Hammam Impérial & Gommage au Savon Noir',
        date: '2026-08-17',
        status: 'pending',
        clientNotes: 'Je souhaiterais un conseil de soin corporel pour maintenir l’effet satiné après ma séance de hammam.',
        adminNotes: '',
        routine: '',
        validatedBy: '',
        updatedAt: '2026-08-17',
      },
    ];
    localStorage.setItem(STORE_KEYS.SUIVIS, JSON.stringify(defaultSuivis));
  }
}

function getStore(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch (e) {
    return [];
  }
}

function setStore(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

function getCurrentSession() {
  try {
    return JSON.parse(localStorage.getItem(STORE_KEYS.SESSION)) || null;
  } catch (e) {
    return null;
  }
}

function setSession(user) {
  if (user) {
    localStorage.setItem(STORE_KEYS.SESSION, JSON.stringify(user));
  } else {
    localStorage.removeItem(STORE_KEYS.SESSION);
  }
  updateHeaderAuthState();
}

/* --------------------------------------------------------------------------
   1. SPOTLIGHT GLOW CURSOR (DESKTOP)
   -------------------------------------------------------------------------- */
function initSpotlightGlow() {
  const glow = document.querySelector('.spotlight-glow');
  if (!glow) return;

  if (window.matchMedia('(pointer: fine)').matches) {
    document.body.classList.add('has-mouse');
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let currentX = mouseX;
    let currentY = mouseY;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    const animateGlow = () => {
      currentX += (mouseX - currentX) * 0.1;
      currentY += (mouseY - currentY) * 0.1;
      glow.style.left = `${currentX}px`;
      glow.style.top = `${currentY}px`;
      requestAnimationFrame(animateGlow);
    };
    requestAnimationFrame(animateGlow);
  }
}

/* --------------------------------------------------------------------------
   2. HEADER & STICKY NAVIGATION
   -------------------------------------------------------------------------- */
function initHeaderAndNav() {
  const header = document.querySelector('.site-header');
  const navLinks = document.querySelectorAll('.desktop-nav .nav-link');
  const sections = document.querySelectorAll('section[id]');

  const handleScroll = () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    let currentSectionId = '';
    const scrollPosition = window.scrollY + 120;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPosition >= top && scrollPosition < top + height) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}

/* --------------------------------------------------------------------------
   3. MOBILE NAVIGATION MENU OVERLAY
   -------------------------------------------------------------------------- */
function initMobileMenu() {
  const hamburgerBtn = document.querySelector('.hamburger-btn');
  const mobileMenu = document.querySelector('.mobile-menu-overlay');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');
  const mobileAuthBtn = document.querySelector('#mobile-auth-btn');

  if (!hamburgerBtn || !mobileMenu) return;

  const toggleMenu = () => {
    const isOpen = mobileMenu.classList.contains('open');
    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  };

  const openMenu = () => {
    hamburgerBtn.classList.add('active');
    hamburgerBtn.setAttribute('aria-expanded', 'true');
    mobileMenu.classList.add('open');
    document.body.classList.add('modal-open');
  };

  const closeMenu = () => {
    hamburgerBtn.classList.remove('active');
    hamburgerBtn.setAttribute('aria-expanded', 'false');
    mobileMenu.classList.remove('open');
    document.body.classList.remove('modal-open');
  };

  hamburgerBtn.addEventListener('click', toggleMenu);

  mobileLinks.forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  if (mobileAuthBtn) {
    mobileAuthBtn.addEventListener('click', () => {
      closeMenu();
      handleMemberAccessClick();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
      closeMenu();
    }
  });
}

/* --------------------------------------------------------------------------
   4. ANIMATED STATS COUNTER
   -------------------------------------------------------------------------- */
function initStatsCounter() {
  const statNumbers = document.querySelectorAll('.stat-number');
  if (!statNumbers.length) return;

  const animateCounter = (el) => {
    const target = parseInt(el.getAttribute('data-target'), 10);
    const duration = 1800;
    const startTime = performance.now();

    const updateCount = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const currentVal = Math.floor(easeOut * target);

      el.textContent = currentVal.toLocaleString('fr-FR');

      if (progress < 1) {
        requestAnimationFrame(updateCount);
      } else {
        el.textContent = target.toLocaleString('fr-FR');
      }
    };

    requestAnimationFrame(updateCount);
  };

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const numbers = entry.target.querySelectorAll('.stat-number');
          numbers.forEach((num) => animateCounter(num));
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  const statsBanner = document.querySelector('.stats-banner');
  if (statsBanner) {
    observer.observe(statsBanner);
  }
}

/* --------------------------------------------------------------------------
   5. DIAGNOSTIC QUIZ (LEAD MAGNET)
   -------------------------------------------------------------------------- */
function initDiagnosticQuiz() {
  const optionButtons = document.querySelectorAll('.quiz-option-btn');
  const resultPanel = document.querySelector('.quiz-result-panel');
  const questionContainer = document.querySelector('.quiz-question-container');
  const resetBtn = document.querySelector('.quiz-reset-btn');

  if (!optionButtons.length || !resultPanel) return;

  const recommendations = {
    visage: {
      serviceName: 'Soin Visage Hydra-Glow Prestige',
      price: '35 000 FCFA',
      duration: '60 min',
      badge: 'Recommandation Ciblée : Éclat & Teint Purifié',
      description: 'Protocole haute précision combinant nettoyage profond, micro-exfoliation enzymatique, infusion d’acide hyaluronique pur et luminothérapie LED régénérante.',
      features: [
        'Élimination des toxines & resserrement des pores',
        'Hydratation intense et effet "Glass Skin" immédiat',
        'Luminothérapie LED régulatrice de teint',
        'Massage drainant du visage aux quartz roses'
      ]
    },
    detente: {
      serviceName: 'Massage Signature Relaxant YNFLUENS',
      price: '40 000 FCFA',
      duration: '75 min',
      badge: 'Recommandation Ciblée : Relaxation Profonde & Anti-Stress',
      description: 'Rituel signature holistique associant manoeuvres balinaises enveloppantes, points de pression ciblés et huiles tièdes précieuses d’argan et de fleur d’oranger.',
      features: [
        'Dénouement des tensions cervicales et lombaires',
        'Diffusion d’huiles végétales tiédies et aromathérapie',
        'Harmonisation énergétique et lâcher-prise absolu',
        'Service en nocturne jusqu’à 22h pour décompresser'
      ]
    },
    hammam: {
      serviceName: 'Hammam Impérial & Gommage au Savon Noir',
      price: '30 000 FCFA',
      duration: '75 min',
      badge: 'Recommandation Ciblée : Détox Corporelle & Peau Satinée',
      description: 'L’expérience orientale par excellence dans nos vapeurs d’eucalyptus : gommage vigoureux à la kessa, enveloppement corporel au rhassoul et hydratation au karité ivoirien.',
      features: [
        'Bain de vapeur purifiant infusé à l’eucalyptus',
        'Exfoliation authentique au savon noir naturel',
        'Enveloppement au rhassoul reminéralisant',
        'Nutrition intense au beurre de karité bio'
      ]
    },
    maries: {
      serviceName: 'Rituel Nuptial & Soin des Mariés Haute Couture',
      price: '95 000 FCFA',
      duration: '180 min (3h)',
      badge: 'Recommandation Ciblée : Célébration & Jour J',
      description: 'Le protocole royal complet avant votre grand événement : hammam privé, gommage intégral, soin visage éclat sublimateur, massage relaxant et mise en beauté.',
      features: [
        'Privatisation de cabine VIP et ambiance bougies',
        'Hammam oriental + Gommage corporel satiné',
        'Soin visage éclat illuminateur pour le teint',
        'Massage relaxant aux huiles chaudes + Onglerie Prestige'
      ]
    }
  };

  optionButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const type = btn.getAttribute('data-quiz-target');
      const rec = recommendations[type];
      if (!rec) return;

      optionButtons.forEach((b) => b.classList.remove('selected'));
      btn.classList.add('selected');

      const badgeEl = resultPanel.querySelector('.rec-badge');
      const titleEl = resultPanel.querySelector('.rec-title');
      const priceEl = resultPanel.querySelector('.rec-price');
      const descEl = resultPanel.querySelector('.rec-description');
      const featuresEl = resultPanel.querySelector('.rec-features-list');
      const bookBtn = resultPanel.querySelector('.quiz-book-btn');

      if (badgeEl) badgeEl.textContent = rec.badge;
      if (titleEl) titleEl.textContent = rec.serviceName;
      if (priceEl) priceEl.textContent = `${rec.price} • ${rec.duration}`;
      if (descEl) descEl.textContent = rec.description;

      if (featuresEl) {
        featuresEl.innerHTML = rec.features
          .map(
            (feat) => `
          <div class="rec-feature-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
            <span>${feat}</span>
          </div>
        `
          )
          .join('');
      }

      if (bookBtn) {
        bookBtn.setAttribute('data-service-name', rec.serviceName);
      }

      questionContainer.style.display = 'none';
      resultPanel.classList.add('visible');
      resultPanel.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      resultPanel.classList.remove('visible');
      questionContainer.style.display = 'block';
      optionButtons.forEach((b) => b.classList.remove('selected'));
      questionContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }
}

/* --------------------------------------------------------------------------
   6. SERVICES ENGINE & DYNAMIC CATALOG MANAGEMENT (CLIENT & ADMIN)
   -------------------------------------------------------------------------- */

const ServicesManager = {
  getAll() {
    return getStore(STORE_KEYS.SERVICES) || [];
  },

  getActive() {
    return this.getAll().filter((s) => s.active !== false);
  },

  getById(id) {
    return this.getAll().find((s) => s.id === id) || null;
  },

  save(serviceData) {
    const services = this.getAll();
    if (serviceData.id) {
      const idx = services.findIndex((s) => s.id === serviceData.id);
      if (idx !== -1) {
        services[idx] = { ...services[idx], ...serviceData, updatedAt: new Date().toISOString() };
      }
    } else {
      const newId = `srv-${serviceData.category}-${Date.now()}`;
      const newService = {
        ...serviceData,
        id: newId,
        active: serviceData.active !== undefined ? serviceData.active : true,
        createdAt: new Date().toISOString(),
      };
      services.unshift(newService);
    }
    setStore(STORE_KEYS.SERVICES, services);
    this.syncAllViews();
    return true;
  },

  delete(id) {
    const services = this.getAll().filter((s) => s.id !== id);
    setStore(STORE_KEYS.SERVICES, services);
    this.syncAllViews();
    return true;
  },

  toggleActive(id) {
    const services = this.getAll();
    const srv = services.find((s) => s.id === id);
    if (srv) {
      srv.active = !srv.active;
      setStore(STORE_KEYS.SERVICES, services);
      this.syncAllViews();
    }
  },

  syncAllViews() {
    renderPublicServices(window.currentPublicServiceFilter || 'all');
    syncServicesSelects();
    renderAdminServicesCatalog();
  },
};

/* --------------------------------------------------------------------------
   6. CARROUSEL CIRCULAIRE DES CATÉGORIES DE SOINS
   -------------------------------------------------------------------------- */

/** Échappe le HTML pour toute donnée saisie par un utilisateur. */
function escapeHtml(value) {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** Ordre d'affichage souhaité des univers de soins. */
const CATEGORY_ORDER = [
  'visage', 'hammam', 'massage', 'coiffure', 'cils-sourcils',
  'maquillage', 'onglerie', 'epilation', 'maries', 'networking',
];

/** Visuel de chaque catégorie : photo si disponible, sinon icône filaire dorée. */
const CATEGORY_VISUALS = {
  visage: { img: 'assets/images/facial.jpg' },
  hammam: { img: 'assets/images/hammam.jpg' },
  massage: { img: 'assets/images/massage.jpg' },
  maries: { img: 'assets/images/lounge.jpg' },
  networking: { img: 'assets/images/hero_spa.jpg' },
  coiffure: { icon: '<path d="M6 4l12 12M18 4L6 16"/><circle cx="6" cy="19" r="3"/><circle cx="18" cy="19" r="3"/>' },
  'cils-sourcils': { icon: '<path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="3"/>' },
  maquillage: { icon: '<path d="M4 20l6-6"/><path d="M9 15l7-11 4 3-8 10z"/><path d="M13 6l4 3"/>' },
  onglerie: { icon: '<path d="M8 21V9a4 4 0 0 1 8 0v12"/><rect x="8" y="3" width="8" height="7" rx="4"/>' },
  epilation: { icon: '<path d="M12 21c0-7 3-12 8-16-7 1-11 5-12 10"/><path d="M12 21c0-5-2-9-6-12 4 4 6 8 6 12z"/>' },
};

const FALLBACK_ICON = '<path d="M12 3c3 4 4.5 7.5 4.5 11 0 3-1.6 5.8-4.5 8-2.9-2.2-4.5-5-4.5-8C7.5 10.5 9 7 12 3z"/><path d="M12 22c-4 .2-7.6-1.6-10.4-5 3 .2 5.6 1 7.9 2.5"/><path d="M12 22c4 .2 7.6-1.6 10.4-5-3 .2-5.6 1-7.9 2.5"/>';

/** État courant du carrousel. */
const SvcCarousel = { categories: [], index: 0 };

/** Regroupe les prestations actives par univers de soin. */
function buildServiceCategories() {
  const grouped = new Map();

  ServicesManager.getActive().forEach((service) => {
    const key = service.category || 'autres';
    if (!grouped.has(key)) {
      grouped.set(key, {
        key,
        label: service.categoryLabel || key,
        services: [],
      });
    }
    grouped.get(key).services.push(service);
  });

  return Array.from(grouped.values()).sort((a, b) => {
    const ia = CATEGORY_ORDER.indexOf(a.key);
    const ib = CATEGORY_ORDER.indexOf(b.key);
    return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
  });
}

/** Construit le visuel intérieur d'un cercle. */
function buildSvcMedia(categoryKey) {
  const visual = CATEGORY_VISUALS[categoryKey];
  if (visual && visual.img) {
    return `<img src="${escapeHtml(visual.img)}" alt="" loading="lazy" decoding="async">`;
  }
  const path = (visual && visual.icon) || FALLBACK_ICON;
  return `<span class="svc-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">${path}</svg></span>`;
}

/** Rend le carrousel. Nom historique conservé (appelé par ServicesManager). */
function renderPublicServices(preselectedCategory = 'all') {
  window.currentPublicServiceFilter = preselectedCategory;

  const stage = document.querySelector('#svc-stage');
  const detail = document.querySelector('#svc-detail');
  const dots = document.querySelector('#svc-dots');
  if (!stage || !detail) return;

  SvcCarousel.categories = buildServiceCategories();

  if (!SvcCarousel.categories.length) {
    stage.innerHTML = '';
    if (dots) dots.innerHTML = '';
    detail.innerHTML = '<p style="text-align:center; color: var(--color-text-secondary);">Notre carte des soins est en cours de mise à jour.</p>';
    return;
  }

  stage.innerHTML = SvcCarousel.categories
    .map(
      (cat, i) => `
      <button type="button" class="svc-circle" data-index="${i}" role="option" aria-selected="${i === 0}"
              aria-label="${escapeHtml(cat.label)} — ${cat.services.length} prestation(s)">
        <span class="svc-media">${buildSvcMedia(cat.key)}</span>
        <span class="svc-label">${escapeHtml(cat.label)}</span>
      </button>`
    )
    .join('');

  if (dots) {
    dots.innerHTML = SvcCarousel.categories
      .map((cat, i) => `<button type="button" class="svc-dot" data-index="${i}" aria-label="Voir ${escapeHtml(cat.label)}"></button>`)
      .join('');
  }

  stage.querySelectorAll('.svc-circle').forEach((circle) => {
    circle.addEventListener('click', () => setSvcActive(Number(circle.dataset.index)));
  });

  if (dots) {
    dots.querySelectorAll('.svc-dot').forEach((dot) => {
      dot.addEventListener('click', () => setSvcActive(Number(dot.dataset.index)));
    });
  }

  const startIndex = Math.max(0, SvcCarousel.categories.findIndex((c) => c.key === preselectedCategory));
  setSvcActive(startIndex);
}

/** Géométrie du carrousel selon la largeur d'écran. */
function getSvcGeometry() {
  const w = window.innerWidth;
  if (w >= 1000) return { offsets: [0, 196, 334], scales: [1, 0.6, 0.4], opacities: [1, 0.72, 0.4] };
  if (w >= 560) return { offsets: [0, 146, 248], scales: [1, 0.6, 0.4], opacities: [1, 0.7, 0.36] };
  return { offsets: [0, 114, 190], scales: [1, 0.56, 0.38], opacities: [1, 0.66, 0.3] };
}

/** Positionne chaque cercle en fonction de sa distance au cercle actif. */
function layoutSvcCarousel() {
  const stage = document.querySelector('#svc-stage');
  if (!stage) return;

  const geo = getSvcGeometry();
  const total = SvcCarousel.categories.length;

  stage.querySelectorAll('.svc-circle').forEach((circle) => {
    // Distance signée la plus courte : le carrousel boucle sur lui-même
    let offset = Number(circle.dataset.index) - SvcCarousel.index;
    if (offset > total / 2) offset -= total;
    if (offset < -total / 2) offset += total;

    const abs = Math.abs(offset);
    const sign = offset < 0 ? -1 : 1;
    const capped = Math.min(abs, 3);

    const tx = capped <= 2 ? geo.offsets[capped] * sign : (geo.offsets[2] + 80) * sign;
    const sc = capped <= 2 ? geo.scales[capped] : 0.3;
    const op = capped <= 2 ? geo.opacities[capped] : 0;

    circle.style.setProperty('--tx', `${tx}px`);
    circle.style.setProperty('--sc', sc);
    circle.style.setProperty('--op', op);
    circle.style.setProperty('--zi', String(10 - capped));
    circle.style.pointerEvents = capped <= 2 ? 'auto' : 'none';
    circle.style.transition = capped > 2 ? 'none' : '';
    circle.classList.toggle('is-far', capped >= 2);
    circle.classList.toggle('is-active', offset === 0);
    circle.setAttribute('aria-selected', offset === 0 ? 'true' : 'false');
    circle.tabIndex = offset === 0 ? 0 : -1;
  });



  document.querySelectorAll('#svc-dots .svc-dot').forEach((dot) => {
    dot.classList.toggle('is-active', Number(dot.dataset.index) === SvcCarousel.index);
  });
}

/** Active un univers de soin. */
function setSvcActive(index) {
  const total = SvcCarousel.categories.length;
  if (!total) return;

  SvcCarousel.index = ((index % total) + total) % total;
  layoutSvcCarousel();
  renderSvcDetail(SvcCarousel.categories[SvcCarousel.index]);
}

/** Fait défiler le carrousel d'un cran. */
function moveSvcCarousel(direction) {
  setSvcActive(SvcCarousel.index + direction);
}

/** Rend la liste des prestations de l'univers actif. */
function renderSvcDetail(category) {
  const detail = document.querySelector('#svc-detail');
  if (!detail || !category) return;

  const count = category.services.length;
  const itemsHtml = category.services
    .map((s, index) => {
      const steps = s.steps && s.steps.length
        ? s.steps
        : [
            'Accueil personnalisé et diagnostic',
            'Application du protocole de soin ciblé',
            'Modelage bienfaisant et relaxation',
            'Conseils beauté et routine de maintien',
          ];

      const stepsHtml = steps
        .map((step, i) => `<div class="step-item"><span class="step-num">${i + 1}</span><span>${escapeHtml(step)}</span></div>`)
        .join('');

      const isFirst = index === 0;
      const popular = s.popular ? '<span class="svc-badge">Coup de cœur</span>' : '';

      return `
        <article class="svc-item${isFirst ? ' open' : ''}" data-service-id="${escapeHtml(s.id)}">
          <button type="button" class="svc-item-head" aria-expanded="${isFirst}">
            <span class="svc-item-main">
              <span class="svc-item-name">${escapeHtml(s.name)}</span>
              <span class="svc-item-meta">
                <span class="duration-tag">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                  ${escapeHtml(s.duration)}
                </span>
                ${popular}
              </span>
            </span>
            <span class="svc-item-right">
              <span class="svc-item-price">${escapeHtml(s.price)}</span>
              <span class="svc-item-chevron">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
              </span>
            </span>
          </button>

          <div class="svc-item-body">
            <div class="svc-item-body-inner">
              ${s.objective ? `<div class="service-objective-box"><strong>Objectif ciblé :</strong> ${escapeHtml(s.objective)}</div>` : ''}
              <p class="service-full-description">${escapeHtml(s.description)}</p>
              <div class="service-steps-grid">${stepsHtml}</div>
              <div class="svc-detail-cta">
                <button type="button" class="btn btn-primary btn-sm open-booking-modal-btn" data-service-name="${escapeHtml(s.name)}">
                  <span>Réserver cette prestation</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </button>
                <a href="https://wa.me/${SPA_PHONE}?text=${encodeURIComponent('Bonjour YNFLUENS, je souhaite des informations sur : ' + s.name)}"
                   target="_blank" rel="noopener" class="btn btn-secondary btn-sm">
                  <span>Poser une question</span>
                </a>
              </div>
            </div>
          </div>
        </article>`;
    })
    .join('');

  detail.innerHTML = `
    <div class="svc-detail-head">
      <div>
        <span class="section-tag">Univers de soin</span>
        <h3 class="svc-detail-title">${escapeHtml(category.label)}</h3>
      </div>
      <span class="svc-detail-count">${count} prestation${count > 1 ? 's' : ''}</span>
    </div>
    <div class="svc-items">${itemsHtml}</div>`;

  attachAccordionEvents();
}

/** (Ré)attache les accordéons et boutons de réservation du panneau de détail. */
function attachAccordionEvents() {
  const detail = document.querySelector('#svc-detail');
  if (!detail) return;

  const items = detail.querySelectorAll('.svc-item');

  items.forEach((item) => {
    const head = item.querySelector('.svc-item-head');
    const body = item.querySelector('.svc-item-body');
    if (!head || !body) return;

    if (item.classList.contains('open')) body.style.maxHeight = `${body.scrollHeight}px`;

    head.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      items.forEach((other) => {
        if (other !== item) {
          other.classList.remove('open');
          const otherBody = other.querySelector('.svc-item-body');
          const otherHead = other.querySelector('.svc-item-head');
          if (otherBody) otherBody.style.maxHeight = null;
          if (otherHead) otherHead.setAttribute('aria-expanded', 'false');
        }
      });

      item.classList.toggle('open', !isOpen);
      head.setAttribute('aria-expanded', String(!isOpen));
      body.style.maxHeight = isOpen ? null : `${body.scrollHeight}px`;
    });
  });

  detail.querySelectorAll('.open-booking-modal-btn').forEach((btn) => {
    btn.addEventListener('click', () => openBookingModal(btn.getAttribute('data-service-name')));
  });
}


function syncServicesSelects() {
  const activeServices = ServicesManager.getActive();

  // 1. Public Booking Modal Select
  const modalSelect = document.querySelector('#modal-service-select');
  if (modalSelect) {
    modalSelect.innerHTML = activeServices
      .map((s) => `<option value="${s.name} (${s.price})">${s.name} &bull; ${s.price}</option>`)
      .join('');
  }

  // 2. Admin Proactive Suivi Select
  const adminSuiviSelect = document.querySelector('#admin-create-suivi-service');
  if (adminSuiviSelect) {
    adminSuiviSelect.innerHTML = activeServices
      .map((s) => `<option value="${s.name}">${s.name}</option>`)
      .join('');
  }

  // 3. Client Suivi Select
  const clientSuiviSelect = document.querySelector('#suivi-service-select');
  if (clientSuiviSelect) {
    clientSuiviSelect.innerHTML = activeServices
      .map((s) => `<option value="${s.name}">${s.name}</option>`)
      .join('');
  }
}

function initServicesAccordions() {
  // Rendu initial du catalogue (carrousel + selects + admin)
  ServicesManager.syncAllViews();

  // Filtres par catégorie
  const filterPills = document.querySelectorAll('#services-categories-bar .filter-pill');
  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      filterPills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      renderPublicServices(pill.getAttribute('data-filter') || 'all');
    });
  });

  // Flèches de navigation
  const prev = document.querySelector('#svc-prev');
  const next = document.querySelector('#svc-next');
  if (prev) prev.addEventListener('click', () => moveSvcCarousel(-1));
  if (next) next.addEventListener('click', () => moveSvcCarousel(1));

  const stage = document.querySelector('#svc-stage');
  if (stage) {
    // Navigation clavier
    stage.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        moveSvcCarousel(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        moveSvcCarousel(1);
      }
    });

    // Défilement tactile
    let touchStartX = 0;
    stage.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    stage.addEventListener('touchend', (e) => {
      const delta = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(delta) > 45) moveSvcCarousel(delta < 0 ? 1 : -1);
    }, { passive: true });
  }

  // Recalcule la géométrie au redimensionnement
  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(layoutSvcCarousel, 120);
  });
}

/* --------------------------------------------------------------------------
   7. BEFORE / AFTER COMPARATOR
   -------------------------------------------------------------------------- */
function initBeforeAfterSlider() {
  const container = document.querySelector('.slider-container');
  const afterLayer = document.querySelector('.slider-image-layer.layer-after');
  const handle = document.querySelector('.slider-handle');
  const tabButtons = document.querySelectorAll('.comparator-tab-btn');
  const beforeImg = document.querySelector('#before-slider-img');
  const afterImg = document.querySelector('#after-slider-img');
  const captionTitle = document.querySelector('.caption-title');
  const captionDesc = document.querySelector('.caption-desc');

  if (!container || !afterLayer || !handle) return;

  let isDragging = false;

  const updateSliderPosition = (xPos) => {
    const rect = container.getBoundingClientRect();
    let posX = xPos - rect.left;
    let percentage = (posX / rect.width) * 100;
    percentage = Math.max(5, Math.min(95, percentage));

    handle.style.left = `${percentage}%`;
    afterLayer.style.clipPath = `polygon(${percentage}% 0, 100% 0, 100% 100%, ${percentage}% 100%)`;
  };

  container.addEventListener('mousedown', (e) => {
    isDragging = true;
    updateSliderPosition(e.clientX);
  });

  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    updateSliderPosition(e.clientX);
  });

  window.addEventListener('mouseup', () => {
    isDragging = false;
  });

  container.addEventListener(
    'touchstart',
    (e) => {
      isDragging = true;
      if (e.touches.length > 0) {
        updateSliderPosition(e.touches[0].clientX);
      }
    },
    { passive: true }
  );

  window.addEventListener(
    'touchmove',
    (e) => {
      if (!isDragging || e.touches.length === 0) return;
      updateSliderPosition(e.touches[0].clientX);
    },
    { passive: true }
  );

  window.addEventListener('touchend', () => {
    isDragging = false;
  });

  const caseData = {
    visage: {
      title: 'Soin Visage Hydra-Glow Prestige (Résultat après 1 séance)',
      desc: 'Teint intensément repulpé, pores resserrés et éclat "Glass Skin" sans rougeur.',
      beforeSrc: 'assets/images/before_skin.jpg',
      afterSrc: 'assets/images/after_skin.jpg',
    },
    corps: {
      title: 'Gommage Corps Satiné & Hammam Impérial',
      desc: 'Exfoliation complète au savon noir et hydratation au karité : peau veloutée et grain lisse.',
      beforeSrc: 'assets/images/before_skin.jpg',
      afterSrc: 'assets/images/after_skin.jpg',
    },
    mariee: {
      title: 'Rituel Nuptial Haute Couture (Mise en beauté mariage)',
      desc: 'Préparation complète 48h avant la cérémonie : éclat sublime, détente totale et maquillage sublimé.',
      beforeSrc: 'assets/images/before_skin.jpg',
      afterSrc: 'assets/images/after_skin.jpg',
    },
  };

  tabButtons.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabButtons.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');

      const caseKey = tab.getAttribute('data-case');
      const data = caseData[caseKey];

      if (data) {
        if (captionTitle) captionTitle.textContent = data.title;
        if (captionDesc) captionDesc.textContent = data.desc;
        if (beforeImg) beforeImg.src = data.beforeSrc;
        if (afterImg) afterImg.src = data.afterSrc;
        updateSliderPosition(container.getBoundingClientRect().left + container.offsetWidth / 2);
      }
    });
  });
}

/* --------------------------------------------------------------------------
   8. PUBLIC BOOKING MODAL (SERVICE 7J/7 JUSQU'À 22H00)
   -------------------------------------------------------------------------- */
function initBookingModal() {
  const modalOverlay = document.querySelector('#public-booking-modal');
  const closeBtn = modalOverlay?.querySelector('.modal-close-btn');
  const openButtons = document.querySelectorAll('.open-booking-modal-btn');
  const serviceSelect = document.querySelector('#modal-service-select');
  const dateInput = document.querySelector('#modal-date-input');
  const bookingForm = document.querySelector('#booking-form');
  const successScreen = modalOverlay?.querySelector('.modal-success-screen');
  const successRecap = modalOverlay?.querySelector('.success-recap-box');
  const sendWhatsAppBtn = document.querySelector('#success-whatsapp-send-btn');
  const newBookingBtn = document.querySelector('#new-booking-btn');

  if (!modalOverlay || !bookingForm) return;

  // Set minimum date to today (all dates available 7j/7)
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }

  const openModal = (preselectedService = null) => {
    modalOverlay.classList.add('open');
    document.body.classList.add('modal-open');

    bookingForm.style.display = 'block';
    if (successScreen) successScreen.classList.remove('visible');

    // Pre-fill user data if logged in
    const session = getCurrentSession();
    if (session && session.role === 'client') {
      const nameInput = document.querySelector('#modal-fullname');
      const phoneInput = document.querySelector('#modal-phone');
      if (nameInput && !nameInput.value) nameInput.value = session.name;
      if (phoneInput && !phoneInput.value) phoneInput.value = session.phone;
    }

    if (preselectedService && serviceSelect) {
      for (let i = 0; i < serviceSelect.options.length; i++) {
        if (
          serviceSelect.options[i].text.toLowerCase().includes(preselectedService.toLowerCase()) ||
          serviceSelect.options[i].value.toLowerCase().includes(preselectedService.toLowerCase())
        ) {
          serviceSelect.selectedIndex = i;
          break;
        }
      }
    }
  };

  // Exposé globalement : utilisé par les boutons générés dynamiquement (carrousel, dashboards)
  window.openBookingModal = openModal;

  const closeModal = () => {
    modalOverlay.classList.remove('open');
    document.body.classList.remove('modal-open');
  };

  openButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const service = btn.getAttribute('data-service-name');
      openModal(service);
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('open')) {
      closeModal();
    }
  });

  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const service = serviceSelect ? serviceSelect.options[serviceSelect.selectedIndex].text : '';
    const dateVal = dateInput ? dateInput.value : '';
    const selectedTimeSlot = document.querySelector('input[name="time-slot"]:checked');
    const timeSlot = selectedTimeSlot ? selectedTimeSlot.value : '09:00';
    const fullName = document.querySelector('#modal-fullname')?.value || '';
    const phone = document.querySelector('#modal-phone')?.value || '';
    const notes = document.querySelector('#modal-notes')?.value || 'Aucune';

    const formattedDate = new Date(dateVal).toLocaleDateString('fr-FR', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

    // Save appointment to LocalStore
    const session = getCurrentSession();
    const appointments = getStore(STORE_KEYS.APPOINTMENTS);
    const newApt = {
      id: `apt-${Date.now()}`,
      clientId: session && session.role === 'client' ? session.id : 'guest',
      clientName: fullName,
      clientPhone: phone,
      service: service.split('•')[0].trim(),
      price: service.includes('FCFA') ? service.split('•')[1]?.trim() || 'Sur devis' : '35 000 FCFA',
      date: dateVal,
      timeSlot: timeSlot,
      notes: notes,
      status: 'pending',
      createdAt: new Date().toISOString().split('T')[0],
    };
    appointments.unshift(newApt);
    setStore(STORE_KEYS.APPOINTMENTS, appointments);

    // Refresh dashboards if open
    renderClientAppointments();
    renderAdminDashboard();

    // Build WhatsApp message
    const message = `Bonjour YNFLUENS,\nJe souhaite réserver un créneau bien-être à Cocody :\n\n✨ *Prestation :* ${service}\n📅 *Date :* ${formattedDate}\n⏰ *Heure :* ${timeSlot} (Service jusqu'à 22h)\n👤 *Nom :* ${fullName}\n📞 *Téléphone :* ${phone}\n📝 *Notes :* ${notes}\n\nMerci de me confirmer la disponibilité !`;
    const waUrl = `https://wa.me/${SPA_PHONE}?text=${encodeURIComponent(message)}`;

    if (successRecap) {
      successRecap.innerHTML = `
        <div class="recap-row"><span class="recap-label">Prestation :</span><span class="recap-val">${service}</span></div>
        <div class="recap-row"><span class="recap-label">Date :</span><span class="recap-val">${formattedDate}</span></div>
        <div class="recap-row"><span class="recap-label">Heure :</span><span class="recap-val">${timeSlot} (Créneau nocturne inclus)</span></div>
        <div class="recap-row"><span class="recap-label">Client :</span><span class="recap-val">${fullName}</span></div>
        <div class="recap-row"><span class="recap-label">Contact :</span><span class="recap-val">${phone}</span></div>
      `;
    }

    if (sendWhatsAppBtn) {
      sendWhatsAppBtn.href = waUrl;
    }

    bookingForm.style.display = 'none';
    if (successScreen) successScreen.classList.add('visible');

    showToast('✨ Rendez-vous enregistré dans votre espace ! Finalisation sur WhatsApp...');
  });

  if (newBookingBtn) {
    newBookingBtn.addEventListener('click', () => {
      bookingForm.reset();
      bookingForm.style.display = 'block';
      if (successScreen) successScreen.classList.remove('visible');
    });
  }
}

/* --------------------------------------------------------------------------
   9. AUTHENTICATION & PORTALS (CLIENT & ADMIN)
   -------------------------------------------------------------------------- */
function initAuthAndPortals() {
  const headerAuthContainer = document.querySelector('#header-auth-container');
  const authModal = document.querySelector('#auth-modal');
  const clientDashboardModal = document.querySelector('#client-dashboard-modal');
  const adminDashboardModal = document.querySelector('#admin-dashboard-modal');

  const authTabs = document.querySelectorAll('[data-auth-tab]');
  const formClientLogin = document.querySelector('#form-client-login');
  const formClientRegister = document.querySelector('#form-client-register');
  const formAdminLogin = document.querySelector('#form-admin-login');

  const quickLoginClientBtn = document.querySelector('#quick-login-client');
  const quickLoginAdminBtn = document.querySelector('#quick-login-admin');

  // Client Portal Elements
  const clientTabs = document.querySelectorAll('[data-client-tab]');
  const clientLogoutBtn = document.querySelector('#client-logout-btn');
  const formTriggerSuivi = document.querySelector('#form-trigger-suivi');

  // Admin Portal Elements
  const adminTabs = document.querySelectorAll('[data-admin-tab]');
  const adminLogoutBtn = document.querySelector('#admin-logout-btn');
  const formAdminCreateSuivi = document.querySelector('#form-admin-create-suivi');

  // Close buttons on all modals
  document.querySelectorAll('.modal-close-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      authModal?.classList.remove('open');
      clientDashboardModal?.classList.remove('open');
      adminDashboardModal?.classList.remove('open');
      document.body.classList.remove('modal-open');
    });
  });

  // Auth Tab Switcher
  authTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      authTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');

      const target = tab.getAttribute('data-auth-tab');
      if (formClientLogin) formClientLogin.style.display = target === 'client-login' ? 'block' : 'none';
      if (formClientRegister) formClientRegister.style.display = target === 'client-register' ? 'block' : 'none';
      if (formAdminLogin) formAdminLogin.style.display = target === 'admin-login' ? 'block' : 'none';
    });
  });

  // Quick Demo Logins (Synchronisé avec le serveur sécurisé pour émission de cookies HttpOnly)
  if (quickLoginClientBtn) {
    quickLoginClientBtn.addEventListener('click', async () => {
      try {
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: 'client@ynfluens.ci', password: 'client2026' }),
        });
        const data = await res.json();
        if (data.success) {
          setSession(data.user);
          authModal?.classList.remove('open');
          openClientDashboard();
          showToast('👤 Connecté en tant que Marie Kouamé (Cookie HttpOnly activé)');
        }
      } catch (e) {
        // Fallback local
        const users = getStore(STORE_KEYS.USERS);
        const client = users.find((u) => u.email === 'client@ynfluens.ci');
        if (client) {
          setSession(client);
          authModal?.classList.remove('open');
          openClientDashboard();
        }
      }
    });
  }

  if (quickLoginAdminBtn) {
    quickLoginAdminBtn.addEventListener('click', async () => {
      try {
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: 'admin@ynfluens.ci', password: 'admin2026' }),
        });
        const data = await res.json();
        if (data.success) {
          setSession(data.user);
          authModal?.classList.remove('open');
          openAdminDashboard();
          showToast('👑 Connecté en tant qu’Administrateur YNFLUENS (Cookie HttpOnly activé)');
        }
      } catch (e) {
        const users = getStore(STORE_KEYS.USERS);
        const admin = users.find((u) => u.email === 'admin@ynfluens.ci');
        if (admin) {
          setSession(admin);
          authModal?.classList.remove('open');
          openAdminDashboard();
        }
      }
    });
  }

  // Client Login Submit
  if (formClientLogin) {
    formClientLogin.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = document.querySelector('#client-login-email').value.trim();
      const pass = document.querySelector('#client-login-password').value;

      try {
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password: pass }),
        });
        const data = await res.json();
        if (data.success && data.user.role === 'client') {
          setSession(data.user);
          authModal?.classList.remove('open');
          openClientDashboard();
          showToast(`✨ Bienvenue ${data.user.name} ! (Session sécurisée HttpOnly)`);
          return;
        }
      } catch (err) {
        // Fallback store
      }

      const users = getStore(STORE_KEYS.USERS);
      const user = users.find(
        (u) => (u.email.toLowerCase() === email.toLowerCase() || u.phone === email) && u.password === pass
      );

      if (user && user.role === 'client') {
        setSession(user);
        authModal?.classList.remove('open');
        openClientDashboard();
        showToast(`✨ Bienvenue ${user.name} !`);
      } else {
        showToast('❌ Identifiants client incorrects. (Astuce: cliquez sur le bouton Client Démo)');
      }
    });
  }

  // Client Register Submit
  if (formClientRegister) {
    formClientRegister.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.querySelector('#reg-fullname').value.trim();
      const email = document.querySelector('#reg-email').value.trim();
      const phone = document.querySelector('#reg-phone').value.trim();
      const pass = document.querySelector('#reg-password').value;

      try {
        const res = await fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, phone, password: pass }),
        });
        const data = await res.json();
        if (data.success) {
          setSession(data.user);
          authModal?.classList.remove('open');
          openClientDashboard();
          showToast(`🎉 Compte créé ! Bienvenue ${name} chez YNFLUENS.`);
          return;
        } else if (data.message) {
          showToast(`⚠️ ${data.message}`);
          return;
        }
      } catch (err) {
        // Fallback store
      }

      const users = getStore(STORE_KEYS.USERS);
      if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
        showToast('⚠️ Cet email est déjà enregistré.');
        return;
      }

      const newUser = {
        id: `client-${Date.now()}`,
        role: 'client',
        name: name,
        email: email,
        password: pass,
        phone: phone,
      };

      users.push(newUser);
      setStore(STORE_KEYS.USERS, users);
      setSession(newUser);

      authModal?.classList.remove('open');
      openClientDashboard();
      showToast(`🎉 Compte créé ! Bienvenue ${name} chez YNFLUENS.`);
    });
  }

  // Admin Login Submit
  if (formAdminLogin) {
    formAdminLogin.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = document.querySelector('#admin-login-email').value.trim();
      const pass = document.querySelector('#admin-login-password').value;

      try {
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password: pass }),
        });
        const data = await res.json();
        if (data.success && data.user.role === 'admin') {
          setSession(data.user);
          authModal?.classList.remove('open');
          openAdminDashboard();
          showToast('👑 Connexion sécurisée HttpOnly réussie.');
          return;
        }
      } catch (err) {
        // Fallback store
      }

      const users = getStore(STORE_KEYS.USERS);
      const user = users.find(
        (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === pass && u.role === 'admin'
      );

      if (user) {
        setSession(user);
        authModal?.classList.remove('open');
        openAdminDashboard();
        showToast('👑 Connexion réussie à l’administration YNFLUENS.');
      } else {
        showToast('❌ Accès refusé. (Astuce: utilisez le bouton Admin YNFLUENS)');
      }
    });
  }

  // Logout Handlers (Détruit les cookies HttpOnly sur le serveur)
  if (clientLogoutBtn) {
    clientLogoutBtn.addEventListener('click', async () => {
      try {
        await fetch('/api/auth/logout', { method: 'POST' });
      } catch (e) {}
      setSession(null);
      clientDashboardModal?.classList.remove('open');
      document.body.classList.remove('modal-open');
      showToast('👋 Vous êtes déconnecté.');
    });
  }

  if (adminLogoutBtn) {
    adminLogoutBtn.addEventListener('click', async () => {
      try {
        await fetch('/api/auth/logout', { method: 'POST' });
      } catch (e) {}
      setSession(null);
      adminDashboardModal?.classList.remove('open');
      document.body.classList.remove('modal-open');
      showToast('👋 Déconnexion administrateur.');
    });
  }

  // Client Tab Switcher
  clientTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      clientTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');

      const target = tab.getAttribute('data-client-tab');
      document.querySelectorAll('#client-dashboard-modal .portal-section-view').forEach((view) => {
        view.classList.remove('active');
      });
      const targetView = document.querySelector(`#client-view-${target}`);
      if (targetView) targetView.classList.add('active');
    });
  });

  // Admin Tab Switcher
  adminTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      adminTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');

      const target = tab.getAttribute('data-admin-tab');
      document.querySelectorAll('#admin-dashboard-modal .portal-section-view').forEach((view) => {
        view.classList.remove('active');
      });
      const targetView = document.querySelector(`#admin-view-${target}`);
      if (targetView) targetView.classList.add('active');
    });
  });

  // Client: Trigger new Suivi Request
  if (formTriggerSuivi) {
    formTriggerSuivi.addEventListener('submit', (e) => {
      e.preventDefault();
      const session = getCurrentSession();
      if (!session || session.role !== 'client') return;

      const service = document.querySelector('#suivi-service-select').value;
      const sensations = document.querySelector('#suivi-sensations-input').value.trim();

      const suivis = getStore(STORE_KEYS.SUIVIS);
      const newSuivi = {
        id: `suivi-${Date.now()}`,
        clientId: session.id,
        clientName: session.name,
        clientPhone: session.phone,
        service: service,
        date: new Date().toISOString().split('T')[0],
        status: 'pending',
        clientNotes: sensations,
        adminNotes: '',
        routine: '',
        validatedBy: '',
        updatedAt: new Date().toISOString().split('T')[0],
      };

      suivis.unshift(newSuivi);
      setStore(STORE_KEYS.SUIVIS, suivis);

      formTriggerSuivi.reset();

      // Switch to Mon Suivi tab
      const suiviTabBtn = document.querySelector('[data-client-tab="mon-suivi"]');
      if (suiviTabBtn) suiviTabBtn.click();

      renderClientSuivis();
      renderAdminDashboard();

      showToast('✨ Demande de suivi transmise ! En attente de validation par nos expertes YNFLUENS.');
    });
  }

  // Admin: Create Proactive Suivi for client
  if (formAdminCreateSuivi) {
    formAdminCreateSuivi.addEventListener('submit', (e) => {
      e.preventDefault();
      const clientId = document.querySelector('#admin-create-suivi-client').value;
      const service = document.querySelector('#admin-create-suivi-service').value;
      const adminNotes = document.querySelector('#admin-create-suivi-notes').value.trim();
      const routine = document.querySelector('#admin-create-suivi-routine').value.trim();

      const users = getStore(STORE_KEYS.USERS);
      const client = users.find((u) => u.id === clientId) || { name: 'Cliente', phone: '' };

      const suivis = getStore(STORE_KEYS.SUIVIS);
      const newSuivi = {
        id: `suivi-${Date.now()}`,
        clientId: clientId,
        clientName: client.name,
        clientPhone: client.phone,
        service: service,
        date: new Date().toISOString().split('T')[0],
        status: 'validated',
        clientNotes: 'Bilan proactif rédigé par la praticienne suite au soin au studio.',
        adminNotes: adminNotes,
        routine: routine,
        validatedBy: 'Direction YNFLUENS',
        updatedAt: new Date().toISOString().split('T')[0],
      };

      suivis.unshift(newSuivi);
      setStore(STORE_KEYS.SUIVIS, suivis);

      formAdminCreateSuivi.reset();

      // Switch to Gestion des Suivis
      const adminSuiviTab = document.querySelector('[data-admin-tab="gestion-suivis"]');
      if (adminSuiviTab) adminSuiviTab.click();

      renderAdminDashboard();
      showToast(`✅ Fiche de suivi créée et validée pour ${client.name} !`);
    });
  }

  // Admin: Open Service Creation Modal
  const btnAddService = document.querySelector('#admin-btn-add-service');
  if (btnAddService) {
    btnAddService.addEventListener('click', () => {
      window.openEditServiceModal(null);
    });
  }

  // Admin: Search and Category Filter for Service Catalog
  const adminSearchInput = document.querySelector('#admin-service-search, #admin-services-search');
  const adminCatFilter = document.querySelector('#admin-service-category-filter, #admin-services-category-filter');

  const triggerAdminFilter = () => {
    const cat = adminCatFilter ? adminCatFilter.value : 'all';
    const query = adminSearchInput ? adminSearchInput.value : '';
    renderAdminServicesCatalog(cat, query);
  };

  if (adminSearchInput) adminSearchInput.addEventListener('input', triggerAdminFilter);
  if (adminCatFilter) adminCatFilter.addEventListener('change', triggerAdminFilter);

  // Admin: Save Service Form (Add or Edit)
  const formEditService = document.querySelector('#form-edit-service');
  const modalEditService = document.querySelector('#modal-edit-service');

  if (formEditService) {
    formEditService.addEventListener('submit', (e) => {
      e.preventDefault();

      const id = document.querySelector('#edit-service-id').value.trim() || null;
      const name = document.querySelector('#edit-service-name').value.trim();
      const category = document.querySelector('#edit-service-category').value;
      const price = document.querySelector('#edit-service-price').value.trim();
      const duration = document.querySelector('#edit-service-duration').value.trim();
      const objective = document.querySelector('#edit-service-objective').value.trim();
      const description = document.querySelector('#edit-service-description').value.trim();

      const step1 = document.querySelector('#edit-service-step-1').value.trim();
      const step2 = document.querySelector('#edit-service-step-2').value.trim();
      const step3 = document.querySelector('#edit-service-step-3').value.trim();
      const step4 = document.querySelector('#edit-service-step-4').value.trim();

      const active = document.querySelector('#edit-service-active').checked;
      const popular = document.querySelector('#edit-service-popular').checked;

      const catLabels = {
        visage: 'Visage & Éclat',
        hammam: 'Hammam & Corps',
        massage: 'Massages Signatures',
        coiffure: 'Coiffure & Soins',
        'cils-sourcils': 'Cils & Sourcils',
        maquillage: 'Maquillage',
        onglerie: 'Onglerie & Spa',
        epilation: 'Épilation Douceur',
        maries: 'Packs Mariés',
        networking: 'Privatisation & Club',
      };

      const servicePayload = {
        name,
        category,
        categoryLabel: catLabels[category] || category.toUpperCase(),
        price,
        duration,
        objective,
        description,
        steps: [step1, step2, step3, step4].filter(Boolean),
        active,
        popular,
      };

      if (id) {
        servicePayload.id = id;
      }

      ServicesManager.save(servicePayload);

      modalEditService?.classList.remove('open');
      document.body.classList.remove('modal-open');

      showToast(id ? `✨ Prestation "${name}" modifiée avec succès !` : `🎉 Prestation "${name}" ajoutée au catalogue !`);
    });
  }

  // Close modals on cancel or backdrop click
  modalEditService?.querySelectorAll('.modal-close-btn, .modal-cancel-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      modalEditService.classList.remove('open');
      document.body.classList.remove('modal-open');
    });
  });

  modalEditService?.addEventListener('click', (e) => {
    if (e.target === modalEditService) {
      modalEditService.classList.remove('open');
      document.body.classList.remove('modal-open');
    }
  });

  // Update header on initial load
  updateHeaderAuthState();
}

function handleMemberAccessClick() {
  const session = getCurrentSession();
  if (!session) {
    openAuthModal();
  } else if (session.role === 'admin') {
    openAdminDashboard();
  } else {
    openClientDashboard();
  }
}

function updateHeaderAuthState() {
  const container = document.querySelector('#header-auth-container');
  if (!container) return;

  const session = getCurrentSession();

  if (!session) {
    container.innerHTML = `
      <button type="button" class="user-auth-btn" id="header-login-btn">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
        <span>ESPACE MEMBRE</span>
      </button>
    `;
    const btn = container.querySelector('#header-login-btn');
    if (btn) btn.addEventListener('click', openAuthModal);
  } else {
    const initials = session.name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .substring(0, 2)
      .toUpperCase();

    const roleBadge =
      session.role === 'admin'
        ? '<span class="user-role-tag admin">ADMIN</span>'
        : '<span class="user-role-tag">CLIENT</span>';

    container.innerHTML = `
      <div style="position: relative;">
        <div class="user-profile-badge" id="header-user-badge">
          <div class="user-avatar-mini">${initials}</div>
          <span>${session.name.split(' ')[0]}</span>
          ${roleBadge}
        </div>
        <div class="user-dropdown-menu" id="header-user-menu">
          <button type="button" class="user-dropdown-item" id="menu-open-dashboard">
            <span>✨ Mon Espace ${session.role === 'admin' ? 'Admin' : 'Suivi'}</span>
          </button>
          <button type="button" class="user-dropdown-item" id="menu-logout" style="color: var(--color-error);">
            <span>🚪 Déconnexion</span>
          </button>
        </div>
      </div>
    `;

    const badge = container.querySelector('#header-user-badge');
    const menu = container.querySelector('#header-user-menu');
    const openDashBtn = container.querySelector('#menu-open-dashboard');
    const logoutBtn = container.querySelector('#menu-logout');

    badge?.addEventListener('click', (e) => {
      e.stopPropagation();
      menu?.classList.toggle('show');
    });

    document.addEventListener('click', () => {
      menu?.classList.remove('show');
    });

    openDashBtn?.addEventListener('click', () => {
      menu?.classList.remove('show');
      if (session.role === 'admin') openAdminDashboard();
      else openClientDashboard();
    });

    logoutBtn?.addEventListener('click', () => {
      setSession(null);
      showToast('👋 Déconnexion effectuée.');
    });
  }
}

function openAuthModal() {
  const modal = document.querySelector('#auth-modal');
  if (!modal) return;
  modal.classList.add('open');
  document.body.classList.add('modal-open');
}

function openClientDashboard() {
  const modal = document.querySelector('#client-dashboard-modal');
  const session = getCurrentSession();
  if (!modal || !session) return;

  const usernameEl = document.querySelector('#client-dash-username');
  if (usernameEl) usernameEl.textContent = session.name;

  modal.classList.add('open');
  document.body.classList.add('modal-open');

  renderClientAppointments();
  renderClientSuivis();
}

function openAdminDashboard() {
  const modal = document.querySelector('#admin-dashboard-modal');
  const session = getCurrentSession();
  if (!modal || !session || session.role !== 'admin') return;

  modal.classList.add('open');
  document.body.classList.add('modal-open');

  renderAdminDashboard();
}

/* --------------------------------------------------------------------------
   10. DASHBOARD RENDERERS (CLIENT & ADMIN)
   -------------------------------------------------------------------------- */

// Render Client Appointments
function renderClientAppointments() {
  const container = document.querySelector('#client-appointments-list');
  if (!container) return;

  const session = getCurrentSession();
  const appointments = getStore(STORE_KEYS.APPOINTMENTS);
  const userAppointments = appointments.filter(
    (a) => (session && a.clientId === session.id) || a.clientName.toLowerCase() === session?.name.toLowerCase()
  );

  if (!userAppointments.length) {
    container.innerHTML = `
      <div class="glass-card" style="padding: 2rem; text-align: center;">
        <p style="color: var(--color-text-secondary); font-size: var(--font-size-sm);">Vous n'avez pas encore de rendez-vous programmé.</p>
        <button type="button" class="btn btn-primary btn-sm open-booking-modal-btn" style="margin-top: 1rem;" data-service-name="Soin Visage Hydra-Glow Prestige">
          Réserver un Soin (Jusqu'à 22h)
        </button>
      </div>
    `;
    return;
  }

  container.innerHTML = userAppointments
    .map((apt) => {
      let statusBadge = '<span class="status-pill status-pill--pending">⏳ En Attente</span>';
      if (apt.status === 'confirmed') statusBadge = '<span class="status-pill status-pill--confirmed">✅ Confirmé</span>';
      if (apt.status === 'completed') statusBadge = '<span class="status-pill status-pill--completed">⭐ Réalisé</span>';
      if (apt.status === 'cancelled') statusBadge = '<span class="status-pill status-pill--cancelled">❌ Annulé</span>';

      return `
      <div class="dashboard-item-card">
        <div class="dashboard-item-header">
          <h5 class="dashboard-item-title">${apt.service}</h5>
          ${statusBadge}
        </div>
        <div class="dashboard-item-meta">
          <span>📅 ${apt.date}</span>
          <span>⏰ ${apt.timeSlot} ${parseInt(apt.timeSlot) >= 20 ? '🌙 (Nocturne)' : ''}</span>
          <span>💰 ${apt.price}</span>
        </div>
        ${apt.notes ? `<p style="font-size: 0.8rem; color: var(--color-text-muted);">Note : ${apt.notes}</p>` : ''}
        <div class="dashboard-actions-row">
          <a href="https://wa.me/${SPA_PHONE}?text=${encodeURIComponent(
        `Bonjour YNFLUENS, je vous contacte concernant mon RDV du ${apt.date} à ${apt.timeSlot} (${apt.service}).`
      )}" target="_blank" class="btn btn-secondary btn-sm">
            💬 Écrire au Spa sur WhatsApp
          </a>
        </div>
      </div>
    `;
    })
    .join('');
}

// Render Client Suivis
function renderClientSuivis() {
  const container = document.querySelector('#client-suivis-list');
  if (!container) return;

  const session = getCurrentSession();
  const suivis = getStore(STORE_KEYS.SUIVIS);
  const userSuivis = suivis.filter(
    (s) => (session && s.clientId === session.id) || s.clientName.toLowerCase() === session?.name.toLowerCase()
  );

  if (!userSuivis.length) {
    container.innerHTML = `
      <div class="glass-card" style="padding: 2rem; text-align: center;">
        <p style="color: var(--color-text-secondary); font-size: var(--font-size-sm); margin-bottom: 1rem;">
          Aucun suivi enregistré pour le moment. Vous pouvez déclencher un suivi post-soin à tout moment !
        </p>
        <button type="button" class="btn btn-primary btn-sm" onclick="document.querySelector('[data-client-tab=demander-suivi]').click()">
          ✨ Initier un Suivi Cutané
        </button>
      </div>
    `;
    return;
  }

  container.innerHTML = userSuivis
    .map((s) => {
      const isValidated = s.status === 'validated';
      const statusBadge = isValidated
        ? '<span class="status-pill status-pill--validated">✅ Validé par l’Équipe YNFLUENS</span>'
        : '<span class="status-pill status-pill--pending">⏳ En attente de validation Admin</span>';

      return `
      <div class="dashboard-item-card suivi-card">
        <div class="dashboard-item-header">
          <div>
            <h5 class="dashboard-item-title">${s.service}</h5>
            <span style="font-size: var(--font-size-xs); color: var(--color-text-muted);">Séance & Suivi du ${s.date}</span>
          </div>
          ${statusBadge}
        </div>

        <div class="suivi-user-notes">
          <strong style="color: var(--color-text-primary); font-size: var(--font-size-xs); display: block; margin-bottom: 0.25rem;">
            Vos observations & ressentis :
          </strong>
          ${s.clientNotes}
        </div>

        ${
          isValidated
            ? `
          <div class="suivi-admin-response">
            <span class="suivi-admin-response-title">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
              Bilan & Diagnostic de l’Experte YNFLUENS :
            </span>
            <p class="suivi-admin-response-content">${s.adminNotes}</p>
            ${
              s.routine
                ? `
              <div class="suivi-routine-box">
                <strong>Prescription Routine à domicile :</strong> ${s.routine}
              </div>
            `
                : ''
            }
          </div>
        `
            : `
          <p style="font-size: 0.8rem; color: var(--color-text-muted); font-style: italic;">
            Notre praticienne étudie votre message et formulera ses recommandations sous 24h.
          </p>
        `
        }
      </div>
    `;
    })
    .join('');
}

// Render Admin Dashboard
function renderAdminDashboard() {
  const appointments = getStore(STORE_KEYS.APPOINTMENTS);
  const suivis = getStore(STORE_KEYS.SUIVIS);
  const users = getStore(STORE_KEYS.USERS);
  const clients = users.filter((u) => u.role === 'client');

  // Metrics
  const pendingSuivisCount = suivis.filter((s) => s.status === 'pending').length;
  const totalCA = appointments
    .filter((a) => a.status === 'confirmed' || a.status === 'completed')
    .reduce((sum, a) => {
      const match = a.price.match(/\d[\d\s]*/);
      const num = match ? parseInt(match[0].replace(/\s/g, ''), 10) : 0;
      return sum + (num || 0);
    }, 0);

  const metricRdv = document.querySelector('#admin-metric-rdv');
  const metricSuivisPending = document.querySelector('#admin-metric-suivis-pending');
  const metricCA = document.querySelector('#admin-metric-ca');
  const metricClients = document.querySelector('#admin-metric-clients');
  const tabSuivisCount = document.querySelector('#admin-tab-suivis-count');

  if (metricRdv) metricRdv.textContent = appointments.length;
  if (metricSuivisPending) metricSuivisPending.textContent = pendingSuivisCount;
  if (metricCA) metricCA.textContent = `${totalCA.toLocaleString('fr-FR')} FCFA`;
  if (metricClients) metricClients.textContent = clients.length;
  if (tabSuivisCount) tabSuivisCount.textContent = pendingSuivisCount;

  // Populate client select for admin proactive creation
  const clientSelect = document.querySelector('#admin-create-suivi-client');
  if (clientSelect) {
    clientSelect.innerHTML = clients
      .map((c) => `<option value="${c.id}">${c.name} (${c.phone || c.email})</option>`)
      .join('');
  }

  // Render Admin Suivis List (with interactive validation actions)
  const suivisContainer = document.querySelector('#admin-suivis-list');
  if (suivisContainer) {
    if (!suivis.length) {
      suivisContainer.innerHTML = '<p style="color: var(--color-text-secondary);">Aucune fiche de suivi.</p>';
    } else {
      suivisContainer.innerHTML = suivis
        .map((s) => {
          const isPending = s.status === 'pending';
          const statusBadge = isPending
            ? '<span class="status-pill status-pill--pending">⏳ À VALIDER</span>'
            : '<span class="status-pill status-pill--validated">✅ VALIDÉ</span>';

          return `
          <div class="dashboard-item-card suivi-card" id="admin-suivi-card-${s.id}">
            <div class="dashboard-item-header">
              <div>
                <h5 class="dashboard-item-title">${s.clientName} &bull; ${s.service}</h5>
                <span style="font-size: var(--font-size-xs); color: var(--color-text-muted);">Date : ${s.date} &bull; Contact : ${s.clientPhone}</span>
              </div>
              ${statusBadge}
            </div>

            <div class="suivi-user-notes">
              <strong style="color: var(--color-text-primary); font-size: var(--font-size-xs); display: block; margin-bottom: 0.25rem;">
                Retour / Remarques de la cliente :
              </strong>
              ${s.clientNotes}
            </div>

            ${
              isPending
                ? `
              <div class="admin-validation-form-box">
                <h6 style="font-size: var(--font-size-xs); font-weight: 700; color: var(--color-gold); margin-bottom: 0.5rem; text-transform: uppercase;">
                  Zone de Réponse & Validation de l'Admin :
                </h6>
                <div class="form-group">
                  <textarea id="admin-input-notes-${s.id}" class="form-textarea" rows="2" placeholder="Diagnostic et retour de la praticienne..."></textarea>
                </div>
                <div class="form-group">
                  <textarea id="admin-input-routine-${s.id}" class="form-textarea" rows="2" placeholder="Prescription routine à domicile (ex: Sérum hydratant, crème nuit)..."></textarea>
                </div>
                <button type="button" class="btn btn-primary btn-sm" onclick="validateSuiviByAdmin('${s.id}')">
                  <span>✅ VALIDER ET TRANSMETTRE AU CLIENT</span>
                </button>
              </div>
            `
                : `
              <div class="suivi-admin-response">
                <span class="suivi-admin-response-title">Diagnostic validé :</span>
                <p class="suivi-admin-response-content">${s.adminNotes}</p>
                ${
                  s.routine
                    ? `<div class="suivi-routine-box"><strong>Prescription :</strong> ${s.routine}</div>`
                    : ''
                }
              </div>
            `
            }
          </div>
        `;
        })
        .join('');
    }
  }

  // Render Admin Appointments List
  const aptsContainer = document.querySelector('#admin-appointments-list');
  if (aptsContainer) {
    if (!appointments.length) {
      aptsContainer.innerHTML = '<p style="color: var(--color-text-secondary);">Aucun rendez-vous enregistré.</p>';
    } else {
      aptsContainer.innerHTML = appointments
        .map((a) => {
          let statusBadge = '<span class="status-pill status-pill--pending">En Attente</span>';
          if (a.status === 'confirmed') statusBadge = '<span class="status-pill status-pill--confirmed">Confirmé</span>';
          if (a.status === 'completed') statusBadge = '<span class="status-pill status-pill--completed">Terminé</span>';
          if (a.status === 'cancelled') statusBadge = '<span class="status-pill status-pill--cancelled">Annulé</span>';

          const isNight = parseInt(a.timeSlot) >= 20;

          return `
          <div class="dashboard-item-card">
            <div class="dashboard-item-header">
              <div>
                <h5 class="dashboard-item-title">${a.clientName} &bull; ${a.service}</h5>
                <span style="font-size: var(--font-size-xs); color: var(--color-text-muted);">Tél : ${a.clientPhone}</span>
              </div>
              ${statusBadge}
            </div>
            <div class="dashboard-item-meta">
              <span>📅 ${a.date}</span>
              <span>⏰ ${a.timeSlot} ${isNight ? '🌙 (Créneau Nocturne)' : ''}</span>
              <span>💰 ${a.price}</span>
            </div>
            ${a.notes ? `<p style="font-size: 0.8rem; color: var(--color-text-muted);">Note client : ${a.notes}</p>` : ''}
            <div class="dashboard-actions-row">
              ${
                a.status === 'pending'
                  ? `<button type="button" class="btn btn-primary btn-sm" onclick="updateAppointmentStatus('${a.id}', 'confirmed')">Valider RDV</button>`
                  : ''
              }
              ${
                a.status === 'confirmed'
                  ? `<button type="button" class="btn btn-secondary btn-sm" onclick="updateAppointmentStatus('${a.id}', 'completed')">Marquer Réalisé</button>`
                  : ''
              }
              ${
                a.status !== 'cancelled' && a.status !== 'completed'
                  ? `<button type="button" class="btn btn-secondary btn-sm" style="color: var(--color-error);" onclick="updateAppointmentStatus('${a.id}', 'cancelled')">Annuler</button>`
                  : ''
              }
              <a href="https://wa.me/${a.clientPhone.replace(/\D/g, '') || SPA_PHONE}?text=${encodeURIComponent(
            `Bonjour ${a.clientName}, ici l'équipe YNFLUENS Cocody concernant votre rendez-vous du ${a.date} à ${a.timeSlot}.`
          )}" target="_blank" class="btn btn-secondary btn-sm">
                💬 WhatsApp Client
              </a>
            </div>
          </div>
        `;
        })
        .join('');
    }
  }

  // Render Admin Services Catalog
  renderAdminServicesCatalog();
}

// Render Admin Services Catalog List
function renderAdminServicesCatalog(filterCategory = 'all', searchQuery = '') {
  const container = document.querySelector('#admin-services-catalog-list');
  const countBadge = document.querySelector('#admin-tab-services-count');
  if (!container) return;

  const services = ServicesManager.getAll();
  if (countBadge) countBadge.textContent = services.length;

  let filtered = services;
  if (filterCategory && filterCategory !== 'all') {
    filtered = filtered.filter((s) => s.category === filterCategory);
  }
  if (searchQuery && searchQuery.trim()) {
    const q = searchQuery.toLowerCase().trim();
    filtered = filtered.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        (s.description && s.description.toLowerCase().includes(q)) ||
        (s.price && s.price.toLowerCase().includes(q))
    );
  }

  if (!filtered.length) {
    container.innerHTML = `
      <div class="glass-card" style="padding: 2rem; text-align: center;">
        <p style="color: var(--color-text-secondary); font-size: var(--font-size-sm); margin-bottom: 1rem;">
          Aucune prestation trouvée selon ces critères.
        </p>
        <button type="button" class="btn btn-primary btn-sm" onclick="window.openEditServiceModal()">
          ➕ Ajouter une Nouvelle Prestation
        </button>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered
    .map((s) => {
      const isActive = s.active !== false;
      const statusBadge = isActive
        ? '<span class="status-pill status-pill--validated">🟢 Actif sur le site</span>'
        : '<span class="status-pill status-pill--pending" style="color: var(--color-text-muted);">🔴 Masqué (Inactif)</span>';

      const popularBadge = s.popular
        ? '<span style="background: rgba(212, 175, 55, 0.2); color: var(--color-gold); border: 1px solid rgba(212, 175, 55, 0.4); font-size: 0.68rem; font-weight: 700; padding: 0.1rem 0.4rem; border-radius: 4px; text-transform: uppercase;">✨ Coup de cœur</span>'
        : '';

      return `
        <div class="dashboard-item-card admin-service-card" id="admin-service-card-${s.id}">
          <div class="dashboard-item-header">
            <div>
              <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.25rem; flex-wrap: wrap;">
                <span class="category-tag">${s.categoryLabel || s.category.toUpperCase()}</span>
                ${popularBadge}
                <span style="font-size: var(--font-size-xs); color: var(--color-gold); font-weight: 600;">⏱️ ${s.duration}</span>
              </div>
              <h5 class="dashboard-item-title">${s.name}</h5>
            </div>
            ${statusBadge}
          </div>

          <div class="dashboard-item-meta" style="margin: 0.5rem 0;">
            <span>💰 Tarif Public : <strong style="color: var(--color-gold);">${s.price}</strong></span>
            <span>📂 Catégorie : ${s.category}</span>
          </div>

          ${
            s.objective
              ? `
            <div style="font-size: var(--font-size-xs); color: var(--color-text-primary); background: rgba(212, 175, 55, 0.06); padding: 0.5rem 0.75rem; border-radius: 6px; margin-bottom: 0.5rem; border-left: 2px solid var(--color-gold);">
              <strong>Objectif :</strong> ${s.objective}
            </div>
          `
              : ''
          }

          <p style="font-size: var(--font-size-xs); color: var(--color-text-secondary); line-height: 1.4; margin-bottom: 0.75rem;">
            ${s.description}
          </p>

          <div class="dashboard-actions-row" style="margin-top: 0.75rem;">
            <button type="button" class="btn btn-primary btn-sm" onclick="window.openEditServiceModal('${s.id}')">
              ✏️ Modifier
            </button>
            <button type="button" class="btn btn-secondary btn-sm" onclick="window.toggleServiceActiveByAdmin('${s.id}')">
              ${isActive ? '👁️ Masquer' : '🟢 Activer'}
            </button>
            <button type="button" class="btn btn-secondary btn-sm" style="color: var(--color-error);" onclick="window.deleteServiceByAdmin('${s.id}')">
              🗑️ Supprimer
            </button>
          </div>
        </div>
      `;
    })
    .join('');
}

// Global Modal & CRUD Handlers for Services
window.openEditServiceModal = function (serviceId = null) {
  const modal = document.querySelector('#modal-edit-service');
  const form = document.querySelector('#form-edit-service');
  const titleEl = document.querySelector('#modal-edit-service-title');
  const idInput = document.querySelector('#edit-service-id');

  if (!modal || !form) return;

  if (serviceId) {
    const s = ServicesManager.getById(serviceId);
    if (!s) return;

    if (titleEl) titleEl.textContent = `✏️ Modifier la Prestation : ${s.name}`;
    if (idInput) idInput.value = s.id;

    document.querySelector('#edit-service-name').value = s.name || '';
    document.querySelector('#edit-service-category').value = s.category || 'visage';
    document.querySelector('#edit-service-price').value = s.price || '';
    document.querySelector('#edit-service-duration').value = s.duration || '';
    document.querySelector('#edit-service-objective').value = s.objective || '';
    document.querySelector('#edit-service-description').value = s.description || '';

    const steps = s.steps || [];
    document.querySelector('#edit-service-step-1').value = steps[0] || 'Diagnostic & préparation';
    document.querySelector('#edit-service-step-2').value = steps[1] || 'Application du soin principal';
    document.querySelector('#edit-service-step-3').value = steps[2] || 'Modelage & relaxation';
    document.querySelector('#edit-service-step-4').value = steps[3] || 'Finition & conseils de beauté';

    document.querySelector('#edit-service-active').checked = s.active !== false;
    document.querySelector('#edit-service-popular').checked = !!s.popular;
  } else {
    if (titleEl) titleEl.textContent = '➕ Ajouter une Nouvelle Prestation';
    if (idInput) idInput.value = '';
    form.reset();
    document.querySelector('#edit-service-active').checked = true;
    document.querySelector('#edit-service-popular').checked = false;
  }

  modal.classList.add('open');
  document.body.classList.add('modal-open');
};

window.deleteServiceByAdmin = function (serviceId) {
  const s = ServicesManager.getById(serviceId);
  if (!s) return;

  if (confirm(`Êtes-vous sûr de vouloir supprimer définitivement la prestation "${s.name}" ?`)) {
    ServicesManager.delete(serviceId);
    showToast(`🗑️ Prestation "${s.name}" supprimée avec succès.`);
  }
};

window.toggleServiceActiveByAdmin = function (serviceId) {
  ServicesManager.toggleActive(serviceId);
  const s = ServicesManager.getById(serviceId);
  const status = s && s.active !== false ? 'activée' : 'masquée';
  showToast(`Prestation "${s?.name}" ${status}.`);
};

// Global functions for Admin Actions
window.validateSuiviByAdmin = function (suiviId) {
  const notes = document.querySelector(`#admin-input-notes-${suiviId}`)?.value.trim() || 'Protocole validé avec succès par la praticienne.';
  const routine = document.querySelector(`#admin-input-routine-${suiviId}`)?.value.trim() || 'Hydratation quotidienne et protection solaire.';

  const suivis = getStore(STORE_KEYS.SUIVIS);
  const index = suivis.findIndex((s) => s.id === suiviId);
  if (index !== -1) {
    suivis[index].status = 'validated';
    suivis[index].adminNotes = notes;
    suivis[index].routine = routine;
    suivis[index].validatedBy = 'Direction YNFLUENS';
    suivis[index].updatedAt = new Date().toISOString().split('T')[0];

    setStore(STORE_KEYS.SUIVIS, suivis);
    renderAdminDashboard();
    renderClientSuivis();

    showToast('✅ Suivi validé avec succès ! Le client le voit désormais dans son espace.');
  }
};

window.updateAppointmentStatus = function (aptId, newStatus) {
  const appointments = getStore(STORE_KEYS.APPOINTMENTS);
  const index = appointments.findIndex((a) => a.id === aptId);
  if (index !== -1) {
    appointments[index].status = newStatus;
    setStore(STORE_KEYS.APPOINTMENTS, appointments);
    renderAdminDashboard();
    renderClientAppointments();
    showToast(`Rendez-vous mis à jour (${newStatus}).`);
  }
};

/* --------------------------------------------------------------------------
   12. COOKIE ENGINE & CONSENT MANAGEMENT SYSTEM
   -------------------------------------------------------------------------- */

const CookieManager = {
  // Set Cookie helper with expiration in days and Strict/Lax + Secure flags
  set(name, value, days = 365, sameSite = 'Lax', path = '/') {
    const d = new Date();
    d.setTime(d.getTime() + days * 24 * 60 * 60 * 1000);
    const expires = 'expires=' + d.toUTCString();
    let cookieStr = `${name}=${encodeURIComponent(value)}; ${expires}; path=${path}; SameSite=${sameSite}`;
    
    // Ajout automatique du flag Secure si HTTPS ou environnement sécurisé
    if (window.location.protocol === 'https:' || window.location.hostname === 'localhost') {
      cookieStr += '; Secure';
    }
    document.cookie = cookieStr;
  },

  // Get Cookie helper
  get(name) {
    const cname = name + '=';
    const decodedCookie = decodeURIComponent(document.cookie);
    const ca = decodedCookie.split(';');
    for (let i = 0; i < ca.length; i++) {
      let c = ca[i].trim();
      if (c.indexOf(cname) === 0) {
        return c.substring(cname.length, c.length);
      }
    }
    return null;
  },

  // Delete Cookie helper with security flags
  delete(name, path = '/') {
    let cookieStr = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=${path}; SameSite=Lax`;
    if (window.location.protocol === 'https:' || window.location.hostname === 'localhost') {
      cookieStr += '; Secure';
    }
    document.cookie = cookieStr;
  },

  // Get current consent object
  getPreferences() {
    const raw = this.get('ynfluens_cookie_consent');
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch (e) {
      return null;
    }
  },

  // Apply and generate all corresponding cookies based on categories with Strict/Lax & Secure
  applyPreferences(prefs) {
    // 1. Consent tracking cookie (SameSite=Strict)
    this.set('ynfluens_cookie_consent', JSON.stringify(prefs), 365, 'Strict');
    this.set('ynfluens_essential_consent', 'true', 365, 'Strict');

    // 2. Personalization & Experience Cookies (SameSite=Lax)
    if (prefs.preferences) {
      this.set('ynfluens_theme_pref', 'luxury-dark', 180, 'Lax');
      this.set('ynfluens_lang_pref', 'fr-CI', 180, 'Lax');
      this.set('ynfluens_sound_ambiance', 'ambient_zen', 90, 'Lax');
      this.set('ynfluens_skin_quiz_profile', 'hydraglow_candidate', 90, 'Lax');
    } else {
      this.delete('ynfluens_theme_pref');
      this.delete('ynfluens_lang_pref');
      this.delete('ynfluens_sound_ambiance');
      this.delete('ynfluens_skin_quiz_profile');
    }

    // 3. Analytics & Statistics Cookies (SameSite=Lax)
    if (prefs.analytics) {
      if (!this.get('ynfluens_analytics_id')) {
        this.set('ynfluens_analytics_id', 'YA1.2.' + Math.floor(Math.random() * 1000000000), 365, 'Lax');
      }
      let visitCount = parseInt(this.get('ynfluens_visit_count') || '0', 10) + 1;
      this.set('ynfluens_visit_count', visitCount.toString(), 365, 'Lax');
      this.set('ynfluens_last_visit', new Date().toISOString(), 365, 'Lax');
      this.set('ynfluens_geo_region', 'Abidjan_Cocody', 365, 'Lax');
    } else {
      this.delete('ynfluens_analytics_id');
      this.delete('ynfluens_visit_count');
      this.delete('ynfluens_last_visit');
      this.delete('ynfluens_geo_region');
    }

    // 4. Marketing & VIP Privileges Cookies (SameSite=Lax)
    if (prefs.marketing) {
      this.set('ynfluens_vip_tier', 'vip_cocody_prestige', 90, 'Lax');
      this.set('ynfluens_campaign_src', 'direct_or_whatsapp', 30, 'Lax');
      this.set('ynfluens_promo_applied', 'WELCOME_COCODY', 30, 'Lax');
    } else {
      this.delete('ynfluens_vip_tier');
      this.delete('ynfluens_campaign_src');
      this.delete('ynfluens_promo_applied');
    }
  },
};

function initCookieSystem() {
  const banner = document.querySelector('#cookie-banner');
  const modal = document.querySelector('#cookie-modal');
  const acceptAllBtn = document.querySelector('#cookie-accept-all-btn');
  const refuseBtn = document.querySelector('#cookie-refuse-btn');
  const customizeBtn = document.querySelector('#cookie-customize-btn');
  const openSettingsFooterBtn = document.querySelector('#open-cookie-settings-btn');
  const savePreferencesBtn = document.querySelector('#cookie-save-preferences-btn');
  const modalAcceptAllBtn = document.querySelector('#cookie-modal-accept-all-btn');

  const switchPreferences = document.querySelector('#cookie-opt-preferences');
  const switchAnalytics = document.querySelector('#cookie-opt-analytics');
  const switchMarketing = document.querySelector('#cookie-opt-marketing');

  const existingConsent = CookieManager.getPreferences();

  // Show banner if no consent choice recorded yet
  if (!existingConsent && banner) {
    setTimeout(() => {
      banner.classList.add('show');
    }, 1000);
  } else if (existingConsent) {
    // Re-apply and refresh cookies
    CookieManager.applyPreferences(existingConsent);
  }

  // Accept All (from banner or modal)
  const handleAcceptAll = () => {
    const allPrefs = {
      essential: true,
      preferences: true,
      analytics: true,
      marketing: true,
      timestamp: new Date().toISOString(),
    };
    CookieManager.applyPreferences(allPrefs);
    banner?.classList.remove('show');
    modal?.classList.remove('open');
    document.body.classList.remove('modal-open');
    showToast('✨ Vos préférences et cookies ont été enregistrés !');
  };

  // Refuse Optional (Essentials only)
  const handleRefuseNonEssential = () => {
    const essentialOnly = {
      essential: true,
      preferences: false,
      analytics: false,
      marketing: false,
      timestamp: new Date().toISOString(),
    };
    CookieManager.applyPreferences(essentialOnly);
    banner?.classList.remove('show');
    modal?.classList.remove('open');
    document.body.classList.remove('modal-open');
    showToast('🔒 Seuls les cookies strictement nécessaires sont activés.');
  };

  // Open Preference Center Modal
  const openCookieModal = () => {
    const prefs = CookieManager.getPreferences() || {
      essential: true,
      preferences: true,
      analytics: true,
      marketing: true,
    };

    if (switchPreferences) switchPreferences.checked = prefs.preferences !== false;
    if (switchAnalytics) switchAnalytics.checked = prefs.analytics !== false;
    if (switchMarketing) switchMarketing.checked = prefs.marketing !== false;

    modal?.classList.add('open');
    document.body.classList.add('modal-open');
  };

  // Save Custom Preferences
  const handleSavePreferences = () => {
    const customPrefs = {
      essential: true,
      preferences: switchPreferences ? switchPreferences.checked : true,
      analytics: switchAnalytics ? switchAnalytics.checked : true,
      marketing: switchMarketing ? switchMarketing.checked : true,
      timestamp: new Date().toISOString(),
    };
    CookieManager.applyPreferences(customPrefs);
    banner?.classList.remove('show');
    modal?.classList.remove('open');
    document.body.classList.remove('modal-open');
    showToast('✅ Préférences de cookies enregistrées.');
  };

  // Fermeture du centre de préférences (bouton × ou clic sur le fond) sans forcer un choix
  const closeCookieModal = () => {
    modal?.classList.remove('open');
    document.body.classList.remove('modal-open');
  };

  // Event Listeners
  acceptAllBtn?.addEventListener('click', handleAcceptAll);
  modalAcceptAllBtn?.addEventListener('click', handleAcceptAll);
  refuseBtn?.addEventListener('click', handleRefuseNonEssential);
  customizeBtn?.addEventListener('click', () => {
    banner?.classList.remove('show');
    openCookieModal();
  });
  openSettingsFooterBtn?.addEventListener('click', openCookieModal);
  savePreferencesBtn?.addEventListener('click', handleSavePreferences);
  modal?.querySelector('.modal-close-btn')?.addEventListener('click', closeCookieModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeCookieModal();
  });
}

/* --------------------------------------------------------------------------
   13. SMOOTH SCROLL & TOAST SYSTEM
   -------------------------------------------------------------------------- */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || targetId === '#0') return;

      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        const headerOffset = 75;
        const elementPosition = targetEl.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth',
        });
      }
    });
  });
}

function showToast(message, duration = 4000) {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  container.appendChild(toast);

  requestAnimationFrame(() => {
    toast.classList.add('show');
  });

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, duration);
}


