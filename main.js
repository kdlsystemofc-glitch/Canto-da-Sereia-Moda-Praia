/* ==========================================================================
   CANTO DA SEREIA MODA PRAIA — KDL V2 PRODUCTION SCRIPT
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ------------------------------------------------------------------------
  // 1. REAL-TIME MOUSE COORDINATES TRACKER (HUD METADATA)
  // ------------------------------------------------------------------------
  const hudCoordsList = document.querySelectorAll('#hud-mouse-coords, .footer-hud-coords');
  
  if (hudCoordsList.length > 0 && !isReducedMotion) {
    window.addEventListener('mousemove', (e) => {
      const x = String(e.clientX).padStart(4, '0');
      const y = String(e.clientY).padStart(4, '0');
      hudCoordsList.forEach(el => {
        el.textContent = `${x} X ${y} Y`;
      });
    });
  }

  // ------------------------------------------------------------------------
  // 2. LIVE TIME & STORE STATUS SIMULATOR (SBC GMT-3)
  // ------------------------------------------------------------------------
  const hudTimeList = document.querySelectorAll('#hud-time');
  
  function updateSbcTime() {
    if (hudTimeList.length === 0) return;
    const now = new Date();
    const options = {
      timeZone: 'America/Sao_Paulo',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    };
    const timeStr = new Intl.DateTimeFormat('pt-BR', options).format(now);
    hudTimeList.forEach(el => {
      el.textContent = `GMT-3 SBC ${timeStr} 26°C`;
    });
  }
  
  updateSbcTime();
  setInterval(updateSbcTime, 1000);

  // ------------------------------------------------------------------------
  // 3. MAGNETIC MOUSE PHYSICS FOR 3D FLOATING ELEMENTS
  // ------------------------------------------------------------------------
  const floatingHeart = document.getElementById('floating-heart');
  const floatingCursor = document.getElementById('floating-cursor');
  const bubbleWrapper = document.getElementById('bubble-wrapper');

  if (!isReducedMotion && window.innerWidth > 768) {
    window.addEventListener('mousemove', (e) => {
      const mouseX = e.clientX;
      const mouseY = e.clientY;
      const winWidth = window.innerWidth;
      const winHeight = window.innerHeight;

      const offsetX = (mouseX / winWidth - 0.5) * 2;
      const offsetY = (mouseY / winHeight - 0.5) * 2;

      if (bubbleWrapper) {
        bubbleWrapper.style.transform = `translateX(-50%) translate3d(${offsetX * 18}px, ${offsetY * 12}px, 0) rotate(${offsetX * 1.5}deg)`;
      }

      if (floatingHeart) {
        floatingHeart.style.transform = `translate3d(${offsetX * -25}px, ${offsetY * -15}px, 0) scale(1.04)`;
      }

      if (floatingCursor) {
        floatingCursor.style.transform = `translate3d(${offsetX * 20}px, ${offsetY * 15}px, 0)`;
      }
    });
  }

  // ------------------------------------------------------------------------
  // 4. INTERSECTION OBSERVER SCROLL REVEALS
  // ------------------------------------------------------------------------
  const revealElements = document.querySelectorAll(
    '.ref-project-card, .statement-editorial-title, .balloon-title, .tunnel-review-row, .interactive-builder-box'
  );

  revealElements.forEach(el => el.classList.add('reveal-on-scroll'));

  if (!isReducedMotion && 'IntersectionObserver' in window) {
    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -60px 0px',
      threshold: 0.15
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    revealElements.forEach(el => el.classList.add('is-revealed'));
  }

  // ------------------------------------------------------------------------
  // 5. CUTOUT PORTRAIT PARALLAX DISPLACEMENT
  // ------------------------------------------------------------------------
  const cutoutPortraitFrame = document.querySelector('.cutout-portrait-frame');

  if (cutoutPortraitFrame && !isReducedMotion && window.innerWidth > 992) {
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      if (scrollY < 1800) {
        cutoutPortraitFrame.style.transform = `translateY(${scrollY * 0.04}px)`;
      }
    }, { passive: true });
  }

  // ------------------------------------------------------------------------
  // 6. INTERACTIVE MONTE SEU CONJUNTO SWATCH SELECTOR
  // ------------------------------------------------------------------------
  const swatchButtons = document.querySelectorAll('.swatch-btn');
  const imgTopPreview = document.getElementById('img-top-preview');
  const imgBottomPreview = document.getElementById('img-bottom-preview');
  const labelTop = document.getElementById('label-top');
  const labelBottom = document.getElementById('label-bottom');

  swatchButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const type = btn.getAttribute('data-type');
      const imgSrc = btn.getAttribute('data-img');
      const name = btn.getAttribute('data-name');

      const siblingBtns = btn.parentElement.querySelectorAll('.swatch-btn');
      siblingBtns.forEach(s => s.classList.remove('active'));
      btn.classList.add('active');

      if (type === 'top') {
        if (imgTopPreview) {
          imgTopPreview.style.opacity = '0';
          imgTopPreview.style.transform = 'scale(0.96)';
          setTimeout(() => {
            imgTopPreview.src = imgSrc;
            imgTopPreview.style.opacity = '1';
            imgTopPreview.style.transform = 'scale(1)';
          }, 150);
        }
        if (labelTop) labelTop.textContent = name;
      } else if (type === 'bottom') {
        if (imgBottomPreview) {
          imgBottomPreview.style.opacity = '0';
          imgBottomPreview.style.transform = 'scale(0.96)';
          setTimeout(() => {
            imgBottomPreview.src = imgSrc;
            imgBottomPreview.style.opacity = '1';
            imgBottomPreview.style.transform = 'scale(1)';
          }, 150);
        }
        if (labelBottom) labelBottom.textContent = name;
      }
    });
  });

  // ------------------------------------------------------------------------
  // 7. HEADER SCROLL SHADOW
  // ------------------------------------------------------------------------
  const siteHeader = document.getElementById('header');
  if (siteHeader) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 40) {
        siteHeader.style.boxShadow = '0 10px 30px rgba(15, 41, 66, 0.08)';
      } else {
        siteHeader.style.boxShadow = 'none';
      }
    }, { passive: true });
  }
});
