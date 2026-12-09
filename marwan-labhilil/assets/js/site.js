{
  // Bande démo : YouTube ne se charge qu'au clic (pas de cookie avant).
  // Si la page est affichée dans un cadre (aperçu), le lien ouvre simplement YouTube.
  const player = document.querySelector('[data-yt]');
  if (player && window.self === window.top) {
    player.addEventListener('click', (e) => {
      e.preventDefault();
      const frame = document.createElement('iframe');
      frame.src = 'https://www.youtube-nocookie.com/embed/' + player.dataset.yt + '?autoplay=1&rel=0';
      frame.title = 'Bande démo de Marwan Labhilil';
      frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      frame.allowFullscreen = true;
      const box = document.createElement('div');
      box.className = 'player';
      box.append(frame);
      player.replaceWith(box);
    });
  }

  // Photos : agrandissement dans une fenêtre.
  const lb = document.getElementById('lb');
  if (lb && typeof lb.showModal === 'function') {
    const img = lb.querySelector('img');
    for (const link of document.querySelectorAll('[data-lb]')) {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        img.src = link.getAttribute('href');
        img.alt = link.dataset.lb;
        lb.showModal();
      });
    }
    lb.querySelector('.lb-close').addEventListener('click', () => lb.close());
    lb.addEventListener('click', (e) => { if (e.target === lb) lb.close(); });
  }

  // Aperçu sur claude.ai : le CV passe par l'enregistrement de fichiers de l'aperçu.
  // Sur le vrai site, window.claude n'existe pas et le lien télécharge normalement.
  if (window.claude && typeof window.claude.use === 'function') {
    window.claude.use('downloads').then((dl) => {
      if (!dl) return;
      for (const a of document.querySelectorAll('a[download]')) {
        a.addEventListener('click', (e) => {
          e.preventDefault();
          const href = a.getAttribute('href');
          fetch(href).then((r) => r.blob())
            .then((blob) => dl.save({ filename: href.split('/').pop(), data: blob }))
            .catch(() => {});
        });
      }
    }).catch(() => {});
  }

  // Voix off : forme d'onde dessinée.
  const wave = document.querySelector('.wave');
  if (wave) {
    const n = 64, step = 400 / n;
    let bars = '';
    for (let i = 0; i < n; i++) {
      const a = Math.abs(Math.sin(i * 0.37) * 0.62 + Math.sin(i * 0.11 + 1) * 0.38);
      const h = Math.max(6, a * 112);
      bars += '<rect x="' + (i * step + 1).toFixed(1) + '" y="' + ((120 - h) / 2).toFixed(1) +
        '" width="' + (step - 2.6).toFixed(1) + '" height="' + h.toFixed(1) + '" rx="1.5"/>';
    }
    wave.innerHTML = bars;
  }
}
