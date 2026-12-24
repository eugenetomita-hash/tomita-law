/* The opening: a short film (tools/takeoff.js) of the plane leaving Tokyo. Its last picture is the big picture of the page, in the same place and the same size,
   so the film turns into the page. It plays when the home page is opened, never on other pages, never for people who asked for less movement, and any key, click or scroll ends it.
   Whether it plays is decided at the very top of index.html, before anything is shown. Add ?intro=0 to the address to open the page without it. */
(function () {
  const root = document.documentElement, clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), ease = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); }, mix = (a, b, t) => a + (b - a) * t;
  /* the same numbers as in tools/takeoff.js. w, h: shape of the film. k: its dots per unit of the big picture, x, y: its corner there. end: where the plane is on its route when the page takes over. mid: the height of the plane in the film */
  const FILM = { wide: { w: 2560, h: 1490, k: 2560 / 421, x: 0, y: -50, end: -86 }, tall: { w: 1344, h: 1420, k: 4.2, x: 0, y: -110, end: -118.4 } }, CUT = 4.8, PATIENCE = 3500;
  if (!root.classList.contains('intro')) { TL.intro = null; return; }

  TL.intro = {
    /* p: the big picture with its plane. go: starts the page as usual */
    take(p, go) {
      const view = p.box, W = innerWidth, F0 = view.getBoundingClientRect(), unit = F0.width / 421, tall = W / unit < 322, F = tall ? FILM.tall : FILM.wide, t1 = p.at(F.end); p.t = p.goal = t1; p.paint(); p.follow(true);
      const big = Math.max(W, innerHeight * F.w / F.h) * (devicePixelRatio || 1) > 1750, name = tall ? 'open-tall' : big ? 'open-wide' : 'open-mid';
      const el = document.createElement('div'); el.className = 'film'; el.innerHTML = `<div class="reel" aria-hidden="true"><img src="img/${tall ? 'open-tall' : 'open-wide'}.webp" alt=""><video src="img/${name}.mp4" muted playsinline preload="auto" disablepictureinpicture tabindex="-1"></video></div><button type="button" class="skip">${TL.L('スキップ', 'Skip')}</button>`; document.body.prepend(el);
      const reel = el.firstChild, film = el.querySelector('video'); film.muted = true; let done = false, on = false, raf = 0; const born = performance.now();
      /* at first the film fills the window; while the camera backs away it moves to its place in the page */
      const place = t => {
        const r = view.getBoundingClientRect(), u = r.width / 421, w = innerWidth, h = innerHeight, z0 = Math.max(w / F.w, h / F.h), z1 = u / F.k, q = ease(3.2, 4.7, t), a = [(w - F.w * z0) / 2, (h - F.h * z0) * .6, z0], b = [r.left + F.x * u, r.top + F.y * u, z1];
        reel.style.transform = `translate(${mix(a[0], b[0], q).toFixed(2)}px,${mix(a[1], b[1], q).toFixed(2)}px) scale(${mix(a[2], b[2], q).toFixed(5)})`;
      };
      reel.style.width = F.w + 'px'; reel.style.height = F.h + 'px'; place(0);
      const end = whole => {
        if (done) return; done = true; cancelAnimationFrame(raf); for (const e of ['keydown', 'wheel', 'touchmove']) removeEventListener(e, skip); el.classList.add('out'); root.classList.add('arrive'); root.classList.remove('intro');
        /* whole: the film ran to its end, the plane simply flies on. If not, the page starts from the beginning */
        p.clock = 0; if (!whole) { p.t = p.goal = p.stop(-2); p.follow(true); } go(); const gone = () => { cancelAnimationFrame(raf); film.pause(); film.removeAttribute('src'); el.remove(); }; const keep = () => { place(film.currentTime); raf = requestAnimationFrame(keep); }; if (whole) keep(); setTimeout(gone, 700); setTimeout(() => root.classList.remove('arrive'), 2600);
      };
      const skip = e => { if (e && e.type === 'keydown' && ['Shift', 'Control', 'Alt', 'Meta', 'Tab'].includes(e.key)) return; if (e && e.type === 'keydown' && !e.ctrlKey && !e.metaKey && !e.altKey) e.preventDefault(); end(false); };
      const step = () => { if (done) return; const t = film.currentTime; place(t); if (on && (t >= CUT || film.ended) && p.plate.complete) return end(true); raf = requestAnimationFrame(step); }; raf = requestAnimationFrame(step);
      const start = () => { if (on || done) return; on = true; film.play().then(() => el.classList.add('on')).catch(() => end(false)); };
      /* a slow connection never has to wait for a film */
      const ready = () => { if (film.readyState >= 4) start(); }; film.addEventListener('canplaythrough', ready); film.addEventListener('error', () => end(false)); ready(); setTimeout(() => { if (!on) film.readyState >= 3 ? start() : end(false); }, Math.max(0, PATIENCE - (performance.now() - born))); setTimeout(() => end(false), 14000);
      el.addEventListener('click', () => end(false)); addEventListener('keydown', skip); addEventListener('wheel', skip, { passive: true }); addEventListener('touchmove', skip, { passive: true }); addEventListener('hashchange', () => end(false), { once: true });
    },
  };
})();
