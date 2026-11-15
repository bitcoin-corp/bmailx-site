// bmailx.com landing: the "What bMail does" coverflow (arrows, keys, drag, trackpad swipe) and the details and button
// under it. Same motion as bjobsx.com's open contracts, b0-x.com and bChatX's "Pick a room".
// The cards are fixed (no API): the things bMail does, worded as on the rest of this page. Each Live / Coming badge
// matches the page's status list; change both together.
(() => {
  const ico = (d) => `<svg class="mc-ico" viewBox="0 0 24 24" fill="none" stroke="#ffd24d" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const OPEN = 'https://web.bwalletx.com/m/bmail';
  const CARDS = [
    { id: 'money', title: 'Money in the letter', live: true, ghost: 'PAID',
      line: 'Every bMail carries its stamp as a real payment to the person you write to. Anyone can also pay name@bmailx.com directly, wallet to wallet, with no bank in between.',
      art: ico('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'), href: OPEN, go: 'Open bMail' },
    { id: 'proof', title: 'Proof', live: true, ghost: 'PROOF',
      line: "Each letter is sealed between the sender's key and yours, so only the two of you can open it. You know who it came from, and if a single word were changed on the way, it wouldn't open.",
      art: ico('<path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6l-8-3Z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>'), href: OPEN, go: 'Open bMail' },
    { id: 'sealed', title: 'Sealed letters', live: true, ghost: 'SEALED',
      line: 'Sealed letters in bMail, inside bWalletX. Only you and the person you write to can open them.',
      art: ico('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/><circle cx="12" cy="14.5" r="2.6" fill="#ffd24d" fill-opacity=".25"/>'), href: OPEN, go: 'Open bMail' },
    { id: 'price', title: 'Set a price to reach you', live: true, ghost: '1¢',
      line: 'Strangers pay your price to land in your inbox, and the stamp is yours to keep. Friends always get in free.',
      art: ico('<path d="M5 3h14v18H5z" stroke-dasharray="1.6 1.4"/><rect x="7.5" y="5.5" width="9" height="13" rx=".5"/><text x="12" y="14.2" text-anchor="middle" font-family="Space Grotesk,system-ui" font-weight="700" font-size="5.2" fill="#ffd24d" stroke="none">1¢</text>'), href: '#spam', go: 'How your price works' },
    { id: 'names', title: 'One name, two addresses', live: true, ghost: '@',
      line: 'Your bWalletX name works at both addresses: same wallet, same key, same badge. Pay either one and it lands in the same place.',
      art: ico('<circle cx="12" cy="12" r="3.4"/><path d="M15.4 12v1.3a2.3 2.3 0 0 0 4.6 0V12a8 8 0 1 0-3.2 6.4"/>'), href: '#addresses', go: 'See both addresses' },
    { id: 'agree', title: 'Agreements', live: false, ghost: 'SIGN',
      line: "Send an agreement, you both sign, and it's sealed with a lasting record of who signed and when. Not live yet: see the status list below.",
      art: ico('<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5"/><path d="M10 17c1-2 2-2 3 0s2 2 3 0"/>'), href: '#status', go: 'See the status list' },
  ];

  const flow = document.querySelector('.flow');
  const info = document.querySelector('.info');
  const section = document.querySelector('.feats');
  if (!flow || !info || !section) return;
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const badge = (c) => c.live ? '<span class="tag live">Live</span>' : '<span class="tag soon">Coming</span>';
  const N = CARDS.length;
  let cur = 0, drag = 0, cw = 300, wide = 1000, shown = -1;
  const st = { down: false, moved: false, x: 0, y: 0 };

  const els = CARDS.map((c, k) => {
    const a = document.createElement('a');
    a.className = 'mc' + (c.live ? '' : ' is-soon');
    a.href = c.href;
    a.draggable = false;
    a.setAttribute('aria-label', `${c.title}. ${c.live ? 'Live' : 'Coming'}.`);
    a.innerHTML = `<div class="mc-art"><span class="mc-ghost">${esc(c.ghost)}</span>${c.art}</div>
      <span class="mc-flags">${badge(c)}</span>
      <div class="mc-body"><span class="chip"><i></i>bMail · ${c.live ? 'Live' : 'Coming'}</span><h3>${esc(c.title)}</h3><p>${esc(c.line)}</p>
      <div class="mc-foot"><b>${c.live ? 'In bWalletX today' : 'Not live yet'}</b><span>bMailX</span></div></div>`;
    a.addEventListener('click', (e) => {
      // A side card brings itself to the middle; only the middle card follows its link. A drag is never a click.
      if (st.moved || k !== cur) { e.preventDefault(); if (!st.moved) go(k); }
    });
    flow.appendChild(a);
    return a;
  });

  function measure() { wide = flow.clientWidth; cw = els[0].offsetWidth || cw; place(); }

  function place() {
    const gap = cw * (wide < cw * 2.4 ? 0.42 : 0.5);
    els.forEach((c, k) => {
      let o = k - cur - drag;
      o = N > 1 ? (((o % N) + N + N / 2) % N) - N / 2 : 0;
      const ab = Math.abs(o), s = Math.sign(o);
      const x = ab < 1 ? o * cw * 0.62 : s * (cw * 0.62 + (ab - 1) * gap);
      const ry = Math.max(-1, Math.min(1, o)) * -42;
      const z = -Math.min(ab, 1) * cw * 0.5 - Math.max(0, ab - 1) * 30;
      c.style.transform = `translate3d(${x.toFixed(1)}px,0,${z.toFixed(1)}px) rotateY(${ry.toFixed(1)}deg)`;
      c.style.zIndex = 100 - Math.round(ab * 10);
      c.style.opacity = Math.max(0.25, 1 - ab * 0.16);
      c.style.filter = ab < 0.5 ? 'none' : `brightness(${Math.max(0.45, 1 - ab * 0.2).toFixed(2)})`;
      c.style.visibility = ab > 3.5 ? 'hidden' : '';
      c.classList.toggle('on', k === cur && !drag);
      c.classList.toggle('nodur', !!drag);
      c.toggleAttribute('aria-hidden', k !== cur);
      c.tabIndex = k === cur ? 0 : -1;
    });
    const near = ((Math.round(cur + drag) % N) + N) % N;
    if (near !== shown) { show(near); shown = near; }
  }

  function show(k) {
    const c = CARDS[k];
    info.querySelector('.info-t').textContent = c.title;
    info.querySelector('.info-l').textContent = c.line;
    info.querySelector('.info-m').innerHTML = `${badge(c)}<span>bMail</span><span>Inside bWalletX</span>`;
    const g = info.querySelector('.info-go');
    g.href = c.href;
    g.textContent = c.go;
    info.querySelector('[data-count]').textContent = `${k + 1} / ${N}`;
  }

  const go = (k) => { cur = ((k % N) + N) % N; drag = 0; place(); };
  flow.querySelector('.prev').onclick = () => go(cur - 1);
  flow.querySelector('.next').onclick = () => go(cur + 1);
  flow.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { go(cur - 1); e.preventDefault(); }
    else if (e.key === 'ArrowRight') { go(cur + 1); e.preventDefault(); }
  });

  flow.addEventListener('pointerdown', (e) => {
    if (e.target.closest('.arrow')) return;
    Object.assign(st, { down: true, moved: false, x: e.clientX, y: e.clientY });
  });
  flow.addEventListener('pointermove', (e) => {
    if (!st.down) return;
    const dx = e.clientX - st.x;
    if (!st.moved && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(e.clientY - st.y)) {
      st.moved = true;
      try { flow.setPointerCapture(e.pointerId); } catch {}
    }
    if (st.moved) { drag = -dx / (cw * 0.6); place(); }
  });
  const up = () => {
    if (!st.down) return;
    st.down = false;
    if (st.moved) { go(Math.round(cur + drag)); setTimeout(() => { st.moved = false; }, 0); }
  };
  flow.addEventListener('pointerup', up);
  flow.addEventListener('pointercancel', up);

  // Trackpad / Magic Mouse: horizontal scroll follows the finger, then snaps.
  let wheelEnd;
  section.addEventListener('wheel', (e) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    e.preventDefault();
    drag += e.deltaX / (cw * 0.6);
    place();
    clearTimeout(wheelEnd);
    wheelEnd = setTimeout(() => go(Math.round(cur + drag)), 120);
  }, { passive: false });
  addEventListener('resize', measure);

  measure();
})();
