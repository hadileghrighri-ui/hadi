/* ==========================================================================
   DEPTHFOLD — CORE INTERACTIVE ENGINE
   ========================================================================== */

// --- Translation Dictionary (English / Arabic) ---
const translations = {
  en: {
    "meta.title": "DepthFold — Interactive dimensional card gallery",
    "nav.brand": "DepthFold",
    "nav.tag": "Neon glass · 3D cards · UI lab",
    "nav.lang": "العربية",
    "nav.ariaHome": "Go to home page",
    "hero.eyebrow": "Interactive shape lab",
    "hero.title": "Dimensional interface cards",
    "hero.sub": "Glass, neon depth, and tactile motion — hover cards for parallax, then open the spotlight deck. Built to scale from prototype to production.",
    "hero.cta1": "Explore the grid",
    "hero.cta2": "Spotlight deck",
    "sec.grid": "Shape system",
    "sec.grid.sub": "Six structural variants: orb glass, chamfer cut, neo surface, cinema wide, crystal facet, layered stack.",
    "card.orb.title": "Orb glass",
    "card.orb.text": "Soft pill body with stacked glass and concentric depth cues.",
    "card.chamfer.title": "Chamfer cut",
    "card.chamfer.text": "Precision corners via clip-path — reads sharp on dark UI.",
    "card.brutal.title": "Neo surface",
    "card.brutal.text": "High-contrast rim, hard shadow, and electric accent rail.",
    "card.cinema.title": "Cinema wide",
    "card.cinema.text": "Landscape canvas for metrics, trailers, or dashboard hero tiles.",
    "card.facet.title": "Crystal facet",
    "card.facet.text": "Angular gradient break with prismatic highlight pass.",
    "card.stack.title": "Layered stack",
    "card.stack.text": "Three floating sheets with parallax on hover.",
    "sec.orbit": "Spotlight deck",
    "sec.orbit.sub": "Four panels in a stable horizontal stage — arrows, dots, keyboard, and swipe.",
    "carousel.1t": "Signal",
    "carousel.1d": "Latency budgets and live traces.",
    "carousel.2t": "Mesh",
    "carousel.2d": "Distributed nodes with health rings.",
    "carousel.3t": "Vault",
    "carousel.3d": "Encrypted payloads at rest.",
    "carousel.4t": "Pulse",
    "carousel.4d": "Realtime fan-out to edge regions.",
    "cta.more": "Open",
    "footer.note": "Built with semantic HTML & CSS 3D transforms."
  },
  ar: {
    "meta.title": "DepthFold — معرض بطاقات تفاعلية ثلاثية الأبعاد",
    "nav.brand": "DepthFold",
    "nav.tag": "زجاج نيون · بطاقات ثلاثية الأبعاد · مختبر واجهة المستخدم",
    "nav.lang": "English",
    "nav.ariaHome": "الذهاب إلى الصفحة الرئيسية",
    "hero.eyebrow": "مختبر الأشكال التفاعلية",
    "hero.title": "بطاقات واجهة ثلاثية الأبعاد",
    "hero.sub": "عمق زجاجي ونيون، وحركة ملموسة — مرر الماوس فوق البطاقات للتأثير المنظوري، ثم تصفح منصة العرض الدوارة.",
    "hero.cta1": "استكشف الشبكة",
    "hero.cta2": "منصة العرض",
    "sec.grid": "نظام الأشكال",
    "sec.grid.sub": "ستة متغيرات هيكلية: زجاج كروي، زوايا مشطوفة، أسطح نيون، كروت سينمائية عريضة، بلورات منشورية، طبقات متراكمة.",
    "card.orb.title": "زجاج كروي",
    "card.orb.text": "جسم دائري ناعم مع طبقات زجاجية متداخلة وعمق كروي مركز.",
    "card.chamfer.title": "قص شطبية",
    "card.chamfer.text": "زوايا دقيقة عبر مسار قص كليشيه — قراءة حادة على واجهات داكنة.",
    "card.brutal.title": "سطح نيون",
    "card.brutal.text": "حافة عالية التباين، ظل حاد، وخط نيون كهربائي نشط.",
    "card.cinema.title": "سينما عريضة",
    "card.cinema.text": "لوحة أفقية لعرض المقاييس والرسوم البيانية أو عناصر لوحة التحكم الرئيسية.",
    "card.facet.title": "بلورة منشورية",
    "card.facet.text": "تداخل تدرج لوني بزوايا حادة مع تمرير إضاءة منشورية لامعة.",
    "card.stack.title": "طبقات متراكمة",
    "card.stack.text": "ثلاث طبقات عائمة مع تأثير ثلاثي الأبعاد عند تمرير الماوس.",
    "sec.orbit": "منصة العرض الدوارة",
    "sec.orbit.sub": "أربعة أفرخ في منصة أفقية مستقرة — أزرار، نقاط، لوحة مفاتيح، وسحب باللمس.",
    "carousel.1t": "إشارة",
    "carousel.1d": "موازنات زمن الاستجابة والتعقب المباشر.",
    "carousel.2t": "شبكة ترابطية",
    "carousel.2d": "عقد موزعة مع حلقات مراقبة صحة النظام.",
    "carousel.3t": "قبو البيانات",
    "carousel.3d": "حزم بيانات مشفرة في حالة السكون.",
    "carousel.4t": "نبض",
    "carousel.4d": "نشر حي بالوقت الفعلي لمناطق الحافة.",
    "cta.more": "افتح",
    "footer.note": "بنيت باستخدام HTML دلالي وتأثيرات التحويل ثلاثية الأبعاد بـ CSS."
  }
};

