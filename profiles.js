/* ════════════════════════════════════════════════
   NETFLIX-STYLE PROFILE GATE CONTROLLER
   ════════════════════════════════════════════════ */
(function () {
  const gate          = document.querySelector('#profile-gate');
  const profileCards  = document.querySelectorAll('.profile-card');
  const changeProfile = document.querySelector('.change-profile');

  if (!gate) return;

  /* ── Select a profile ── */
  function selectProfile(profileName) {
    document.body.dataset.profile = profileName;

    // Netflix-style zoom-out exit
    gate.classList.add('is-exiting');

    // Unlock the main content
    setTimeout(() => {
      document.body.classList.remove('profile-gated');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 350);

    // Add subtle screen flash
    const flash = document.createElement('div');
    flash.style.cssText = `
      position:fixed;inset:0;z-index:9999;
      background:#fff;opacity:0;
      pointer-events:none;
      transition:opacity 0.12s ease;
    `;
    document.body.appendChild(flash);
    requestAnimationFrame(() => {
      flash.style.opacity = '0.06';
      setTimeout(() => {
        flash.style.opacity = '0';
        setTimeout(() => flash.remove(), 200);
      }, 120);
    });
  }

  /* ── Attach events to cards ── */
  profileCards.forEach((card) => {
    card.addEventListener('click', () => {
      selectProfile(card.dataset.profile);
    });

    // Keyboard support
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectProfile(card.dataset.profile);
      }
    });
  });

  /* ── Return to gate ── */
  if (changeProfile) {
    changeProfile.addEventListener('click', () => {
      document.body.classList.add('profile-gated');
      document.body.removeAttribute('data-profile');
      gate.classList.remove('is-exiting');
      window.scrollTo({ top: 0 });
    });
  }

  /* ── 3D tilt effect on cards ── */
  profileCards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect   = card.getBoundingClientRect();
      const cx     = rect.left + rect.width  / 2;
      const cy     = rect.top  + rect.height / 2;
      const dx     = (e.clientX - cx) / (rect.width  / 2);
      const dy     = (e.clientY - cy) / (rect.height / 2);
      const tiltX  = dy * -8;
      const tiltY  = dx *  8;

      card.style.transform =
        `translateY(-16px) scale(1.04) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
})();
