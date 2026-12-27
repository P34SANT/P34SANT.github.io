/**
 * P34SANT // ARASAKA INDUSTRIAL CYBERDECK & STM32 TELEMETRY SCRIPT
 * Vanilla JavaScript - Zero dependencies
 */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Live UTC HUD Clock
  function initClock() {
    const clockEl = document.getElementById('utc-clock');
    if (!clockEl) return;

    function update() {
      const now = new Date();
      const utcString = now.toISOString().replace('T', ' ').substring(0, 19) + ' UTC';
      clockEl.textContent = 'SYS.UTC // ' + utcString;
    }

    update();
    setInterval(update, 1000);
  }

  // Header Boot Sequence (Arasaka Industrial Cyberdeck)
  function initBootSequence() {
    const bootTextEl = document.getElementById('boot-terminal-status');
    const bootBanner = document.getElementById('boot-banner');
    if (!bootTextEl) return;

    const fullMessage = 'P34SANT LAB // LINK ESTABLISHED • STM32 (F1/F4/H5) • RP2040 • FREERTOS • ALTIUM PCB';
    const played = sessionStorage.getItem('p34_lab_boot_played');

    if (prefersReducedMotion || played) {
      bootTextEl.textContent = fullMessage;
      return;
    }

    let index = 0;
    bootTextEl.textContent = '';
    let isSkipped = false;

    function finish() {
      if (isSkipped) return;
      isSkipped = true;
      bootTextEl.textContent = fullMessage;
      sessionStorage.setItem('p34_lab_boot_played', 'true');
    }

    const interval = setInterval(() => {
      if (isSkipped) {
        clearInterval(interval);
        return;
      }

      if (index < fullMessage.length) {
        bootTextEl.textContent += fullMessage[index];
        index++;
      } else {
        clearInterval(interval);
        finish();
      }
    }, 20);

    if (bootBanner) {
      bootBanner.addEventListener('click', () => {
        clearInterval(interval);
        finish();
      }, { once: true });
    }

    window.addEventListener('keydown', () => {
      clearInterval(interval);
      finish();
    }, { once: true });
  }

  // Cyberpunk 2077 Breach Protocol Hex Matrix Generator
  function initBreachMatrix() {
    const matrixContainer = document.getElementById('breach-matrix');
    if (!matrixContainer) return;

    const hexPool = ['1C', 'BD', 'E9', '55', '7A', 'FF', '0A', 'F4', 'H5', 'F1', '34', 'A0', 'C8', 'D3', 'E2', '9B', '33', '88'];
    const totalCells = 18;
    matrixContainer.innerHTML = '';

    for (let i = 0; i < totalCells; i++) {
      const cell = document.createElement('div');
      cell.className = 'hex-cell mono';
      cell.textContent = hexPool[Math.floor(Math.random() * hexPool.length)];
      matrixContainer.appendChild(cell);
    }

    if (prefersReducedMotion) return;

    // Periodically cycle active breach buffer cells
    setInterval(() => {
      const cells = matrixContainer.querySelectorAll('.hex-cell');
      if (!cells.length) return;
      const randomIdx = Math.floor(Math.random() * cells.length);
      cells.forEach(c => c.classList.remove('active-hex'));
      cells[randomIdx].classList.add('active-hex');
      cells[randomIdx].textContent = hexPool[Math.floor(Math.random() * hexPool.length)];
    }, 800);
  }

  // STM32 SysTick Oscilloscope Waveform Animation
  function initOscilloscope() {
    const canvas = document.getElementById('wave-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let offset = 0;
    const width = canvas.width;
    const height = canvas.height;

    function draw() {
      ctx.clearRect(0, 0, width, height);
      ctx.strokeStyle = '#ff6a00';
      ctx.lineWidth = 1.5;
      ctx.shadowColor = 'rgba(255, 106, 0, 0.6)';
      ctx.shadowBlur = 4;

      ctx.beginPath();
      for (let x = 0; x < width; x++) {
        const period = 20;
        const normalized = (x + offset) % period;
        const y = normalized < period / 2 ? 4 : height - 4;
        if (x === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.stroke();

      offset = (offset + 1) % 20;
      if (!prefersReducedMotion) {
        requestAnimationFrame(draw);
      }
    }

    if (prefersReducedMotion) {
      ctx.strokeStyle = '#ff6a00';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(0, 4);
      ctx.lineTo(width, 4);
      ctx.stroke();
    } else {
      draw();
    }
  }

  // Scroll Reveal with IntersectionObserver
  function initScrollReveal() {
    const elements = document.querySelectorAll('.reveal-on-scroll');
    if (!elements.length) return;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      elements.forEach(el => el.classList.add('is-revealed'));
      return;
    }

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          obs.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      threshold: 0.08,
      rootMargin: '0px 0px -30px 0px'
    });

    elements.forEach(el => observer.observe(el));
  }

  // Glitch data attribute for project titles
  function initGlitchAttr() {
    const titles = document.querySelectorAll('.project-name');
    titles.forEach(t => {
      t.setAttribute('data-name', t.textContent.trim());
    });
  }

  // Certificate Preview Lightbox Modal
  function initCertModal() {
    const modal = document.getElementById('cert-modal');
    const modalImg = document.getElementById('cert-modal-img');
    const modalTitle = document.getElementById('cert-modal-title');
    const closeBtn = document.getElementById('cert-modal-close');
    const thumbs = document.querySelectorAll('.cert-thumb-wrap');
    if (!modal || !modalImg || !thumbs.length) return;

    function openModal(src, title) {
      modalImg.src = src;
      if (modalTitle) modalTitle.textContent = title || 'CERTIFICATE PREVIEW';
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
    }

    function closeModal() {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      modalImg.src = '';
    }

    thumbs.forEach(el => {
      const trigger = () => openModal(el.dataset.certSrc, el.dataset.certTitle);
      el.addEventListener('click', trigger);
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          trigger();
        }
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initClock();
    initBootSequence();
    initBreachMatrix();
    initOscilloscope();
    initScrollReveal();
    initGlitchAttr();
    initCertModal();
  });
})();