let currentLanguage = 'en';

// --- Bilingual Engine ---
function setLanguage(lang) {
  currentLanguage = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

  // Translate all text nodes
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang] && translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });

  // Translate ARIA attributes
  document.querySelectorAll('[data-i18n-aria]').forEach(el => {
    const key = el.getAttribute('data-i18n-aria');
    if (translations[lang] && translations[lang][key]) {
      el.setAttribute('aria-label', translations[lang][key]);
    }
  });

  // Update title tag
  document.title = translations[lang]['meta.title'];

  // Toggle button label
  const langToggle = document.querySelector('[data-lang-toggle]');
  if (langToggle) {
    langToggle.textContent = lang === 'en' ? 'العربية' : 'English';
  }
}

// Bind language toggle button
const langBtn = document.querySelector('[data-lang-toggle]');
if (langBtn) {
  langBtn.addEventListener('click', () => {
    const targetLang = currentLanguage === 'en' ? 'ar' : 'en';
    setLanguage(targetLang);
  });
}


// --- Interactive 3D Card Hover Tilt ---
const uxCards = document.querySelectorAll('.ux-parent');

uxCards.forEach(card => {
  const innerCard = card.querySelector('.ux-card');
  if (!innerCard) return;

  card.addEventListener('mousemove', (e) => {
    // Check reduced motion setting
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      innerCard.style.transform = '';
      return;
    }

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Convert mouse coordinates into rotation values (-18 to 18 deg)
    const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 18;
    const rotateX = -((y - rect.height / 2) / (rect.height / 2)) * 18;

    innerCard.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  card.addEventListener('mouseleave', () => {
    innerCard.style.transform = 'rotateX(0deg) rotateY(0deg)';
  });
});


// --- Spotlight Deck (Carousel Implementation) ---
const carouselTrack = document.getElementById('stage-track');
const carouselPanels = document.querySelectorAll('[data-carousel-panel]');
const carouselDots = document.querySelectorAll('[data-carousel-dots] button');
const prevBtn = document.querySelector('[data-carousel-prev]');
const nextBtn = document.querySelector('[data-carousel-next]');
const liveAnnouncer = document.querySelector('[data-carousel-live]');
const carouselWrapper = document.querySelector('[data-carousel]');

let currentIndex = 0;
const totalPanels = carouselPanels.length;

function updateCarousel(index) {
  if (index < 0) index = 0;
  if (index >= totalPanels) index = totalPanels - 1;
  
  currentIndex = index;

  // Viewport stays LTR for stable translation coordinates
  carouselTrack.style.transform = `translateX(-${currentIndex * 100}%)`;

  // Update dots attributes and states
  carouselDots.forEach((dot, idx) => {
    if (idx === currentIndex) {
      dot.classList.add('is-active');
      dot.setAttribute('aria-selected', 'true');
    } else {
      dot.classList.remove('is-active');
      dot.setAttribute('aria-selected', 'false');
    }
  });

  // Update active state of prev/next buttons
  if (prevBtn) prevBtn.disabled = currentIndex === 0;
  if (nextBtn) nextBtn.disabled = currentIndex === totalPanels - 1;

  // Accessibility live update
  if (liveAnnouncer) {
    const langSuffix = currentLanguage === 'ar' ? `لوحة ${currentIndex + 1} من ${totalPanels}` : `Slide ${currentIndex + 1} of ${totalPanels}`;
    liveAnnouncer.textContent = langSuffix;
  }
}

// Bind Prev/Next clicks
if (prevBtn) {
  prevBtn.addEventListener('click', () => {
    updateCarousel(currentIndex - 1);
  });
}

if (nextBtn) {
  nextBtn.addEventListener('click', () => {
    updateCarousel(currentIndex + 1);
  });
}

// Bind Dots clicks
carouselDots.forEach((dot, idx) => {
  dot.addEventListener('click', () => {
    updateCarousel(idx);
  });
});

// Keyboard navigation (Arrow keys when wrapper is focused)
if (carouselWrapper) {
  carouselWrapper.addEventListener('keydown', (e) => {
    // Arrow keys shift slides. In RTL layout, ArrowRight/ArrowLeft meaning flips for read order,
    // but track geometry is LTR. Let's make:
    // english: ArrowRight goes forward (slide+1), ArrowLeft goes backward (slide-1)
    // arabic: ArrowRight goes backward (slide-1), ArrowLeft goes forward (slide+1)
    const isRtl = currentLanguage === 'ar';
    
    if (e.key === 'ArrowRight') {
      if (isRtl) {
        if (currentIndex > 0) updateCarousel(currentIndex - 1);
      } else {
        if (currentIndex < totalPanels - 1) updateCarousel(currentIndex + 1);
      }
      e.preventDefault();
    } else if (e.key === 'ArrowLeft') {
      if (isRtl) {
        if (currentIndex < totalPanels - 1) updateCarousel(currentIndex + 1);
      } else {
        if (currentIndex > 0) updateCarousel(currentIndex - 1);
      }
      e.preventDefault();
    }
  });
}

// Swipe/Drag controls on the viewport
const viewport = document.querySelector('[data-carousel-viewport]');
if (viewport) {
  let touchStartX = 0;
  let touchEndX = 0;

  viewport.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  viewport.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
  }, { passive: true });

  viewport.addEventListener('mousedown', (e) => {
    touchStartX = e.screenX;
  });

  viewport.addEventListener('mouseup', (e) => {
    touchEndX = e.screenX;
    handleSwipe();
  });

  function handleSwipe() {
    const threshold = 50; // min swipe offset in pixels
    const diff = touchEndX - touchStartX;

    // Track is LTR. Swiping left translates right (diff < 0), meaning go to next panel
    if (Math.abs(diff) > threshold) {
      if (diff < 0) {
        if (currentIndex < totalPanels - 1) updateCarousel(currentIndex + 1);
      } else {
        if (currentIndex > 0) updateCarousel(currentIndex - 1);
      }
    }
  }
}

// Initial carousel state sync
updateCarousel(0);


// --- Scroll-triggered Section Reveals ---
const revealSections = document.querySelectorAll('.section--reveal');

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      // Once visible, stop tracking
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.15,
  rootMargin: '0px 0px -50px 0px'
});

revealSections.forEach(sec => {
  revealObserver.observe(sec);
});


// --- Pointer-Linked Hero Visual Parallax ---
const heroSection = document.querySelector('[data-hero-motion]');
if (heroSection) {
  heroSection.addEventListener('mousemove', (e) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      heroSection.style.setProperty('--hx', '0px');
      heroSection.style.setProperty('--hy', '0px');
      return;
    }

    const rect = heroSection.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Normalize coordinates (-25px to 25px max translate offset)
    const hx = ((x - rect.width / 2) / (rect.width / 2)) * 25;
    const hy = ((y - rect.height / 2) / (rect.height / 2)) * 25;

    heroSection.style.setProperty('--hx', `${hx}px`);
    heroSection.style.setProperty('--hy', `${hy}px`);
  });

  heroSection.addEventListener('mouseleave', () => {
    heroSection.style.setProperty('--hx', '0px');
    heroSection.style.setProperty('--hy', '0px');
  });
}
