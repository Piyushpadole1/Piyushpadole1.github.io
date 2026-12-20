// Initialize AOS (Animate on Scroll)
AOS.init({
  duration: 800,
  easing: 'ease-out',
  once: true,
  offset: 100
});

// ==================== MOBILE MENU TOGGLE ====================
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navTools = document.querySelector('.nav-tools');

if (mobileMenuBtn) {
  mobileMenuBtn.addEventListener('click', () => {
    navTools.classList.toggle('active');
    // Change icon
    const icon = mobileMenuBtn.querySelector('i');
    if (navTools.classList.contains('active')) {
      icon.classList.remove('fa-bars');
      icon.classList.add('fa-times');
    } else {
      icon.classList.remove('fa-times');
      icon.classList.add('fa-bars');
    }
  });
}

// Close mobile menu when clicking on a nav link
const navLinks = document.querySelectorAll('.nav-tools a');
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navTools.classList.remove('active');
    if (mobileMenuBtn) {
      const icon = mobileMenuBtn.querySelector('i');
      icon.classList.remove('fa-times');
      icon.classList.add('fa-bars');
    }
  });
});

// ==================== SCROLL TOP BUTTON ====================
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 500) {
    scrollTopBtn.style.display = 'flex';
    scrollTopBtn.style.alignItems = 'center';
    scrollTopBtn.style.justifyContent = 'center';
  } else {
    scrollTopBtn.style.display = 'none';
  }
});

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

// ==================== SMOOTH SCROLLING FOR ALL ANCHOR LINKS ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const targetId = this.getAttribute('href');
    
    // Skip empty or just "#"
    if (targetId === "#" || targetId === "" || targetId === "#0") return;
    
    const targetElement = document.querySelector(targetId);
    
    if (targetElement) {
      e.preventDefault();
      const offsetTop = targetElement.offsetTop - 80; // Adjust for fixed header
      
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  });
});

// ==================== TYPEWRITER EFFECT (RESPONSIVE FIX) ====================
const typewriterElement = document.getElementById('typewriterElement');
const originalText = "B.Tech CSE | 3rd Year | GCOEN";

function adjustTypewriter() {
  if (!typewriterElement) return;
  
  if (window.innerWidth <= 860) {
    // On mobile, remove typewriter animation and show full text
    typewriterElement.style.animation = 'none';
    typewriterElement.style.width = 'auto';
    typewriterElement.style.borderRight = 'none';
    typewriterElement.style.whiteSpace = 'normal';
    typewriterElement.textContent = originalText;
  } else {
    // On desktop, reapply typewriter effect
    typewriterElement.style.animation = '';
    typewriterElement.style.width = '0';
    typewriterElement.style.borderRight = '3px solid #F3F9D2';
    typewriterElement.style.whiteSpace = 'nowrap';
    typewriterElement.textContent = originalText;
    
    // Force reflow then re-apply animation
    setTimeout(() => {
      typewriterElement.style.animation = 'typing 3.5s steps(28, end) forwards, blink 0.85s infinite';
    }, 10);
  }
}

// Run on load and resize
window.addEventListener('load', adjustTypewriter);
window.addEventListener('resize', adjustTypewriter);

// ==================== INTERSECTION OBSERVER FOR EXTRA REVEAL EFFECTS ====================
const revealElements = document.querySelectorAll('.project-card, .timeline-item, .skill');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -20px 0px' });

revealElements.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  revealObserver.observe(el);
});

// ==================== DYNAMIC YEAR IN FOOTER (OPTIONAL) ====================
const footerSpan = document.querySelector('footer span');
if (footerSpan && footerSpan.textContent.includes('Piyush Padole')) {
  const currentYear = new Date().getFullYear();
  const footerText = document.querySelector('footer');
  if (footerText) {
    footerText.innerHTML = `Made with ❤️ by <span>Piyush Padole</span> © ${currentYear}`;
  }
}

// ==================== PREVENT DEFAULT FOR DEMO LINKS (can be removed when adding real links) ====================
const demoLinks = document.querySelectorAll('.github-link, .btn-cert, .btn-primary');
demoLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    if (link.getAttribute('href') === '#') {
      e.preventDefault();
      console.log('Demo link - replace with actual URL');
    }
  });
});

console.log('Portfolio website loaded successfully! 🚀');

