// Efek loading, transisi halaman, typewriter, audio autoplay, parallax, pixel cursor, dan suara klik 8-bit.
document.addEventListener('DOMContentLoaded', () => {
  const loader = document.getElementById('pixel-loader');
  const page = document.querySelector('.fade-page');

  setTimeout(() => {
    if (loader) loader.classList.add('hide');
    if (page) page.classList.add('is-visible');
  }, 650);

  initPageTransitions();
  initHeartSpawner();
  initTypewriter();
  initGalleryReveal();
  initButtonBounce();
  initAutoplayAudio();
  initParallax();
  initPixelCursor();
  initButtonClickSfx();
});

function initPageTransitions() {
  const links = document.querySelectorAll('.page-link');
  const page = document.querySelector('.fade-page');

  links.forEach((link) => {
    link.addEventListener('click', (event) => {
      const href = link.getAttribute('href');
      if (!href || href.startsWith('#')) return;

      event.preventDefault();
      if (page) page.classList.remove('is-visible');

      setTimeout(() => {
        window.location.href = href;
      }, 280);
    });
  });
}

function initHeartSpawner() {
  const container = document.getElementById('hearts-container');
  if (!container) return;

  setInterval(() => {
    const heart = document.createElement('span');
    heart.className = 'pixel-heart';

    const startLeft = Math.random() * 100;
    const duration = 6000 + Math.random() * 6000;
    const size = 8 + Math.random() * 10;

    heart.style.left = `${startLeft}%`;
    heart.style.bottom = '-24px';
    heart.style.animationDuration = `${duration}ms`;
    heart.style.width = `${size}px`;
    heart.style.height = `${size}px`;

    container.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, duration + 120);
  }, 550);
}

function initTypewriter() {
  const target = document.getElementById('typewriter-text');
  if (!target) return;

  const text = target.dataset.text || '';
  let i = 0;
  const speed = 34;

  const typing = setInterval(() => {
    target.textContent += text.charAt(i);
    i += 1;

    if (i >= text.length) {
      clearInterval(typing);
      target.style.borderRight = 'none';
    }
  }, speed);
}

function initGalleryReveal() {
  const photos = document.querySelectorAll('.reveal-photo');
  if (!photos.length) return;

  photos.forEach((photo, idx) => {
    setTimeout(() => {
      photo.classList.add('show');
    }, 500 + idx * 700);
  });
}

function initButtonBounce() {
  const buttons = document.querySelectorAll('.pixel-btn');
  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      button.classList.remove('bounce');
      void button.offsetWidth;
      button.classList.add('bounce');
    });
  });
}

function initAutoplayAudio() {
  const audio = document.getElementById('bg-music');
  if (!audio) return;

  const tryPlay = () => {
    audio.play().catch(() => {
      const startOnClick = () => {
        audio.play().finally(() => {
          window.removeEventListener('click', startOnClick);
        });
      };
      window.addEventListener('click', startOnClick, { once: true });
    });
  };

  tryPlay();
}

function initParallax() {
  const scene = document.getElementById('parallax-scene');
  if (!scene) return;

  const layers = scene.querySelectorAll('.parallax-layer');
  if (!layers.length) return;

  window.addEventListener('pointermove', (event) => {
    const x = (event.clientX / window.innerWidth - 0.5) * 2;
    const y = (event.clientY / window.innerHeight - 0.5) * 2;

    layers.forEach((layer, idx) => {
      const depth = (idx + 1) * 8;
      layer.style.transform = `translate(${x * depth}px, ${y * depth}px)`;
    });
  });
}

function initPixelCursor() {
  const cursor = document.getElementById('pixel-cursor');
  const isDesktopPointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (!cursor || !isDesktopPointer) return;

  document.body.classList.add('cursor-active');

  window.addEventListener('pointermove', (event) => {
    cursor.style.left = `${event.clientX}px`;
    cursor.style.top = `${event.clientY}px`;
  });

  window.addEventListener('pointerdown', () => {
    document.body.classList.add('cursor-click');
  });

  window.addEventListener('pointerup', () => {
    document.body.classList.remove('cursor-click');
  });
}

function initButtonClickSfx() {
  const buttons = document.querySelectorAll('.pixel-btn');
  if (!buttons.length) return;

  let audioContext;

  const playBeep = () => {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    if (!audioContext) audioContext = new AudioCtx();
    if (audioContext.state === 'suspended') audioContext.resume();

    const now = audioContext.currentTime;
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();

    osc.type = 'square';
    osc.frequency.setValueAtTime(760, now);
    osc.frequency.exponentialRampToValueAtTime(420, now + 0.07);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.08, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);

    osc.connect(gain);
    gain.connect(audioContext.destination);

    osc.start(now);
    osc.stop(now + 0.1);
  };

  buttons.forEach((button) => {
    button.addEventListener('click', playBeep);
  });
}
