(() => {
  'use strict';

  const translations = {
    en: {
      metaTitle: 'Aung Myint Myat — Cyber Security, Network Security & Computer Science',
      metaDesc:
        'Personal portfolio of Aung Myint Myat (Edward), a Statistics & Computer Science undergraduate focused on data-driven cybersecurity, network anomaly detection, and threat analysis.',
      skip: 'Skip to main content',
      'nav.about': 'ABOUT',
      'nav.research': 'RESEARCH',
      'nav.projects': 'PROJECTS',
      'nav.journey': 'JOURNEY',
      'nav.skills': 'SKILLS',
      'nav.contact': 'CONTACT',
      'nav.index': 'INDEX // NAVIGATION',
      'nav.toggleOpen': 'Open navigation menu',
      'nav.toggleClose': 'Close navigation menu',
      'hero.status': 'Open to Cybersecurity & AI Engineering roles',
      'hero.titleLine1': 'Aung Myint Myat',
      'hero.titleLine2': 'Security & ML.',
      'hero.subtitle': 'Edward · Cyber Security | Network Security & Computer Science',
      'hero.bio':
        'I apply statistical methods and machine learning to cybersecurity, focusing on network anomaly detection, threat analysis, and practical security engineering.',
      'hero.ctaResearch': 'VIEW RESEARCH',
      'hero.ctaContact': 'GET IN TOUCH',
      'hero.ctaGithub': 'GITHUB',
      'hero.scroll': 'SCROLL',
      'focus.heading': 'CURRENT FOCUS',
      'focus.locationLabel': 'LOCATION',
      'focus.degreeLabel': 'DEGREE',
      'focus.degreeShort': 'BSc Statistics & CS (2027)',
      'focus.degreeFull':
        'BSc Statistics & Computer Science, Sivas Cumhuriyet Üniversitesi (Expected June 2027)',
      'focus.thesisLabel': 'THESIS',
      'focus.thesisShort': 'Network Anomaly Detection',
      'focus.thesisFull': 'Statistical Network Anomaly Detection (CIC-IDS2017)',
      'focus.datasetLabel': 'BENCHMARK',
      'research.eyebrow': '— 01 — RESEARCH',
      'research.titleLine1': 'Featured',
      'research.titleLine2': 'research.',
      'research.ribbon': 'THESIS 2026',
      'research.kicker': 'UNDERGRADUATE THESIS · 2026',
      'research.thesisTitle': 'Statistical Network Anomaly Detection',
      'research.thesisDesc':
        'End-to-end statistical and machine learning intrusion detection pipeline benchmarked across 494,021 network traffic flows (KDDCup99). Combined Z-score standardization, Principal Component Analysis (19 components retaining 95% variance), VIF collinearity diagnostics, and 5-fold cross-validation PCA ablation—evaluating Balanced Logistic Regression (98.97% accuracy, 99.35% F1, 0.9966 ROC-AUC) and Balanced Random Forest (99.94% accuracy, 99.95% anomaly recall, 99.96% F1, 0.9999 ROC-AUC) on 98,805 unseen test flows alongside the interactive AegisStat telemetry workbench.',
      'research.tag1': 'PYTHON',
      'research.tag2': 'SCIKIT-LEARN',
      'research.tag3': 'PCA + 5-FOLD CV',
      'research.tag4': 'AEGISSTAT WORKBENCH',
      'research.repoLink': 'VIEW REPOSITORY ON GITHUB',
      'research.metricsLabel': 'VERIFIED PIPELINE METRICS',
      'research.metric1': '494,021 FLOWS (KDDCUP99)',
      'research.metric2': '99.95% ANOMALY RECALL',
      'research.metric3': '19 PCA COMPONENTS (95% VAR)',
      'research.metric4': 'RANDOM FOREST · 0.9999 AUC',
      'research.metricsNote':
        'Evaluated on 98,805 unseen test flows (Balanced Random Forest: 99.94% accuracy, 99.96% F1) alongside 5-fold CV PCA ablation diagnostics.',
      'projects.eyebrow': '— 02 — PROJECTS',
      'projects.titleLine1': 'Selected',
      'projects.titleLine2': 'projects.',
      'projects.repoLabel': 'GITHUB REPOSITORY',
      'projects.p1Metric': '89.6% ACCURACY',
      'projects.p1Title': 'PhishGuard — Real-Time Lexical URL Threat Scanner',
      'projects.p1Desc':
        'Full-stack Flask web application powered by a Random Forest classifier (89.6% accuracy). Extracts 7 lexical URL threat signals in real time to score phishing probability without visiting malicious hosts.',
      'projects.p1Tag3': '7 LEXICAL SIGNALS',
      'projects.p2Title': 'Phishing URL Detection — Statistical & ML Study',
      'projects.p2Desc':
        'Comparative classification study across 10,000 URLs evaluating feature odds ratios, confusion matrices, and ROC curves (0.874 ROC-AUC).',
      'projects.p2Tag1': '10,000 URLS',
      'projects.p2Tag2': 'ODDS RATIOS',
      'projects.p2Tag3': 'ROC CURVES',
      'projects.p3Title': 'Student Academic Performance Modeling',
      'projects.p3Desc':
        'Statistical inference pipeline applying normality audits, Mann-Whitney U and Kruskal-Wallis non-parametric tests, Spearman rank correlation, and OLS multiple regression (R² = 0.829) with VIF diagnostics.',
      'projects.p3Tag1': 'NON-PARAMETRIC TESTS',
      'journey.eyebrow': '— 03 — JOURNEY',
      'journey.titleLine1': 'A line of',
      'journey.titleLine2': 'deliberate moves.',
      'journey.legendActive': 'ACTIVE / ONGOING',
      'journey.legendCompleted': 'COMPLETED',
      'journey.statusActive': 'CURRENT',
      'journey.statusOngoing': 'ONGOING',
      'journey.statusCompleted': 'COMPLETED',
      'journey.m1Period': '2023 – 2027 EXPECTED',
      'journey.m1Title': 'BSc in Statistics & Computer Science',
      'journey.m1Org': 'Sivas Cumhuriyet Üniversitesi · Türkiye',
      'journey.m1Desc':
        'Mathematical statistics, probability theory, multivariate statistical distributions, algorithms, databases, and artificial intelligence.',
      'journey.m2Title': 'Practical Security Labs',
      'journey.m2Org': 'TryHackMe & Home Lab',
      'journey.m2Desc':
        'Penetration testing methodology, network reconnaissance, web vulnerability analysis (Burp Suite), and Linux security fundamentals.',
      'journey.m3Title': 'Cisco Networking Academy Certifications',
      'journey.m3Org': 'Cybersecurity, Endpoint Security & Networking',
      'journey.m3Desc':
        'Network defense, endpoint protection, threat mitigation, and TCP/IP fundamentals.',
      'about.eyebrow': '— 04 — ABOUT',
      'about.titleLine1': 'Statistical rigor,',
      'about.titleLine2': 'practical defense.',
      'about.kicker': 'BACKGROUND & FOCUS',
      'about.heading': 'Bridging Statistical Rigor & Practical Security',
      'about.bio':
        'Fourth-year Statistics & Computer Science undergraduate focused on data-driven cybersecurity. Bridging statistical inference and machine learning with practical threat detection, vulnerability assessment, and network defense.',
      'skills.eyebrow': '— 05 — SKILLS',
      'skills.titleLine1': 'Technical',
      'skills.titleLine2': 'architecture.',
      'skills.cat1': 'Security & Network Analysis',
      'skills.cat2': 'Statistics & Machine Learning',
      'skills.cat3': 'Software & Data Engineering',
      'skills.s1Recon': 'Network Reconnaissance',
      'skills.s1Anomaly': 'Anomaly Detection',
      'skills.s1Phishing': 'Lexical Phishing Analysis',
      'skills.s2Hypo': 'Hypothesis Testing',
      'contact.eyebrow': '— 06 — CONTACT',
      'contact.titleLine1': 'Open for',
      'contact.titleLine2': 'collaboration.',
      'contact.kicker': 'CONNECT & INQUIRIES',
      'contact.heading': 'Open to Cybersecurity & Data Internships',
      'contact.desc':
        'Reach out directly via email or connect on LinkedIn, GitHub, and TryHackMe.',
      'contact.email': 'EMAIL ME',
      'footer.copy': '© 2026 Aung Myint Myat. All rights reserved.',
      'footer.top': 'BACK TO TOP',
      'quick.title': 'QUICK ACTIONS',
      'quick.top': 'Back to Top',
      'quick.email': 'Email Me',
      'quick.fabAria': 'Quick actions and scroll to top',
      'marquee.aria': 'Core cybersecurity and machine learning specializations',
    },
    tr: {
      metaTitle: 'Aung Myint Myat — Siber Güvenlik, Ağ Güvenliği ve Bilgisayar Bilimleri',
      metaDesc:
        'Aung Myint Myat (Edward) kişisel portföyü — veri odaklı siber güvenlik, ağ anomali tespiti ve tehdit analizine odaklanan İstatistik ve Bilgisayar Bilimleri lisans öğrencisi.',
      skip: 'Ana içeriğe geç',
      'nav.about': 'HAKKIMDA',
      'nav.research': 'ARAŞTIRMA',
      'nav.projects': 'PROJELER',
      'nav.journey': 'YOLCULUK',
      'nav.skills': 'YETENEKLER',
      'nav.contact': 'İLETİŞİM',
      'nav.index': 'DİZİN // GEZİNTİ',
      'nav.toggleOpen': 'Gezinti menüsünü aç',
      'nav.toggleClose': 'Gezinti menüsünü kapat',
      'hero.status': 'Siber Güvenlik ve Yapay Zeka Mühendisliği rollerine açık',
      'hero.titleLine1': 'Aung Myint Myat',
      'hero.titleLine2': 'Güvenlik ve ML.',
      'hero.subtitle': 'Edward · Siber Güvenlik | Ağ Güvenliği ve Bilgisayar Bilimleri',
      'hero.bio':
        'İstatistiksel yöntemleri ve makine öğrenimini siber güvenliğe uyguluyorum; ağ anomali tespiti, tehdit analizi ve pratik güvenlik mühendisliğine odaklanıyorum.',
      'hero.ctaResearch': 'ARAŞTIRMAYI İNCELE',
      'hero.ctaContact': 'İLETİŞİME GEÇ',
      'hero.ctaGithub': 'GITHUB',
      'hero.scroll': 'KAYDIR',
      'focus.heading': 'GÜNCEL ODAK',
      'focus.locationLabel': 'KONUM',
      'focus.degreeLabel': 'DERECE',
      'focus.degreeShort': 'İstatistik ve Bilgisayar Bilimleri (2027)',
      'focus.degreeFull':
        'İstatistik ve Bilgisayar Bilimleri Lisans, Sivas Cumhuriyet Üniversitesi (Beklenen Haziran 2027)',
      'focus.thesisLabel': 'TEZ',
      'focus.thesisShort': 'Ağ Anomali Tespiti',
      'focus.thesisFull': 'İstatistiksel Ağ Anomali Tespiti (CIC-IDS2017)',
      'focus.datasetLabel': 'VERİ SETİ',
      'research.eyebrow': '— 01 — ARAŞTIRMA',
      'research.titleLine1': 'Öne çıkan',
      'research.titleLine2': 'araştırma.',
      'research.ribbon': 'TEZ 2026',
      'research.kicker': 'LİSANS BİTİRME TEZİ · 2026',
      'research.thesisTitle': 'İstatistiksel Ağ Anomali Tespiti',
      'research.thesisDesc':
        '494.021 ağ trafiği akışı (KDDCup99) üzerinde kurgulanan uçtan uca istatistiksel ve makine öğrenmesi tabanlı saldırı tespit hattı. Z-skor standardizasyonu, Temel Bileşenler Analizi (%95 varyansı koruyan 19 bileşen), VIF çoklu doğrusal bağlantı tanılaması ve 5 katlı çapraz doğrulama PCA ablasyonu birleştirildi; 98.805 görülmemiş test akışı üzerinde Dengeli Lojistik Regresyon (%98,97 doğruluk, %99,35 F1, 0,9966 ROC-AUC) ve Dengeli Rastgele Orman (%99,94 doğruluk, %99,95 anomali duyarlılığı, %99,96 F1, 0,9999 ROC-AUC) modelleri etkileşimli AegisStat telemetri arayüzüyle birlikte değerlendirildi.',
      'research.tag1': 'PYTHON',
      'research.tag2': 'SCIKIT-LEARN',
      'research.tag3': 'PCA + 5 KATLI ÇD',
      'research.tag4': 'AEGISSTAT ARAYÜZÜ',
      'research.repoLink': 'GITHUB DEPOSUNU GÖRÜNTÜLE',
      'research.metricsLabel': 'DOĞRULANMIŞ HAT METRİKLERİ',
      'research.metric1': '494.021 AKIŞ (KDDCUP99)',
      'research.metric2': '%99,95 ANOMALİ DUYARLILIĞI',
      'research.metric3': '19 PCA BİLEŞENİ (%95 VAR)',
      'research.metric4': 'RASTGELE ORMAN · 0,9999 AUC',
      'research.metricsNote':
        '98.805 görülmemiş test akışı üzerinde değerlendirildi (Dengeli Rastgele Orman: %99,94 doğruluk, %99,96 F1) ve 5 katlı çapraz doğrulama PCA ablasyonu ile doğrulandı.',
      'projects.eyebrow': '— 02 — PROJELER',
      'projects.titleLine1': 'Seçili',
      'projects.titleLine2': 'projeler.',
      'projects.repoLabel': 'GITHUB DEPOSU',
      'projects.p1Metric': '%89.6 DOĞRULUK',
      'projects.p1Title': 'PhishGuard — Gerçek Zamanlı Sözcüksel URL Tehdit Tarayıcı',
      'projects.p1Desc':
        'Random Forest sınıflandırıcısı (%89.6 doğruluk) ile desteklenen tam yığın Flask web uygulaması. Zararlı sunuculara bağlanmadan kimlik avı olasılığını puanlamak için gerçek zamanlı 7 sözcüksel URL tehdit sinyali çıkarır.',
      'projects.p1Tag3': '7 SÖZCÜKSEL SİNYAL',
      'projects.p2Title': 'Kimlik Avı URL Tespiti — İstatistiksel ve ML Çalışması',
      'projects.p2Desc':
        '10.000 URL üzerinde öznitelik olasılık oranlarını, karmaşıklık matrislerini ve ROC eğrilerini (0.874 ROC-AUC) değerlendiren karşılaştırmalı sınıflandırma çalışması.',
      'projects.p2Tag1': '10.000 URL',
      'projects.p2Tag2': 'OLASILIK ORANLARI',
      'projects.p2Tag3': 'ROC EĞRİLERİ',
      'projects.p3Title': 'Öğrenci Akademik Performans Modellemesi',
      'projects.p3Desc':
        'Normallik denetimleri, Mann-Whitney U ve Kruskal-Wallis parametrik olmayan testler, Spearman sıra korelasyonu ve VIF tanılarıyla çoklu OLS regresyonu (R² = 0.829) uygulayan istatistiksel çıkarım hattı.',
      'projects.p3Tag1': 'NON-PARAMETRİK TESTLER',
      'journey.eyebrow': '— 03 — YOLCULUK',
      'journey.titleLine1': 'Bilinçli adımlarla',
      'journey.titleLine2': 'bir yolculuk.',
      'journey.legendActive': 'AKTİF / DEVAM EDİYOR',
      'journey.legendCompleted': 'TAMAMLANDI',
      'journey.statusActive': 'GÜNCEL',
      'journey.statusOngoing': 'DEVAM EDİYOR',
      'journey.statusCompleted': 'TAMAMLANDI',
      'journey.m1Period': '2023 – 2027 BEKLENEN',
      'journey.m1Title': 'İstatistik ve Bilgisayar Bilimleri Lisans',
      'journey.m1Org': 'Sivas Cumhuriyet Üniversitesi · Türkiye',
      'journey.m1Desc':
        'Matematiksel istatistik, olasılık teorisi, çok değişkenli istatistiksel dağılımlar, algoritmalar, veritabanları ve yapay zeka.',
      'journey.m2Title': 'Pratik Güvenlik Laboratuvarları',
      'journey.m2Org': 'TryHackMe ve Ev Laboratuvarı',
      'journey.m2Desc':
        'Sızma testi metodolojisi, ağ keşfi, web güvenlik açığı analizi (Burp Suite) ve Linux güvenlik temelleri.',
      'journey.m3Title': 'Cisco Networking Academy Sertifikaları',
      'journey.m3Org': 'Siber Güvenlik, Uç Nokta Güvenliği ve Ağ',
      'journey.m3Desc':
        'Ağ savunması, uç nokta koruması, tehdit azaltma ve TCP/IP temelleri.',
      'about.eyebrow': '— 04 — HAKKIMDA',
      'about.titleLine1': 'İstatistiksel titizlik,',
      'about.titleLine2': 'pratik savunma.',
      'about.kicker': 'GEÇMİŞ VE ODAK',
      'about.heading': 'İstatistiksel Titizlik ile Pratik Güvenliği Birleştirmek',
      'about.bio':
        'Veri odaklı siber güvenliğe odaklanan dördüncü sınıf İstatistik ve Bilgisayar Bilimleri lisans öğrencisi. İstatistiksel çıkarım ve makine öğrenimini pratik tehdit tespiti, güvenlik açığı değerlendirmesi ve ağ savunmasıyla birleştiriyorum.',
      'skills.eyebrow': '— 05 — YETENEKLER',
      'skills.titleLine1': 'Teknik',
      'skills.titleLine2': 'mimari.',
      'skills.cat1': 'Güvenlik ve Ağ Analizi',
      'skills.cat2': 'İstatistik ve Makine Öğrenimi',
      'skills.cat3': 'Yazılım ve Veri Mühendisliği',
      'skills.s1Recon': 'Ağ Keşfi',
      'skills.s1Anomaly': 'Anomali Tespiti',
      'skills.s1Phishing': 'Sözcüksel Phishing Analizi',
      'skills.s2Hypo': 'Hipotez Testleri',
      'contact.eyebrow': '— 06 — İLETİŞİM',
      'contact.titleLine1': 'İş birliğine',
      'contact.titleLine2': 'açık.',
      'contact.kicker': 'BAĞLANTI VE İLETİŞİM',
      'contact.heading': 'Siber Güvenlik ve Veri Stajlarına Açık',
      'contact.desc':
        'Doğrudan e-posta üzerinden ulaşabilir veya LinkedIn, GitHub ve TryHackMe üzerinden bağlantı kurabilirsiniz.',
      'contact.email': 'E-POSTA GÖNDER',
      'footer.copy': '© 2026 Aung Myint Myat. Tüm hakları saklıdır.',
      'footer.top': 'YUKARI ÇIK',
      'quick.title': 'HIZLI ERİŞİM',
      'quick.top': 'Yukarı Çık',
      'quick.email': 'E-posta Gönder',
      'quick.fabAria': 'Hızlı erişim ve yukarı çık',
      'marquee.aria': 'Temel siber güvenlik ve makine öğrenmesi uzmanlık alanları',
    },
  };

  const rotatingHeroPhrases = {
    en: ['Security & ML.', 'AI Engineering.', 'Threat Detection.', 'Cyber Defense.'],
    tr: ['Güvenlik ve ML.', 'AI Mühendisliği.', 'Tehdit Tespiti.', 'Siber Savunma.'],
  };

  const marqueeKeywords = {
    en: [
      'STATISTICAL ANOMALY DETECTION',
      'CIC-IDS2017',
      'MACHINE LEARNING & PYTORCH',
      'PENETRATION TESTING',
      'PHISHGUARD',
      'SİVAS, TÜRKİYE',
    ],
    tr: [
      'İSTATİSTİKSEL ANOMALİ TESPİTİ',
      'CIC-IDS2017',
      'MAKİNE ÖĞRENMESİ',
      'SIZMA TESTİ',
      'PHISHGUARD',
      'SİVAS, TÜRKİYE',
    ],
  };

  let currentLang = 'en';

  const progressBar = document.getElementById('scroll-progress-bar');
  const navToggle = document.getElementById('nav-toggle');
  const mobileOverlay = document.getElementById('mobile-overlay');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const langButtons = Array.from(document.querySelectorAll('.lang-btn'));
  const fabBtn = document.getElementById('fab-btn');
  const quickMenu = document.getElementById('quick-action-menu');
  const quickWrap = document.getElementById('quick-action-wrap');

  const desktopMedia = window.matchMedia('(min-width: 1024px)');
  const reducedMotionMedia = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ==========================================================================
     0. Accessible Cyber Text Scramble Utility & Live Kinetic State
     ========================================================================== */
  const SCRAMBLE_CHARS = '01#/_X';
  const scrambleHostMap = new WeakMap();
  const activeScrambles = new Set();

  function prepareScrambleHost(el) {
    if (!el) return null;
    const existing = scrambleHostMap.get(el);
    if (existing) return existing;

    const initialText = el.textContent || '';
    const srSpan = document.createElement('span');
    srSpan.className = 'sr-only';
    srSpan.textContent = initialText;

    const visualSpan = document.createElement('span');
    visualSpan.className = 'scramble-visual';
    visualSpan.setAttribute('aria-hidden', 'true');
    visualSpan.textContent = initialText;

    el.textContent = '';
    el.appendChild(srSpan);
    el.appendChild(visualSpan);

    const state = {
      el,
      srSpan,
      visualSpan,
      targetText: initialText,
      rafId: 0,
      lastTriggeredAt: 0,
    };
    scrambleHostMap.set(el, state);
    return state;
  }

  function cancelScramble(state) {
    if (!state) return;
    if (state.rafId) {
      window.cancelAnimationFrame(state.rafId);
      state.rafId = 0;
    }
    activeScrambles.delete(state);
    state.visualSpan.textContent = state.targetText;
  }

  function setAccessibleText(el, text) {
    const state = scrambleHostMap.get(el);
    if (state) {
      state.targetText = text;
      state.srSpan.textContent = text;
      cancelScramble(state);
      return;
    }
    el.textContent = text;
  }

  function runScramble(el, duration = 350, force = false) {
    const state = prepareScrambleHost(el);
    if (!state) return;

    const now = window.performance ? window.performance.now() : Date.now();
    if (!force && now - state.lastTriggeredAt < 240) return;
    state.lastTriggeredAt = now;

    cancelScramble(state);

    const target = state.targetText;
    if (!target || reducedMotionMedia.matches || document.hidden) {
      state.visualSpan.textContent = target;
      return;
    }

    const chars = Array.from(target);
    const total = chars.length;
    const startTime = now;
    let lastTick = 0;

    activeScrambles.add(state);

    function step(timestamp) {
      if (document.hidden || reducedMotionMedia.matches) {
        cancelScramble(state);
        return;
      }

      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);

      if (progress >= 1) {
        cancelScramble(state);
        return;
      }

      if (timestamp - lastTick >= 34) {
        lastTick = timestamp;
        const lockedCount = Math.floor(progress * total);
        let output = '';

        for (let i = 0; i < total; i += 1) {
          const ch = chars[i];
          if (i < lockedCount || /\s|[—–·|.,:]/.test(ch)) {
            output += ch;
          } else {
            const randIdx = Math.floor(Math.random() * SCRAMBLE_CHARS.length);
            output += SCRAMBLE_CHARS[randIdx];
          }
        }

        state.visualSpan.textContent = output;
      }

      state.rafId = window.requestAnimationFrame(step);
    }

    state.rafId = window.requestAnimationFrame(step);
  }

  /* ==========================================================================
     0B. Infinite Marquee Ticker EN/TR Sync
     ========================================================================== */
  const marqueePrimary = document.querySelector('[data-marquee-group="primary"]');
  const marqueeClone = document.querySelector('[data-marquee-group="clone"]');

  function buildMarqueeFragment(items) {
    const frag = document.createDocumentFragment();
    items.forEach((phrase) => {
      const textSpan = document.createElement('span');
      textSpan.className = 'marquee-item';
      textSpan.textContent = phrase;

      const sepSpan = document.createElement('span');
      sepSpan.className = 'marquee-sep';
      sepSpan.setAttribute('aria-hidden', 'true');
      sepSpan.textContent = '◆';

      frag.appendChild(textSpan);
      frag.appendChild(sepSpan);
    });
    return frag;
  }

  function updateMarqueeLanguage(lang) {
    const items = marqueeKeywords[lang] || marqueeKeywords.en;
    if (marqueePrimary) {
      marqueePrimary.textContent = '';
      marqueePrimary.appendChild(buildMarqueeFragment(items));
    }
    if (marqueeClone) {
      marqueeClone.textContent = '';
      marqueeClone.appendChild(buildMarqueeFragment(items));
    }
  }

  /* ==========================================================================
     0C. Live Rotating & Morphing Hero Keyword Cycler (3s interval, EN/TR)
     ========================================================================== */
  const heroRotator = document.getElementById('hero-rotator');
  const heroRotatorSr = document.getElementById('hero-rotator-sr');
  const heroRotatorText = document.getElementById('hero-rotator-text');

  let heroPhraseIndex = 0;
  let heroCycleTimer = 0;
  let heroSwapTimer = 0;
  let heroScrambleRaf = 0;

  function cancelHeroRotatorMotion() {
    if (heroCycleTimer) {
      window.clearTimeout(heroCycleTimer);
      heroCycleTimer = 0;
    }
    if (heroSwapTimer) {
      window.clearTimeout(heroSwapTimer);
      heroSwapTimer = 0;
    }
    if (heroScrambleRaf) {
      window.cancelAnimationFrame(heroScrambleRaf);
      heroScrambleRaf = 0;
    }
  }

  function scrambleRotatorDisplay(targetText, duration = 340) {
    if (!heroRotatorText) return;
    if (heroScrambleRaf) {
      window.cancelAnimationFrame(heroScrambleRaf);
      heroScrambleRaf = 0;
    }

    if (reducedMotionMedia.matches || document.hidden) {
      heroRotatorText.textContent = targetText;
      return;
    }

    const chars = Array.from(targetText);
    const total = chars.length;
    const startTime = window.performance ? window.performance.now() : Date.now();
    let lastTick = 0;

    function frame(timestamp) {
      if (document.hidden || reducedMotionMedia.matches) {
        heroRotatorText.textContent = targetText;
        heroScrambleRaf = 0;
        return;
      }

      const progress = Math.min((timestamp - startTime) / duration, 1);
      if (progress >= 1) {
        heroRotatorText.textContent = targetText;
        heroScrambleRaf = 0;
        return;
      }

      if (timestamp - lastTick >= 32) {
        lastTick = timestamp;
        const locked = Math.floor(progress * total);
        let out = '';
        for (let i = 0; i < total; i += 1) {
          const ch = chars[i];
          if (i < locked || /\s|[.&]/.test(ch)) {
            out += ch;
          } else {
            out += SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
          }
        }
        heroRotatorText.textContent = out;
      }

      heroScrambleRaf = window.requestAnimationFrame(frame);
    }

    heroScrambleRaf = window.requestAnimationFrame(frame);
  }

  function resetHeroRotatorVisual(phrase) {
    if (heroRotatorSr) {
      heroRotatorSr.textContent = phrase;
    }
    if (heroRotatorText) {
      heroRotatorText.textContent = phrase;
    }
    if (heroRotator) {
      heroRotator.classList.remove('is-slide-out', 'is-slide-ready', 'is-slide-in');
    }
  }

  function scheduleNextHeroPhrase() {
    if (!heroRotator || !heroRotatorText) return;
    if (reducedMotionMedia.matches || document.hidden) return;

    if (heroCycleTimer) {
      window.clearTimeout(heroCycleTimer);
    }

    heroCycleTimer = window.setTimeout(() => {
      if (document.hidden || reducedMotionMedia.matches) return;

      const list = rotatingHeroPhrases[currentLang] || rotatingHeroPhrases.en;
      const nextIndex = (heroPhraseIndex + 1) % list.length;
      const nextPhrase = list[nextIndex];

      heroRotator.classList.remove('is-slide-in', 'is-slide-ready');
      heroRotator.classList.add('is-slide-out');

      heroSwapTimer = window.setTimeout(() => {
        if (document.hidden || reducedMotionMedia.matches) return;

        heroPhraseIndex = nextIndex;
        if (heroRotatorSr) {
          heroRotatorSr.textContent = nextPhrase;
        }
        heroRotatorText.textContent = nextPhrase;

        heroRotator.classList.remove('is-slide-out');
        heroRotator.classList.add('is-slide-ready');

        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => {
            if (!heroRotator) return;
            heroRotator.classList.remove('is-slide-ready');
            heroRotator.classList.add('is-slide-in');
            scrambleRotatorDisplay(nextPhrase, 340);
            scheduleNextHeroPhrase();
          });
        });
      }, 280);
    }, 3000);
  }

  function syncHeroRotatorLanguage(lang) {
    const list = rotatingHeroPhrases[lang] || rotatingHeroPhrases.en;
    heroPhraseIndex = heroPhraseIndex % list.length;
    cancelHeroRotatorMotion();
    resetHeroRotatorVisual(list[heroPhraseIndex]);
    scheduleNextHeroPhrase();
  }

  /* ==========================================================================
     1. Top Scroll Progress Bar (Native, zero-dependency, rAF-throttled)
     ========================================================================== */
  let progressTicking = false;

  function updateScrollProgress() {
    progressTicking = false;
    if (!progressBar) return;
    const doc = document.documentElement;
    const maxScroll = Math.max(doc.scrollHeight - window.innerHeight, 0);
    const ratio = maxScroll > 0 ? Math.min(Math.max(window.scrollY / maxScroll, 0), 1) : 0;
    progressBar.style.transform = `scaleX(${ratio})`;
  }

  function requestProgressUpdate() {
    if (progressTicking) return;
    progressTicking = true;
    window.requestAnimationFrame(updateScrollProgress);
  }

  window.addEventListener('scroll', requestProgressUpdate, { passive: true });
  window.addEventListener('resize', requestProgressUpdate, { passive: true });
  updateScrollProgress();

  /* ==========================================================================
     2. EN / TR Language Toggle
     ========================================================================== */
  function applyLanguage(lang, persist = true) {
    const dict = translations[lang] || translations.en;
    currentLang = lang === 'tr' ? 'tr' : 'en';

    document.documentElement.lang = currentLang;
    document.title = dict.metaTitle;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', dict.metaDesc);
    }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        setAccessibleText(el, dict[key]);
      }
    });

    updateMarqueeLanguage(currentLang);
    syncHeroRotatorLanguage(currentLang);

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute('aria-label', dict[key]);
      }
    });

    if (navToggle) {
      const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-label', isOpen ? dict['nav.toggleClose'] : dict['nav.toggleOpen']);
    }

    langButtons.forEach((btn) => {
      const isMatch = btn.getAttribute('data-lang') === currentLang;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-pressed', String(isMatch));
    });

    if (persist) {
      try {
        window.localStorage.setItem('amm_portfolio_lang', currentLang);
      } catch (_err) {
        // Ignore storage errors in private browsing
      }
    }

    if (window.ScrollTrigger && typeof window.ScrollTrigger.refresh === 'function') {
      window.requestAnimationFrame(() => {
        window.ScrollTrigger.refresh();
      });
    }
  }

  let initialLang = 'en';
  try {
    const storedLang = window.localStorage.getItem('amm_portfolio_lang');
    if (storedLang === 'tr' || storedLang === 'en') {
      initialLang = storedLang;
    }
  } catch (_err) {
    initialLang = 'en';
  }

  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetLang = btn.getAttribute('data-lang');
      if (targetLang && targetLang !== currentLang) {
        applyLanguage(targetLang, true);
      }
    });
  });

  /* ==========================================================================
     3. Full-Screen Mobile Navigation Overlay
     ========================================================================== */
  function setMenuOpen(isOpen) {
    if (!navToggle || !mobileOverlay) return;
    const dict = translations[currentLang] || translations.en;
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.setAttribute('aria-label', isOpen ? dict['nav.toggleClose'] : dict['nav.toggleOpen']);
    mobileOverlay.classList.toggle('is-open', isOpen);
    mobileOverlay.setAttribute('aria-hidden', String(!isOpen));
    document.body.classList.toggle('menu-open', isOpen);
  }

  if (navToggle && mobileOverlay) {
    navToggle.addEventListener('click', () => {
      const currentlyOpen = navToggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!currentlyOpen);
    });

    mobileOverlay.querySelectorAll('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        setMenuOpen(false);
      });
    });

    desktopMedia.addEventListener('change', (event) => {
      if (event.matches) {
        setMenuOpen(false);
      }
    });
  }

  /* ==========================================================================
     4. Floating Quick-Action Button & Popover
     ========================================================================== */
  function setQuickMenuOpen(isOpen) {
    if (!fabBtn || !quickMenu) return;
    fabBtn.setAttribute('aria-expanded', String(isOpen));
    quickMenu.classList.toggle('is-open', isOpen);
    quickMenu.setAttribute('aria-hidden', String(!isOpen));
  }

  if (fabBtn && quickMenu) {
    fabBtn.addEventListener('click', () => {
      const currentlyOpen = fabBtn.getAttribute('aria-expanded') === 'true';
      setQuickMenuOpen(!currentlyOpen);
    });

    quickMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        setQuickMenuOpen(false);
      });
    });

    document.addEventListener('click', (event) => {
      if (fabBtn.getAttribute('aria-expanded') !== 'true') return;
      const target = event.target;
      if (target instanceof Node && quickWrap && !quickWrap.contains(target)) {
        setQuickMenuOpen(false);
      }
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (navToggle && navToggle.getAttribute('aria-expanded') === 'true') {
      setMenuOpen(false);
      navToggle.focus();
    }
    if (fabBtn && fabBtn.getAttribute('aria-expanded') === 'true') {
      setQuickMenuOpen(false);
      fabBtn.focus();
    }
  });

  /* ==========================================================================
     5. Smooth Anchor Scrolling & Active Section Highlighting
     ========================================================================== */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (!targetElement) return;

      event.preventDefault();
      targetElement.scrollIntoView({
        behavior: reducedMotionMedia.matches ? 'auto' : 'smooth',
        block: 'start',
      });

      if (window.history && window.history.pushState) {
        window.history.pushState(null, '', targetId);
      }
    });
  });

  const sectionIds = Array.from(
    new Set(
      navLinks
        .map((link) => link.getAttribute('href'))
        .filter((href) => href && href.startsWith('#'))
    )
  );

  const observedSections = sectionIds
    .map((id) => document.querySelector(id))
    .filter((section) => section !== null);

  function setActiveLink(sectionId) {
    navLinks.forEach((link) => {
      const isMatch = link.getAttribute('href') === `#${sectionId}`;
      link.classList.toggle('is-active', isMatch);
      if (isMatch) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  if ('IntersectionObserver' in window && observedSections.length > 0) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveLink(visible[0].target.id);
        }
      },
      {
        rootMargin: '-22% 0px -58% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    observedSections.forEach((section) => sectionObserver.observe(section));
  }

  /* ==========================================================================
     6. Timeline Node Lighting Fallback + GSAP 3 / ScrollTrigger Choreography
        (Strictly progressive enhancement: CSS defaults keep everything visible)
     ========================================================================== */
  const timelineItems = Array.from(document.querySelectorAll('.timeline-item'));

  function initTimelineObserverFallback() {
    if (!('IntersectionObserver' in window)) {
      timelineItems.forEach((item) => item.classList.add('is-lit'));
      return;
    }

    const timelineObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-lit');
            obs.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.15 }
    );

    timelineItems.forEach((item) => timelineObserver.observe(item));
  }

  function initGSAPChoreography() {
    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;

    if (!gsap || !ScrollTrigger || reducedMotionMedia.matches) {
      initTimelineObserverFallback();
      return;
    }

    try {
      gsap.registerPlugin(ScrollTrigger);

      // 1. Hero Masked Text Reveal ("coming out" upward out of invisible baseline)
      const heroLines = document.querySelectorAll('.hero-headline .reveal-line');
      if (heroLines.length > 0) {
        gsap.from(heroLines, {
          yPercent: 105,
          duration: 0.9,
          ease: 'power4.out',
          stagger: 0.09,
          clearProps: 'transform',
        });
      }

      // Hero supporting elements
      const heroStaggerTargets = document.querySelectorAll(
        '.hero-status, .hero-role, .hero-bio, .hero-actions, .hero-spec-strip'
      );
      if (heroStaggerTargets.length > 0) {
        gsap.from(heroStaggerTargets, {
          y: 16,
          opacity: 0,
          duration: 0.72,
          stagger: 0.07,
          delay: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      }

      const heroMedia = document.querySelector('.hero-media');
      if (heroMedia) {
        gsap.from(heroMedia, {
          y: 22,
          opacity: 0,
          duration: 0.85,
          delay: 0.18,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      }

      const trackedTweens = [];

      function trackScrollTween(triggerEl, tween) {
        trackedTweens.push({ triggerEl, tween });
      }

      function revealVisibleOrPassed() {
        const viewportH = window.innerHeight || document.documentElement.clientHeight;
        const nearBottom =
          window.scrollY + viewportH >= document.documentElement.scrollHeight - 48;

        trackedTweens.forEach((entry) => {
          if (!entry.tween || entry.tween.progress() >= 1) return;
          const rect = entry.triggerEl.getBoundingClientRect();
          if (nearBottom || rect.top <= viewportH * 0.96) {
            entry.tween.progress(1);
          }
        });

        timelineItems.forEach((item) => {
          if (item.classList.contains('is-lit')) return;
          const rect = item.getBoundingClientRect();
          if (nearBottom || rect.top <= viewportH * 0.92) {
            item.classList.add('is-lit');
          }
        });
      }

      // 2. Section Masked Headlines on Scroll (90ms stagger, power4.out)
      document.querySelectorAll('.section-headline').forEach((headline) => {
        const lines = headline.querySelectorAll('.reveal-line');
        if (lines.length === 0) return;

        const tween = gsap.from(lines, {
          yPercent: 105,
          duration: 0.85,
          ease: 'power4.out',
          stagger: 0.09,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: headline,
            start: 'top 94%',
            fastScrollEnd: true,
            once: true,
          },
        });
        trackScrollTween(headline, tween);
      });

      // 3. Hairline Dividers Drawing Horizontally
      document.querySelectorAll('.hairline-draw').forEach((divider) => {
        const tween = gsap.from(divider, {
          scaleX: 0,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: divider,
            start: 'top 95%',
            fastScrollEnd: true,
            once: true,
          },
        });
        trackScrollTween(divider, tween);
      });

      // 4. Staggered Tag Boxes & Metric Boxes
      document.querySelectorAll('.stagger-tags').forEach((group) => {
        const items = group.children;
        if (!items || items.length === 0) return;

        const tween = gsap.from(items, {
          y: 14,
          opacity: 0,
          duration: 0.48,
          stagger: 0.055,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: group,
            start: 'top 94%',
            fastScrollEnd: true,
            once: true,
          },
        });
        trackScrollTween(group, tween);
      });

      // 5. Timeline Nodes Lighting Up & Milestone Entrance
      timelineItems.forEach((item) => {
        const card = item.querySelector('.timeline-card');
        ScrollTrigger.create({
          trigger: item,
          start: 'top 88%',
          fastScrollEnd: true,
          once: true,
          onEnter: () => {
            item.classList.add('is-lit');
          },
        });

        if (card) {
          const tween = gsap.from(card, {
            y: 20,
            opacity: 0,
            duration: 0.65,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: item,
              start: 'top 92%',
              fastScrollEnd: true,
              once: true,
            },
          });
          trackScrollTween(item, tween);
        }
      });

      let revealTicking = false;
      function scheduleRevealCheck() {
        if (revealTicking) return;
        revealTicking = true;
        window.requestAnimationFrame(() => {
          revealTicking = false;
          revealVisibleOrPassed();
        });
      }

      window.addEventListener('scroll', scheduleRevealCheck, { passive: true });
      window.addEventListener('resize', scheduleRevealCheck, { passive: true });
      revealVisibleOrPassed();
    } catch (_err) {
      initTimelineObserverFallback();
    }
  }

  /* ==========================================================================
     7. Live Kinetic Initialization, Scramble Triggers & Tab Visibility Pause
     ========================================================================== */
  function initKineticMicroInteractions() {
    // Prepare accessible scramble hosts (sr-only + aria-hidden visual span)
    document.querySelectorAll('[data-scramble="true"]').forEach((host) => {
      prepareScrambleHost(host);
    });

    // Hover & keyboard focus scramble on Hero status, Hero role, and CTA buttons
    document.querySelectorAll('.scramble-trigger').forEach((trigger) => {
      const host = trigger.querySelector('[data-scramble="true"]');
      if (!host) return;

      trigger.addEventListener('mouseenter', () => {
        runScramble(host, 350);
      });

      trigger.addEventListener('focus', () => {
        runScramble(host, 350);
      });
    });

    // Viewport-entry cyber decryption scramble on section eyebrows
    const eyebrows = Array.from(document.querySelectorAll('.section-eyebrow'));
    eyebrows.forEach((eyebrow) => {
      prepareScrambleHost(eyebrow);
    });

    if ('IntersectionObserver' in window && eyebrows.length > 0) {
      const eyebrowObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            if (el.dataset.eyebrowScrambled === currentLang) return;
            el.dataset.eyebrowScrambled = currentLang;
            runScramble(el, 350, true);
          });
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.2 }
      );

      eyebrows.forEach((eyebrow) => eyebrowObserver.observe(eyebrow));
    }

    // Start live rotating Refined Teal hero keyword cycler (3s interval)
    syncHeroRotatorLanguage(currentLang);

    // Pause all continuous animations when browser tab is hidden
    document.addEventListener('visibilitychange', () => {
      const isHidden = Boolean(document.hidden);
      document.documentElement.classList.toggle('is-tab-hidden', isHidden);

      if (isHidden) {
        cancelHeroRotatorMotion();
        activeScrambles.forEach((state) => cancelScramble(state));
        const list = rotatingHeroPhrases[currentLang] || rotatingHeroPhrases.en;
        resetHeroRotatorVisual(list[heroPhraseIndex % list.length]);
      } else {
        scheduleNextHeroPhrase();
      }
    });

    // Respond dynamically if user toggles OS reduced-motion setting
    reducedMotionMedia.addEventListener('change', (event) => {
      if (event.matches) {
        cancelHeroRotatorMotion();
        activeScrambles.forEach((state) => cancelScramble(state));
        const list = rotatingHeroPhrases[currentLang] || rotatingHeroPhrases.en;
        resetHeroRotatorVisual(list[heroPhraseIndex % list.length]);
      } else {
        scheduleNextHeroPhrase();
      }
    });
  }

  initKineticMicroInteractions();
  if (initialLang !== 'en') {
    applyLanguage(initialLang, false);
  }
  initGSAPChoreography();
})();