// ==================== WINTER SNOWFALL EFFECT (ANTIGRAVITY-INSPIRED) ====================
(function initWinterSnowfall() {
  const canvas = document.getElementById('snowCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return;

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let prefersReducedMotion = reducedMotionQuery.matches;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let flakes = [];
  let rafId = null;
  let lastTimestamp = 0;
  let elapsed = 0;
  let lastScrollY = window.scrollY || 0;
  let scrollVelocity = 0;

  // Pre-rendered offscreen snowflake sprites for silky-smooth GPU-friendly drawing
  function createSoftSprite(size, innerAlpha, midAlpha, rgb) {
    const off = document.createElement('canvas');
    off.width = size;
    off.height = size;
    const octx = off.getContext('2d');
    const c = size / 2;
    const grad = octx.createRadialGradient(c, c, 0, c, c, c);
    grad.addColorStop(0, `rgba(${rgb}, ${innerAlpha})`);
    grad.addColorStop(0.32, `rgba(${rgb}, ${midAlpha})`);
    grad.addColorStop(0.68, `rgba(${rgb}, ${midAlpha * 0.22})`);
    grad.addColorStop(1, `rgba(${rgb}, 0)`);
    octx.fillStyle = grad;
    octx.fillRect(0, 0, size, size);
    return off;
  }

  function createCrystalSprite(size) {
    const off = document.createElement('canvas');
    off.width = size;
    off.height = size;
    const octx = off.getContext('2d');
    const c = size / 2;

    // Soft halo core
    const grad = octx.createRadialGradient(c, c, 0, c, c, c * 0.9);
    grad.addColorStop(0, 'rgba(248, 252, 255, 0.92)');
    grad.addColorStop(0.28, 'rgba(220, 236, 255, 0.42)');
    grad.addColorStop(1, 'rgba(200, 224, 255, 0)');
    octx.fillStyle = grad;
    octx.fillRect(0, 0, size, size);

    // Delicate 6-arm crystalline hint
    octx.save();
    octx.translate(c, c);
    octx.strokeStyle = 'rgba(240, 248, 255, 0.72)';
    octx.lineWidth = 1;
    octx.lineCap = 'round';
    const arm = size * 0.34;
    for (let i = 0; i < 6; i++) {
      octx.rotate(Math.PI / 3);
      octx.beginPath();
      octx.moveTo(0, 0);
      octx.lineTo(0, -arm);
      octx.stroke();

      // Tiny side barbs for realism
      octx.beginPath();
      octx.moveTo(0, -arm * 0.62);
      octx.lineTo(-arm * 0.22, -arm * 0.8);
      octx.moveTo(0, -arm * 0.62);
      octx.lineTo(arm * 0.22, -arm * 0.8);
      octx.stroke();
    }
    octx.restore();
    return off;
  }

  const sprites = {
    far: createSoftSprite(16, 0.9, 0.42, '214, 230, 255'),
    mid: createSoftSprite(28, 0.96, 0.52, '242, 247, 255'),
    near: createSoftSprite(48, 0.72, 0.32, '232, 243, 255'),
    crystal: createCrystalSprite(36)
  };

  function randomRange(min, max) {
    return min + Math.random() * (max - min);
  }

  function getTargetFlakeCount() {
    const area = width * height;
    const base = Math.round(area / 14500);
    if (width <= 600) return Math.max(36, Math.min(62, base));
    if (width <= 1024) return Math.max(64, Math.min(98, base));
    return Math.max(88, Math.min(138, base));
  }

  function createFlake(scatterY) {
    const roll = Math.random();
    let layer;
    if (roll < 0.52) {
      layer = 'far';
    } else if (roll < 0.86) {
      layer = 'mid';
    } else {
      layer = 'near';
    }

    const useCrystal = layer === 'mid' && Math.random() < 0.22;

    const spec = {
      far: { size: [2.2, 4.2], speed: [13, 26], alpha: [0.22, 0.48], sway: [6, 16], wind: 0.42, parallax: 0.08 },
      mid: { size: [4.6, 8.6], speed: [28, 52], alpha: [0.38, 0.72], sway: [14, 28], wind: 0.85, parallax: 0.18 },
      near: { size: [10.5, 19.5], speed: [48, 86], alpha: [0.16, 0.34], sway: [22, 42], wind: 1.25, parallax: 0.32 }
    }[layer];

    const size = randomRange(spec.size[0], spec.size[1]);
    return {
      x: Math.random() * width,
      y: scatterY ? Math.random() * height : -size - Math.random() * 40,
      size: useCrystal ? size * 1.35 : size,
      speedY: randomRange(spec.speed[0], spec.speed[1]),
      baseAlpha: randomRange(spec.alpha[0], spec.alpha[1]),
      swayAmp: randomRange(spec.sway[0], spec.sway[1]),
      swayFreq: randomRange(0.28, 0.72),
      swayPhase: Math.random() * Math.PI * 2,
      driftX: randomRange(-6, 8),
      windFactor: spec.wind,
      parallaxFactor: spec.parallax,
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: useCrystal ? randomRange(-0.45, 0.45) : 0,
      twinklePhase: Math.random() * Math.PI * 2,
      twinkleSpeed: randomRange(0.6, 1.4),
      sprite: useCrystal ? sprites.crystal : sprites[layer],
      useCrystal
    };
  }

  function resizeCanvas() {
    const prevWidth = width || window.innerWidth;
    const prevHeight = height || window.innerHeight;

    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const targetCount = getTargetFlakeCount();
    if (flakes.length === 0) {
      flakes = Array.from({ length: targetCount }, () => createFlake(true));
    } else {
      const scaleX = width / prevWidth;
      const scaleY = height / prevHeight;
      for (let i = 0; i < flakes.length; i++) {
        flakes[i].x *= scaleX;
        flakes[i].y *= scaleY;
      }
      if (flakes.length < targetCount) {
        const addCount = targetCount - flakes.length;
        for (let i = 0; i < addCount; i++) flakes.push(createFlake(true));
      } else if (flakes.length > targetCount) {
        flakes.length = targetCount;
      }
    }
  }

  function renderFrame(dt) {
    ctx.clearRect(0, 0, width, height);

    // Smooth shared breeze so snowfall feels cohesive and organic
    const ambientWind = Math.sin(elapsed * 0.14) * 14 + Math.sin(elapsed * 0.053) * 8;
    const groundFadeZone = Math.min(72, height * 0.1);

    // Gentle scroll parallax nudge that smoothly damps back to 0
    const scrollOffset = Math.max(-90, Math.min(90, scrollVelocity));
    scrollVelocity *= Math.pow(0.08, dt);

    for (let i = 0; i < flakes.length; i++) {
      const f = flakes[i];

      if (dt > 0) {
        const swayX = Math.sin(elapsed * f.swayFreq + f.swayPhase) * f.swayAmp * 0.35;
        f.x += (ambientWind * f.windFactor + f.driftX + swayX) * dt;
        f.y += f.speedY * dt - scrollOffset * f.parallaxFactor * dt;

        if (f.useCrystal) {
          f.rotation += f.rotSpeed * dt;
        }

        // Wrap horizontally seamlessly across edges
        const pad = f.size + 12;
        if (f.x < -pad) f.x = width + pad;
        if (f.x > width + pad) f.x = -pad;

        // Respawn gently above the viewport once settled into the bottom snow layer
        if (f.y > height + f.size * 0.5) {
          flakes[i] = createFlake(false);
          continue;
        } else if (f.y < -f.size - 48) {
          f.y = height - groundFadeZone * 0.6;
        }
      }

      // Fade flakes naturally into the accumulated snow along the bottom horizon
      let edgeFade = 1;
      if (f.y > height - groundFadeZone) {
        edgeFade = Math.max(0, (height - f.y) / groundFadeZone);
      }

      // Very gentle depth shimmer without feeling distracting
      const shimmer = 0.88 + 0.12 * Math.sin(elapsed * f.twinkleSpeed + f.twinklePhase);
      const alpha = f.baseAlpha * shimmer * edgeFade;
      if (alpha <= 0.01) continue;

      ctx.globalAlpha = alpha;
      const half = f.size / 2;
      if (f.useCrystal) {
        ctx.save();
        ctx.translate(f.x, f.y);
        ctx.rotate(f.rotation);
        ctx.drawImage(f.sprite, -half, -half, f.size, f.size);
        ctx.restore();
      } else {
        ctx.drawImage(f.sprite, f.x - half, f.y - half, f.size, f.size);
      }
    }

    ctx.globalAlpha = 1;
  }

  function animate(timestamp) {
    if (prefersReducedMotion || document.hidden) {
      rafId = null;
      return;
    }

    if (!lastTimestamp) lastTimestamp = timestamp;
    const dt = Math.min((timestamp - lastTimestamp) / 1000, 0.05);
    lastTimestamp = timestamp;
    elapsed += dt;

    renderFrame(dt);
    rafId = requestAnimationFrame(animate);
  }

  function startAnimation() {
    if (prefersReducedMotion) {
      renderFrame(0);
      return;
    }
    if (!rafId && !document.hidden) {
      lastTimestamp = 0;
      rafId = requestAnimationFrame(animate);
    }
  }

  function stopAnimation() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  window.addEventListener('scroll', () => {
    const currentY = window.scrollY || 0;
    const nextVelocity = scrollVelocity + (currentY - lastScrollY) * 0.9;
    scrollVelocity = Math.max(-110, Math.min(110, nextVelocity));
    lastScrollY = currentY;
  }, { passive: true });

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      resizeCanvas();
      if (prefersReducedMotion) renderFrame(0);
    }, 120);
  }, { passive: true });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopAnimation();
    } else {
      startAnimation();
    }
  });

  if (typeof reducedMotionQuery.addEventListener === 'function') {
    reducedMotionQuery.addEventListener('change', (e) => {
      prefersReducedMotion = e.matches;
      if (prefersReducedMotion) {
        stopAnimation();
        renderFrame(0);
      } else {
        startAnimation();
      }
    });
  }

  resizeCanvas();
  startAnimation();
})();