(function () {
  const TRANSLATIONS = {
    tr: {
      pageTitle: 'Emine Fettahoğlu — Kişisel CV',
      navAbout: 'Hakkımda',
      navEducation: 'Eğitim',
      navExperience: 'Deneyim',
      navVolunteering: 'Gönüllülükler',
      navCompetencies: 'Beceriler',
      navCertificates: 'Sertifikalar',
      navSkills: 'Dil & İlgi Alanları',
      navContact: 'İletişim',
      printBtn: 'Yazdır / PDF Kaydet',
      printAria: 'Sayfayı yazdır veya PDF olarak kaydet',
      themeToDark: 'Koyu Mod',
      themeToLight: 'Açık Mod',
      themeToDarkAria: 'Koyu moda geç',
      themeToLightAria: 'Açık moda geç',
      langSwitchLabel: 'English',
      langSwitchAria: 'Dili İngilizceye çevir',
      roleBadge: 'Sosyal Hizmet Öğrencisi',
      location: 'İstanbul, Türkiye',
      aboutTitle: 'Hakkımda',
      aboutText:
        'Sosyal Hizmet alanında eğitimime devam ederken mesleki ve kişisel açıdan kendimi geliştirmeye odaklanıyorum. Mezuniyetimin ardından özellikle çocuk alanında çalışmalar yürüterek çocukların yaşamına ve toplumsal refaha anlamlı katkılar sağlamayı hedefliyorum.',
      educationTitle: 'Eğitim',
      eduUniName: 'Sabahattin Zaim Üniversitesi',
      eduUniStatus: '2025 – Devam Ediyor',
      eduUniDept: 'Sosyal Hizmet (Lisans)',
      eduHighName: 'Şehit Osman Yıldız Mesleki ve Teknik Anadolu Lisesi',
      eduHighDept: 'Muhasebe ve Finansman',
      experienceTitle: 'Deneyim',
      expClubTitle: 'Üniversite Sosyal Hizmet Kulübü',
      expClubTag: 'Organizasyon',
      expClubDetail: 'Kulüp etkinlikleri ve organizasyon süreçlerinin planlanması ve yürütülmesi',
      expRole: 'Muhasebe Stajyeri',
      expDetail: 'Muhasebe ve Finansman Stajı (1 Yıl)',
      expTasks: 'Evrak takibi, veri düzenleme ve ekip içi iletişim süreçlerinde aktif görev',
      volunteeringTitle: 'Gönüllülükler',
      volOrg: 'Yeşilay',
      volRole: 'Gönüllü',
      competenciesTitle: 'Beceriler',
      skillsHint: 'Detay için tıklayın',
      skillCase: 'Vaka Yönetimi ve Takibi',
      skillCaseSource: 'Okul & Dersler',
      skillCaseDesc:
        'Sosyal Hizmet bölümündeki derslerde vaka değerlendirme, planlama ve süreç izleme ilkeleri üzerinden temel bilgi edindim; ders örnekleri ve uygulamalı çalışmalar aracılığıyla vaka takibinin sistematik yapısını öğrendim.',
      skillInterview: 'Görüşme Teknikleri',
      skillInterviewSource: 'Okul & Gönüllülük',
      skillInterviewDesc:
        'Üniversite derslerinde görüşme, etkin dinleme ve empatik iletişim yaklaşımlarının kuramsal temelini öğrendim; kulüp ve gönüllülük faaliyetlerindeki birebir iletişim süreçleriyle bu teknikleri pratikte gözlemleme ve geliştirme fırsatı buldum.',
      skillCrisis: 'Kriz Müdahalesi',
      skillCrisisSource: 'Okul, Gönüllülük & Seminerler',
      skillCrisisDesc:
        'Bölüm derslerindeki temel kriz yaklaşımını, katıldığım davranışsal bağımlılık ve psikopatoloji seminerleriyle ayrıca gönüllülük deneyimlerimle pekiştirerek zorlu durumlara soğukkanlı ve destekleyici yaklaşma konusunda gelişim sağladım.',
      skillStress: 'Stres Yönetimi',
      skillStressSource: 'Gönüllülük, Staj & Kişisel Merak',
      skillStressDesc:
        'Sosyal Hizmet Kulübü organizasyonları, muhasebe stajı ve gönüllülük çalışmalarında zaman yönetimi ve yoğunlukla başa çıkma deneyimi kazandım; kendi merakımla da stres yönetimi yöntemlerini araştırıp uygulayarak bu becerimi güçlendirdim.',
      skillDigital: 'Dijital ve Ofis Araçları',
      skillDigitalLevel: 'Temel Düzey',
      skillDigitalSource: 'Okul, Staj & Kişisel Merak',
      skillDigitalDesc:
        'Lisedeki Muhasebe ve Finansman eğitimi ile 1 yıllık staj sürecindeki evrak ve veri düzenleme işlerinde temel ofis araçlarını aktif kullandım; bilgisayara olan kişisel merakım sayesinde de dijital araçları araştırıp bu kişisel web sayfasını oluşturarak deneyim kazandım.',
      certsTitle: 'Sertifikalar ve Belgeler',
      certsCount: '4 Belge',
      certTypeParticipation: 'Katılım Belgesi',
      certViewBtn: 'Belgeyi Görüntüle',
      cert1Date: '17 Aralık 2025',
      cert1Title: 'Romantik İlişkilerde Borderline ve Bipolar Bozukluk',
      cert1Issuer: 'Etkili Psikoloji · Uzm. Kln. Psk. Nihal Karagöz',
      cert1Meta: 'Etkili Psikoloji · Uzm. Kln. Psk. Nihal Karagöz · 17 Aralık 2025',
      cert2Date: '02 Aralık 2025',
      cert2Title: 'Davranışsal Bağımlılıkları Anlamak',
      cert2Issuer: 'İstanbul Sabahattin Zaim Üniversitesi · Bağımlılıkla Mücadele Komisyonu',
      cert2Meta: 'İstanbul Sabahattin Zaim Üniversitesi · Bağımlılıkla Mücadele Komisyonu · 02 Aralık 2025',
      cert3Date: '07 Ekim 2025',
      cert3Title: 'Tez Yazma Süreci: Kaynak, Yöntem ve Motivasyon',
      cert3Issuer: 'SHF Sosyal Hizmet Akademisi',
      cert3Meta: 'SHF Sosyal Hizmet Akademisi · 07 Ekim 2025',
      cert5Date: 'Genç Kızılay İZÜ',
      cert5Title: 'Akran Eğitimi',
      cert5Issuer: 'Genç Kızılay · İstanbul Sabahattin Zaim Üniversitesi Eğitim Birimi',
      cert5Meta: 'Genç Kızılay · İstanbul Sabahattin Zaim Üniversitesi Eğitim Birimi',
      languagesTitle: 'Yabancı Dil',
      langEnglish: 'İngilizce',
      langLevel: 'Orta Seviye',
      langLevelAria: 'Orta seviye (5 üzerinden 3)',
      interestsTitle: 'İlgi Alanları',
      interestGuitar: 'Gitar Çalmak',
      interestComputer: 'Bilgisayar',
      contactTitle: 'İletişim',
      contactEmail: 'E-posta',
      footerText: 'Emine Fettahoğlu · Kişisel CV Sayfası',
      modalFullSize: 'Tam Boyut',
      modalCloseAria: 'Önizlemeyi kapat',
      backToTopAria: 'Yukarı çık',
    },
    en: {
      pageTitle: 'Emine Fettahoğlu — Personal CV',
      navAbout: 'About',
      navEducation: 'Education',
      navExperience: 'Experience',
      navVolunteering: 'Volunteering',
      navCompetencies: 'Skills',
      navCertificates: 'Certificates',
      navSkills: 'Languages & Interests',
      navContact: 'Contact',
      printBtn: 'Print / Save PDF',
      printAria: 'Print page or save as PDF',
      themeToDark: 'Dark Mode',
      themeToLight: 'Light Mode',
      themeToDarkAria: 'Switch to dark mode',
      themeToLightAria: 'Switch to light mode',
      langSwitchLabel: 'Türkçe',
      langSwitchAria: 'Dili Türkçeye çevir',
      roleBadge: 'Social Work Student',
      location: 'Istanbul, Turkey',
      aboutTitle: 'About',
      aboutText:
        'While continuing my undergraduate studies in Social Work, I focus on my professional and personal development. After graduation, I aim to work especially in the field of child welfare and make meaningful contributions to children’s lives and social well-being.',
      educationTitle: 'Education',
      eduUniName: 'Sabahattin Zaim University',
      eduUniStatus: '2025 – Ongoing',
      eduUniDept: 'Social Work (Undergraduate)',
      eduHighName: 'Şehit Osman Yıldız Vocational and Technical Anatolian High School',
      eduHighDept: 'Accounting and Finance',
      experienceTitle: 'Experience',
      expClubTitle: 'University Social Work Club',
      expClubTag: 'Organization',
      expClubDetail: 'Planning and coordination of club events and organizational activities',
      expRole: 'Accounting Intern',
      expDetail: 'Accounting and Finance Internship (1 Year)',
      expTasks: 'Document tracking, data organization, and active support in internal team communication processes',
      volunteeringTitle: 'Volunteering',
      volOrg: 'Turkish Green Crescent (Yeşilay)',
      volRole: 'Volunteer',
      competenciesTitle: 'Skills',
      skillsHint: 'Click for details',
      skillCase: 'Case Management and Follow-up',
      skillCaseSource: 'University Coursework',
      skillCaseDesc:
        'Through undergraduate coursework in Social Work, I built foundational knowledge in case assessment, planning, and follow-up principles, learning how systematic case tracking is structured via class examples and applied exercises.',
      skillInterview: 'Interviewing Techniques',
      skillInterviewSource: 'Coursework & Volunteering',
      skillInterviewDesc:
        'I learned the theoretical foundations of interviewing, active listening, and empathic communication in my university classes, and strengthened these techniques through one-on-one interactions in club and volunteering activities.',
      skillCrisis: 'Crisis Intervention',
      skillCrisisSource: 'Coursework, Volunteering & Seminars',
      skillCrisisDesc:
        'I built a foundational approach to crisis response in my department courses and reinforced it with seminars on behavioral addictions and psychopathology alongside volunteering experiences, developing a calm and supportive stance in challenging situations.',
      skillStress: 'Stress Management',
      skillStressSource: 'Volunteering, Internship & Self-Study',
      skillStressDesc:
        'I gained experience managing time pressure and workload through Social Work Club events, my accounting internship, and volunteering activities; driven by personal curiosity, I also researched and practiced stress-coping strategies.',
      skillDigital: 'Digital and Office Tools',
      skillDigitalLevel: 'Basic Level',
      skillDigitalSource: 'School, Internship & Self-Taught',
      skillDigitalDesc:
        'I actively used basic office tools during my high school Accounting and Finance classes and document/data organization tasks in my 1-year internship; out of personal curiosity for computers, I further developed my digital skills by exploring tools and building this personal CV website.',
      certsTitle: 'Certificates & Documents',
      certsCount: '4 Certificates',
      certTypeParticipation: 'Certificate of Participation',
      certViewBtn: 'View Certificate',
      cert1Date: 'December 17, 2025',
      cert1Title: 'Borderline and Bipolar Disorder in Romantic Relationships',
      cert1Issuer: 'Etkili Psikoloji · Spec. Clin. Psych. Nihal Karagöz',
      cert1Meta: 'Etkili Psikoloji · Spec. Clin. Psych. Nihal Karagöz · December 17, 2025',
      cert2Date: 'December 2, 2025',
      cert2Title: 'Understanding Behavioral Addictions',
      cert2Issuer: 'Istanbul Sabahattin Zaim University · Anti-Addiction Commission',
      cert2Meta: 'Istanbul Sabahattin Zaim University · Anti-Addiction Commission · December 2, 2025',
      cert3Date: 'October 7, 2025',
      cert3Title: 'Thesis Writing Process: Sources, Methods & Motivation',
      cert3Issuer: 'SHF Social Work Academy',
      cert3Meta: 'SHF Social Work Academy · October 7, 2025',
      cert5Date: 'Young Red Crescent IZU',
      cert5Title: 'Peer Education',
      cert5Issuer: 'Young Red Crescent · Istanbul Sabahattin Zaim University Education Unit',
      cert5Meta: 'Young Red Crescent · Istanbul Sabahattin Zaim University Education Unit',
      languagesTitle: 'Languages',
      langEnglish: 'English',
      langLevel: 'Intermediate',
      langLevelAria: 'Intermediate (3 out of 5)',
      interestsTitle: 'Interests',
      interestGuitar: 'Playing Guitar',
      interestComputer: 'Computers',
      contactTitle: 'Contact',
      contactEmail: 'Email',
      footerText: 'Emine Fettahoğlu · Personal CV Page',
      modalFullSize: 'Full Size',
      modalCloseAria: 'Close preview',
      backToTopAria: 'Back to top',
    },
  };

  const root = document.documentElement;
  const themeToggleBtn = document.getElementById('theme-toggle');
  const themeLabel = document.getElementById('theme-label');
  const langToggleBtn = document.getElementById('lang-toggle');
  const langLabel = document.getElementById('lang-label');
  const printBtn = document.getElementById('print-btn');
  const levelDots = document.getElementById('lang-level-dots');
  const backToTopBtn = document.getElementById('back-to-top');
  const navLinks = Array.from(document.querySelectorAll('.nav-pill[data-section]'));
  const observedSections = navLinks
    .map(function (link) {
      return document.getElementById(link.getAttribute('data-section'));
    })
    .filter(Boolean);

  const modal = document.getElementById('cert-modal');
  const modalImg = document.getElementById('cert-modal-img');
  const modalTitle = document.getElementById('cert-modal-title');
  const modalMeta = document.getElementById('cert-modal-meta');
  const modalOpenLink = document.getElementById('cert-modal-open');
  const modalCloseBtn = document.getElementById('cert-modal-close');

  let currentLang = root.getAttribute('data-lang') === 'en' ? 'en' : 'tr';
  let activeCertKey = null;

  function syncThemeUI() {
    if (!themeToggleBtn || !themeLabel) return;
    const isDark = root.getAttribute('data-theme') === 'dark';
    const dict = TRANSLATIONS[currentLang];
    themeToggleBtn.setAttribute('aria-pressed', String(isDark));
    themeToggleBtn.setAttribute('aria-label', isDark ? dict.themeToLightAria : dict.themeToDarkAria);
    themeLabel.textContent = isDark ? dict.themeToLight : dict.themeToDark;
  }

  function applyLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'tr';
    const dict = TRANSLATIONS[currentLang];

    root.lang = currentLang;
    if (currentLang === 'en') {
      root.setAttribute('data-lang', 'en');
    } else {
      root.removeAttribute('data-lang');
    }

    document.title = dict.pageTitle;

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const key = el.getAttribute('data-i18n');
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.textContent = dict[key];
      }
    });

    if (langToggleBtn && langLabel) {
      langToggleBtn.setAttribute('aria-pressed', String(currentLang === 'en'));
      langToggleBtn.setAttribute('aria-label', dict.langSwitchAria);
      langLabel.textContent = dict.langSwitchLabel;
    }

    if (printBtn) {
      printBtn.setAttribute('aria-label', dict.printAria);
    }

    if (levelDots) {
      levelDots.setAttribute('aria-label', dict.langLevelAria);
    }

    if (modalCloseBtn) {
      modalCloseBtn.setAttribute('aria-label', dict.modalCloseAria);
    }

    if (backToTopBtn) {
      backToTopBtn.setAttribute('aria-label', dict.backToTopAria);
    }

    if (activeCertKey && modal && !modal.hidden) {
      modalTitle.textContent = dict[activeCertKey + 'Title'] || '';
      modalMeta.textContent = dict[activeCertKey + 'Meta'] || '';
      modalImg.alt = modalTitle.textContent;
    }

    syncThemeUI();
  }

  // Aktif bölüm takibi (Scroll-Spy)
  function setActiveNav(sectionId) {
    navLinks.forEach(function (link) {
      link.classList.toggle('is-active', link.getAttribute('data-section') === sectionId);
    });
  }

  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      const id = link.getAttribute('data-section');
      if (id) setActiveNav(id);
    });
  });

  function updateScrollState() {
    if (backToTopBtn) {
      backToTopBtn.hidden = window.scrollY < 320;
    }

    if (observedSections.length === 0) return;

    const scrollBottom = window.innerHeight + window.scrollY;
    const docHeight = document.documentElement.scrollHeight;
    if (scrollBottom >= docHeight - 24) {
      setActiveNav(observedSections[observedSections.length - 1].id);
      return;
    }

    const offset = 150;
    let currentId = observedSections[0].id;
    for (let i = 0; i < observedSections.length; i++) {
      if (observedSections[i].getBoundingClientRect().top <= offset) {
        currentId = observedSections[i].id;
      }
    }
    setActiveNav(currentId);
  }

  window.addEventListener('scroll', updateScrollState, { passive: true });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Tema düğmesi
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', function () {
      const nextIsDark = root.getAttribute('data-theme') !== 'dark';
      if (nextIsDark) {
        root.setAttribute('data-theme', 'dark');
      } else {
        root.removeAttribute('data-theme');
      }

      try {
        localStorage.setItem('cv-theme', nextIsDark ? 'dark' : 'light');
      } catch (e) {}

      syncThemeUI();
    });
  }

  // Dil düğmesi
  if (langToggleBtn) {
    langToggleBtn.addEventListener('click', function () {
      const nextLang = currentLang === 'tr' ? 'en' : 'tr';
      try {
        localStorage.setItem('cv-lang', nextLang);
      } catch (e) {}
      applyLanguage(nextLang);
    });
  }

  // Sertifika ve belge önizleme penceresi
  let lastTrigger = null;

  function openModal(trigger) {
    if (!modal || !modalImg || !modalTitle || !modalMeta || !modalOpenLink || !modalCloseBtn) return;
    const src = trigger.getAttribute('data-cert-src');
    const certKey = trigger.getAttribute('data-cert-key');
    if (!src || !certKey) return;

    const dict = TRANSLATIONS[currentLang];
    const title = dict[certKey + 'Title'] || '';
    const meta = dict[certKey + 'Meta'] || '';

    lastTrigger = trigger;
    activeCertKey = certKey;
    modalImg.src = src;
    modalImg.alt = title;
    modalTitle.textContent = title;
    modalMeta.textContent = meta;
    modalOpenLink.href = src;

    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modalCloseBtn.focus();
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    modal.setAttribute('aria-hidden', 'true');
    modalImg.src = '';
    activeCertKey = null;
    document.body.style.overflow = '';
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  }

  document.querySelectorAll('[data-cert-src]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      openModal(btn);
    });
  });

  if (modalCloseBtn && modal) {
    modalCloseBtn.addEventListener('click', closeModal);

    modal.addEventListener('click', function (event) {
      if (event.target && event.target.getAttribute('data-close-modal') === 'true') {
        closeModal();
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !modal.hidden) {
        closeModal();
      }
    });
  }

  // Açılır beceri kartları
  document.querySelectorAll('.skill-trigger').forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      const card = trigger.closest('.skill-item');
      const detailId = trigger.getAttribute('aria-controls');
      const detailEl = detailId ? document.getElementById(detailId) : null;
      if (!card || !detailEl) return;

      const nextOpen = trigger.getAttribute('aria-expanded') !== 'true';
      trigger.setAttribute('aria-expanded', String(nextOpen));
      card.classList.toggle('is-open', nextOpen);
      detailEl.hidden = !nextOpen;
    });
  });

  applyLanguage(currentLang);
  updateScrollState();
})();
