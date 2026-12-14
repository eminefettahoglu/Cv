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
      hl1Title: 'Çocuk Alanı Hedefi',
      hl1Desc: 'Mezuniyet sonrası çocuk refahı ve gelişimi odaklı çalışmalar',
      hl2Title: 'Saha & Gönüllülük',
      hl2Desc: 'Yeşilay ve okul rehberliği ile aktif toplumsal katkı',
      hl3Title: '4+ Belge & Gelişim',
      hl3Desc: 'Alan seminerleri, kulüp organizasyonu ve çok yönlü beceriler',
      educationTitle: 'Eğitim',
      eduUniName: 'Sabahattin Zaim Üniversitesi',
      eduUniStatus: '2025 – Devam Ediyor',
      eduUniDept: 'Sosyal Hizmet (Lisans)',
      eduHighName: 'Şehit Osman Yıldız Mesleki ve Teknik Anadolu Lisesi',
      eduHighDept: 'Muhasebe ve Finansman',
      experienceTitle: 'Deneyim',
      expClubTitle: 'Üniversite Sosyal Hizmet Kulübü',
      expClubTag: 'Organizasyon',
      expClubDetail:
        'Kulüp bünyesinde düzenlenen seminer, söyleşi ve sosyal farkındalık etkinliklerinin planlanması, duyuru koordinasyonu ve organizasyon süreçlerinin yürütülmesinde aktif görev aldım. Ekip içi iş birliğiyle etkinlik akışının düzenli ilerlemesine ve öğrenci katılımının desteklenmesine katkı sağladım.',
      expRole: 'Muhasebe Stajyeri',
      expDetailLong:
        'Muhasebe ve Finansman Stajı (1 Yıl) kapsamında günlük evrak takibi, belge arşivleme ve veri düzenleme süreçlerinde aktif olarak görev aldım. İş akışlarının düzenli ilerlemesine destek olurken ekip içi iletişim, sorumluluk bilinci ve zaman yönetimi konularında önemli iş tecrübesi edindim.',
      volunteeringTitle: 'Gönüllülükler',
      volOrg: 'Yeşilay',
      volRole: '2026 · Gönüllü',
      volItem1: 'Ergenlik çağındaki öğrencilere yönelik madde bağımlılığıyla mücadele temalı tiyatro etkinliklerinde görev alınması',
      volItem2: 'Ev hanımlarına yönelik düzenlenen karakalem resim eğitimi etkinliklerine destek verilmesi',
      volItem3: 'Başakşehir Borsa MESEM öğrencileri için bilgilendirici sinema gösterimi, piknik ve açık hava takım oyunu eşliğinde farkındalık etkinlikleri',
      volItem4: 'Anaokulu öğrencilerine yönelik “Sağlıklı ve Sağlıksız Yiyecekler” farkındalık etkinliğinin gerçekleştirilmesi',
      volItem5: 'Etnospor Kültür Festivali kapsamında Yeşilay bilgilendirme ve tanıtım standında gönüllü olarak görev alınması',
      volSchoolTitle: 'Okul Tanıtım ve Rehberlik Gönüllülüğü',
      volSchoolTag: '2025 · Lise Dönemi',
      volSchoolDesc:
        'Lise öğrenimim sırasında otizm ve Down sendromlu öğrencilere okulu gezdirip birimlerin tanıtımını yaparak okul ortamına uyum süreçlerine destek oldum.',
      competenciesTitle: 'Beceriler',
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
      interestGuitarTag: 'Orta Düzey',
      interestGuitarDesc:
        'Gitar çalmaya uzun süredir ilgi duyuyorum; akor geçişleri, ritim kalıpları ve farklı parçaları seslendirme konusunda orta düzeyde bilgi ve pratiğe sahibim. Boş zamanlarımda yeni ezgiler öğrenerek müzik kulağımı ve tekniğimi geliştirmeye devam ediyorum.',
      interestComputer: 'Bilgisayar',
      interestComputerTag: 'Dijital & Oyun',
      interestComputerDesc:
        'Küçüklüğümden beri bilgisayara ve dijital dünyaya karşı büyük bir ilgim var; özellikle bilgisayar oyunları, oyunların görsel dünyaları ve etkileşimli yapıları en çok ilgimi çeken alanlar arasında yer alıyor. Teknolojiyi keşfetmekten ve dijital ortamlarda üretken vakit geçirmekten keyif alıyorum.',
      contactTitle: 'İletişim',
      contactEmail: 'E-posta',
      copyEmail: 'Kopyala',
      copyEmailCopied: 'Kopyalandı!',
      copyEmailAria: 'E-posta adresini kopyala',
      copyGithubAria: 'GitHub bağlantısını kopyala',
      quickMsgTitle: 'Hızlı Mesaj Gönder',
      quickMsgNote: 'Mesajınız Gmail taslağı olarak hazırlanır',
      msgSenderPlaceholder: 'Adınız / Kurumunuz',
      msgSubjectPlaceholder: 'Konu (örn. Staj / Gönüllülük)',
      msgBodyPlaceholder: 'Mesajınızı buraya yazabilirsiniz...',
      msgSendBtn: 'Gmail ile Gönder',
      msgDefaultSubject: 'CV Sayfası Üzerinden İletişim',
      msgSenderLabel: 'Gönderen',
      footerText: 'Emine Fettahoğlu · Kişisel CV Sayfası',
      modalDownload: 'İndir',
      modalFullSize: 'Tam Boyut',
      modalPrevAria: 'Önceki belge',
      modalNextAria: 'Sonraki belge',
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
      hl1Title: 'Child Welfare Focus',
      hl1Desc: 'Post-graduation work focused on child well-being and development',
      hl2Title: 'Field & Volunteering',
      hl2Desc: 'Active social contribution through Yeşilay and school peer guidance',
      hl3Title: '4+ Certificates & Growth',
      hl3Desc: 'Field seminars, club organization, and versatile competencies',
      educationTitle: 'Education',
      eduUniName: 'Sabahattin Zaim University',
      eduUniStatus: '2025 – Ongoing',
      eduUniDept: 'Social Work (Undergraduate)',
      eduHighName: 'Şehit Osman Yıldız Vocational and Technical Anatolian High School',
      eduHighDept: 'Accounting and Finance',
      experienceTitle: 'Experience',
      expClubTitle: 'University Social Work Club',
      expClubTag: 'Organization',
      expClubDetail:
        'I took an active role in planning, coordinating announcements, and managing operational processes for seminars, talks, and social awareness events organized by the club. Through team collaboration, I contributed to smooth event execution and student engagement.',
      expRole: 'Accounting Intern',
      expDetailLong:
        'During my 1-year Accounting and Finance Internship, I actively assisted with daily document tracking, filing, and data organization processes. While supporting smooth workflows, I gained valuable workplace experience in internal team communication, accountability, and time management.',
      volunteeringTitle: 'Volunteering',
      volOrg: 'Turkish Green Crescent (Yeşilay)',
      volRole: '2026 · Volunteer',
      volItem1: 'Supporting substance-addiction awareness theater activities for adolescent students',
      volItem2: 'Assisting in charcoal drawing workshops organized for homemakers',
      volItem3: 'Awareness activities including educational film screenings, picnics, and outdoor team games for Başakşehir Borsa MESEM students',
      volItem4: 'Conducting a “Healthy and Unhealthy Foods” awareness activity for kindergarten students',
      volItem5: 'Volunteering at the Yeşilay awareness and information booth during the Ethnosport Cultural Festival',
      volSchoolTitle: 'School Orientation & Peer Guidance Volunteering',
      volSchoolTag: '2025 · High School',
      volSchoolDesc:
        'During high school, I guided students with autism and Down syndrome on campus tours, introducing school units and supporting their orientation to the school environment.',
      competenciesTitle: 'Skills',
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
      interestGuitarTag: 'Intermediate',
      interestGuitarDesc:
        'I have had a lasting interest in playing the guitar and possess an intermediate level of knowledge and practice in chord transitions, rhythm patterns, and performing various pieces. In my free time, I continue developing my musical ear and technique by learning new melodies.',
      interestComputer: 'Computers',
      interestComputerTag: 'Digital & Gaming',
      interestComputerDesc:
        'Since childhood, I have been deeply interested in computers and the digital world, with a particular curiosity for video games, their visual worlds, and interactive mechanics. I enjoy exploring technology and spending creative time in digital environments.',
      contactTitle: 'Contact',
      contactEmail: 'Email',
      copyEmail: 'Copy',
      copyEmailCopied: 'Copied!',
      copyEmailAria: 'Copy email address',
      copyGithubAria: 'Copy GitHub link',
      quickMsgTitle: 'Send a Quick Message',
      quickMsgNote: 'Your message opens as a ready Gmail draft',
      msgSenderPlaceholder: 'Your Name / Organization',
      msgSubjectPlaceholder: 'Subject (e.g., Internship / Volunteering)',
      msgBodyPlaceholder: 'Write your message here...',
      msgSendBtn: 'Send via Gmail',
      msgDefaultSubject: 'Contact via Personal CV Page',
      msgSenderLabel: 'From',
      footerText: 'Emine Fettahoğlu · Personal CV Page',
      modalDownload: 'Download',
      modalFullSize: 'Full Size',
      modalPrevAria: 'Previous certificate',
      modalNextAria: 'Next certificate',
      modalCloseAria: 'Close preview',
      backToTopAria: 'Back to top',
    },
  };

  const root = document.documentElement;
  const scrollProgressEl = document.getElementById('scroll-progress');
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
  const modalDownloadLink = document.getElementById('cert-modal-download');
  const modalOpenLink = document.getElementById('cert-modal-open');
  const modalPrevBtn = document.getElementById('cert-modal-prev');
  const modalNextBtn = document.getElementById('cert-modal-next');
  const modalCounter = document.getElementById('cert-modal-counter');
  const modalCloseBtn = document.getElementById('cert-modal-close');
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const copyGithubBtn = document.getElementById('copy-github-btn');
  const quickMsgForm = document.getElementById('quick-message-form');
  const msgSenderInput = document.getElementById('msg-sender');
  const msgSubjectInput = document.getElementById('msg-subject');
  const msgBodyInput = document.getElementById('msg-body');
  const certTriggers = Array.from(document.querySelectorAll('[data-cert-src]'));

  let currentLang = root.getAttribute('data-lang') === 'en' ? 'en' : 'tr';
  let activeCertKey = null;
  let activeCertIndex = -1;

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

    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute('placeholder', dict[key]);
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

    if (modalPrevBtn) {
      modalPrevBtn.setAttribute('aria-label', dict.modalPrevAria);
    }

    if (modalNextBtn) {
      modalNextBtn.setAttribute('aria-label', dict.modalNextAria);
    }

    if (copyEmailBtn) {
      copyEmailBtn.setAttribute('aria-label', dict.copyEmailAria);
      if (copyEmailBtn.classList.contains('is-copied')) {
        copyEmailBtn.textContent = dict.copyEmailCopied;
      }
    }

    if (copyGithubBtn) {
      copyGithubBtn.setAttribute('aria-label', dict.copyGithubAria);
      if (copyGithubBtn.classList.contains('is-copied')) {
        copyGithubBtn.textContent = dict.copyEmailCopied;
      }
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

  // Aktif bölüm takibi (Scroll-Spy) ve Okuma İlerleme Çubuğu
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
    const docHeight = document.documentElement.scrollHeight;
    const maxScroll = docHeight - window.innerHeight;

    if (scrollProgressEl) {
      const progress = maxScroll > 0 ? Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100)) : 0;
      scrollProgressEl.style.width = progress.toFixed(1) + '%';
    }

    if (backToTopBtn) {
      backToTopBtn.hidden = window.scrollY < 320;
    }

    if (observedSections.length === 0) return;

    const scrollBottom = window.innerHeight + window.scrollY;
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
  window.addEventListener('resize', updateScrollState, { passive: true });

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

  // Tek tıkla kopyala (E-posta ve GitHub)
  function bindCopyButton(btn) {
    if (!btn) return;
    let resetTimer = null;

    btn.addEventListener('click', function () {
      const textToCopy = btn.getAttribute('data-copy-text') || '';
      if (!textToCopy) return;

      function showCopiedState() {
        const dict = TRANSLATIONS[currentLang];
        btn.classList.add('is-copied');
        btn.textContent = dict.copyEmailCopied;
        if (resetTimer) clearTimeout(resetTimer);
        resetTimer = setTimeout(function () {
          btn.classList.remove('is-copied');
          btn.textContent = TRANSLATIONS[currentLang].copyEmail;
        }, 2000);
      }

      function fallbackCopy() {
        const ta = document.createElement('textarea');
        ta.value = textToCopy;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch (e) {}
        document.body.removeChild(ta);
        showCopiedState();
      }

      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard.writeText(textToCopy).then(showCopiedState).catch(fallbackCopy);
      } else {
        fallbackCopy();
      }
    });
  }

  bindCopyButton(copyEmailBtn);
  bindCopyButton(copyGithubBtn);

  // Hızlı Mesaj Gönder (Gmail taslağı oluşturur)
  if (quickMsgForm) {
    quickMsgForm.addEventListener('submit', function (event) {
      event.preventDefault();
      const dict = TRANSLATIONS[currentLang];
      const sender = msgSenderInput ? msgSenderInput.value.trim() : '';
      const subjectRaw = msgSubjectInput ? msgSubjectInput.value.trim() : '';
      const bodyRaw = msgBodyInput ? msgBodyInput.value.trim() : '';

      const subject = subjectRaw || dict.msgDefaultSubject;
      const bodyParts = [];
      if (sender) {
        bodyParts.push(dict.msgSenderLabel + ': ' + sender);
      }
      if (bodyRaw) {
        bodyParts.push(bodyRaw);
      }

      const gmailUrl =
        'https://mail.google.com/mail/?view=cm&fs=1&to=eminefettah80@gmail.com' +
        '&su=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(bodyParts.join('\n\n'));

      window.open(gmailUrl, '_blank', 'noopener,noreferrer');
    });
  }

  // Sertifika ve belge önizleme penceresi
  let lastTrigger = null;

  function renderCertByIndex(index) {
    if (!modal || !modalImg || !modalTitle || !modalMeta || !modalOpenLink || certTriggers.length === 0) return;
    const safeIndex = (index + certTriggers.length) % certTriggers.length;
    const trigger = certTriggers[safeIndex];
    const src = trigger.getAttribute('data-cert-src');
    const certKey = trigger.getAttribute('data-cert-key');
    if (!src || !certKey) return;

    const dict = TRANSLATIONS[currentLang];
    const title = dict[certKey + 'Title'] || '';
    const meta = dict[certKey + 'Meta'] || '';
    const cleanFileName = src.split('?')[0].split('/').pop() || 'belge.jpg';

    activeCertIndex = safeIndex;
    activeCertKey = certKey;
    modalImg.src = src;
    modalImg.alt = title;
    modalTitle.textContent = title;
    modalMeta.textContent = meta;
    modalOpenLink.href = src;

    if (modalDownloadLink) {
      modalDownloadLink.href = src;
      modalDownloadLink.setAttribute('download', cleanFileName);
    }

    if (modalCounter) {
      modalCounter.textContent = (safeIndex + 1) + ' / ' + certTriggers.length;
    }
  }

  function openModal(trigger, index) {
    if (!modal || !modalCloseBtn) return;
    lastTrigger = trigger;
    renderCertByIndex(index);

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
    activeCertIndex = -1;
    document.body.style.overflow = '';
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  }

  certTriggers.forEach(function (btn, idx) {
    btn.addEventListener('click', function () {
      openModal(btn, idx);
    });
  });

  if (modalPrevBtn) {
    modalPrevBtn.addEventListener('click', function () {
      if (activeCertIndex >= 0) renderCertByIndex(activeCertIndex - 1);
    });
  }

  if (modalNextBtn) {
    modalNextBtn.addEventListener('click', function () {
      if (activeCertIndex >= 0) renderCertByIndex(activeCertIndex + 1);
    });
  }

  if (modalCloseBtn && modal) {
    modalCloseBtn.addEventListener('click', closeModal);

    modal.addEventListener('click', function (event) {
      if (event.target && event.target.getAttribute('data-close-modal') === 'true') {
        closeModal();
      }
    });

    document.addEventListener('keydown', function (event) {
      if (modal.hidden) return;
      if (event.key === 'Escape') {
        closeModal();
      } else if (event.key === 'ArrowLeft' && activeCertIndex >= 0) {
        renderCertByIndex(activeCertIndex - 1);
      } else if (event.key === 'ArrowRight' && activeCertIndex >= 0) {
        renderCertByIndex(activeCertIndex + 1);
      }
    });
  }

  // Ortak açılır kartlar (Deneyim, Beceriler, İlgi Alanları)
  document.querySelectorAll('.expand-trigger').forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      const card = trigger.closest('.expand-card');
      const detailId = trigger.getAttribute('aria-controls');
      const detailEl = detailId ? document.getElementById(detailId) : null;
      if (!card || !detailEl) return;

      const nextOpen = trigger.getAttribute('aria-expanded') !== 'true';
      trigger.setAttribute('aria-expanded', String(nextOpen));
      card.classList.toggle('is-open', nextOpen);
      detailEl.hidden = !nextOpen;
    });
  });

  // Yazdır / PDF Kaydet sırasında tüm açılır açıklamaları otomatik aç
  let tempOpenedBodies = [];

  function expandAllForPrint() {
    if (tempOpenedBodies.length > 0) return;
    document.querySelectorAll('.expand-body[hidden]').forEach(function (el) {
      el.removeAttribute('hidden');
      tempOpenedBodies.push(el);
    });
  }

  function restoreAfterPrint() {
    tempOpenedBodies.forEach(function (el) {
      el.setAttribute('hidden', '');
    });
    tempOpenedBodies = [];
  }

  window.addEventListener('beforeprint', expandAllForPrint);
  window.addEventListener('afterprint', restoreAfterPrint);

  if (printBtn) {
    printBtn.addEventListener('click', function () {
      expandAllForPrint();
      window.print();
      setTimeout(restoreAfterPrint, 500);
    });
  }

  // Etkileşimli Arka Plan Su / Dalga Efekti
  const canvas = document.getElementById('bg-waves');
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (canvas && canvas.getContext && !reducedMotion) {
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let dpr = 1;
    let pointerX = -9999;
    let pointerY = -9999;
    let pointerActive = false;
    let lastRippleAt = 0;
    const ripples = [];

    function resizeCanvas() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function addRipple(x, y, maxR, alpha) {
      if (ripples.length > 18) ripples.shift();
      ripples.push({ x: x, y: y, r: 6, maxR: maxR, alpha: alpha });
    }

    window.addEventListener('resize', resizeCanvas);
    window.addEventListener(
      'pointermove',
      function (e) {
        pointerX = e.clientX;
        pointerY = e.clientY;
        pointerActive = true;
        const now = performance.now();
        if (now - lastRippleAt > 110) {
          lastRippleAt = now;
          addRipple(e.clientX, e.clientY, 130, 0.24);
        }
      },
      { passive: true }
    );

    window.addEventListener(
      'pointerdown',
      function (e) {
        addRipple(e.clientX, e.clientY, 220, 0.34);
      },
      { passive: true }
    );

    window.addEventListener('pointerleave', function () {
      pointerActive = false;
    });

    resizeCanvas();

    const waveLayers = [
      { baseY: 0.26, amp: 18, freq: 0.0042, speed: 0.0008, colorLight: 'rgba(37, 99, 235, 0.075)', colorDark: 'rgba(96, 165, 250, 0.11)' },
      { baseY: 0.54, amp: 24, freq: 0.0034, speed: -0.00065, colorLight: 'rgba(124, 58, 237, 0.07)', colorDark: 'rgba(139, 92, 246, 0.11)' },
      { baseY: 0.80, amp: 20, freq: 0.0048, speed: 0.00055, colorLight: 'rgba(91, 77, 245, 0.065)', colorDark: 'rgba(99, 102, 241, 0.10)' },
    ];

    function renderWaves(time) {
      ctx.clearRect(0, 0, width, height);
      const isDark = root.getAttribute('data-theme') === 'dark';

      // Dalga katmanları
      for (let i = 0; i < waveLayers.length; i++) {
        const layer = waveLayers[i];
        const y0 = height * layer.baseY;
        ctx.beginPath();
        ctx.moveTo(0, height);

        for (let x = 0; x <= width; x += 24) {
          let y = y0 + Math.sin(x * layer.freq + time * layer.speed + i * 1.4) * layer.amp;
          y += Math.cos(x * layer.freq * 0.65 - time * layer.speed * 1.2) * (layer.amp * 0.45);

          if (pointerActive) {
            const dx = x - pointerX;
            const dy = y - pointerY;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 220) {
              const force = (1 - dist / 220);
              y += Math.sin(dist * 0.055 - time * 0.006) * 18 * force;
            }
          }

          ctx.lineTo(x, y);
        }

        ctx.lineTo(width, height);
        ctx.closePath();
        ctx.fillStyle = isDark ? layer.colorDark : layer.colorLight;
        ctx.fill();
      }

      // Fare su halkaları (ripples)
      for (let j = ripples.length - 1; j >= 0; j--) {
        const rp = ripples[j];
        rp.r += 2.1;
        const progress = rp.r / rp.maxR;
        if (progress >= 1) {
          ripples.splice(j, 1);
          continue;
        }
        const fade = rp.alpha * (1 - progress);
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = isDark
          ? 'rgba(147, 197, 253, ' + fade.toFixed(3) + ')'
          : 'rgba(91, 77, 245, ' + fade.toFixed(3) + ')';
        ctx.lineWidth = 1.6;
        ctx.stroke();

        if (rp.r > 22) {
          ctx.beginPath();
          ctx.arc(rp.x, rp.y, rp.r * 0.65, 0, Math.PI * 2);
          ctx.strokeStyle = isDark
            ? 'rgba(167, 139, 250, ' + (fade * 0.6).toFixed(3) + ')'
            : 'rgba(37, 99, 235, ' + (fade * 0.6).toFixed(3) + ')';
          ctx.lineWidth = 1.1;
          ctx.stroke();
        }
      }

      requestAnimationFrame(renderWaves);
    }

    requestAnimationFrame(renderWaves);
  }

  applyLanguage(currentLang);
  updateScrollState();
})();