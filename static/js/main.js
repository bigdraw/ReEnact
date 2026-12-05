/* ReEnact project page */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const DEMOS = window.DEMOS || {};
  const TRANSFER = window.TRANSFER || {};
  const LABELS = window.LABELS_C12 || null;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------ videos */
  const load = v => { if (v.dataset.src && !v.src) { v.src = v.dataset.src; v.load(); } };
  const play = v => { load(v); const p = v.play(); if (p && p.catch) p.catch(() => {}); };

  class SyncGroup {
    constructor(videos) {
      this.v = videos.filter(Boolean);
      this.m = this.v[0];
      this.timer = null;
    }
    play() {
      this.v.forEach(play);
      clearInterval(this.timer);
      this.timer = setInterval(() => this.sync(), 250);
    }
    pause() { this.v.forEach(v => v.pause()); clearInterval(this.timer); }
    sync() {
      const m = this.m;
      if (!m || m.readyState < 2) return;
      for (const f of this.v) {
        if (f === m || f.readyState < 2) continue;
        if (Math.abs(f.currentTime - m.currentTime) > 0.07) f.currentTime = m.currentTime;
        if (f.paused && !m.paused) play(f);
      }
    }
    seek(t) { this.v.forEach(v => { if (v.readyState >= 1) v.currentTime = t; }); }
  }

  // plain videos: play while visible
  const plainIO = new IntersectionObserver(es => es.forEach(e => {
    const v = e.target;
    if (e.isIntersecting) play(v); else v.pause();
  }), { rootMargin: '200px 0px' });
  $$('video[data-src]').forEach(v => {
    if (!v.closest('.wipe') && !v.closest('#labView')) plainIO.observe(v);
  });

  // run a group only while its container is on screen
  const watch = (el, group) => {
    new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? group.play() : group.pause()),
      { rootMargin: '150px 0px' }).observe(el);
  };

  /* ------------------------------------------------------------ nav + reveal */
  const nav = $('#nav');
  const onScroll = () => nav.classList.toggle('solid', scrollY > 40);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const links = $$('.nav li a');
  const navIO = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  $$('section[id]').forEach(s => navIO.observe(s));
  const rvIO = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); rvIO.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  $$('.rv').forEach(el => rvIO.observe(el));
  const once = (el, fn, margin = '0px 0px -15% 0px') => {
    if (!el) return;
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { fn(); io.disconnect(); } }), { rootMargin: margin });
    io.observe(el);
  };

  /* ------------------------------------------------------------ hero wipe */
  (() => {
    const root = $('#heroWipe');
    if (!root) return;
    const layers = $$('.layer', root);
    const names = layers.map(l => l.dataset.name);
    const line = $('.line', root), ll = $('.ll', root), rl = $('.rl', root);
    const group = new SyncGroup(layers.map(l => $('video', l)));
    watch(root, group);
    const steps = $('#heroSteps');
    ['sim', 'depth', 'masks', 'real', 'variant'].slice(0, layers.length).forEach((n, i) => {
      const b = document.createElement('button'); b.textContent = n;
      b.onclick = () => { base = (i + layers.length - 1) % layers.length; x = 0.5; hold = performance.now() + 7000; };
      steps.appendChild(b);
    });
    let base = 0, x = 0.5, hold = 0, last = performance.now(), pause = 0;
    const render = () => {
      const top = (base + 1) % layers.length;
      layers.forEach((l, i) => {
        l.style.visibility = (i === base || i === top) ? 'visible' : 'hidden';
        l.style.zIndex = i === top ? 2 : 1;
        l.style.clipPath = i === top ? `inset(0 ${(1 - x) * 100}% 0 0)` : 'none';
      });
      line.style.left = (x * 100) + '%';
      ll.style.left = rl.style.left = (x * 100) + '%';
      ll.textContent = names[top]; rl.textContent = names[base];
      ll.style.opacity = x > 0.2 ? 1 : 0; rl.style.opacity = x < 0.8 ? 1 : 0;
      $$('button', steps).forEach((b, i) => b.classList.toggle('on', i === top || i === base));
    };
    const tick = now => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      if (now > hold && !reduced) {
        if (pause > 0) pause -= dt;
        else {
          x += dt / 3.6;
          if (x >= 1) { x = 0; base = (base + 1) % layers.length; pause = 0.9; }
        }
      }
      render(); requestAnimationFrame(tick);
    };
    const setX = ev => {
      const r = root.getBoundingClientRect();
      x = Math.min(1, Math.max(0, (ev.clientX - r.left) / r.width));
      hold = performance.now() + 3500;
    };
    root.addEventListener('pointermove', setX);
    root.addEventListener('pointerdown', setX);
    render(); requestAnimationFrame(tick);
  })();

  /* ------------------------------------------------------------ stats */
  $$('[data-count]').forEach(el => once(el, () => {
    const n = +el.dataset.count, t0 = performance.now(), d = 1400;
    const f = now => { const k = Math.min(1, (now - t0) / d); el.textContent = Math.round(n * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(f); };
    requestAnimationFrame(f);
  }));

  /* ------------------------------------------------------------ demo theater */
  (() => {
    const ORDER = [
      ['nc02_ego', 'Pick a plant up from the floor'],
      ['nc14_ego', 'Put two blocks into a tray'],
      ['nb09_ego', 'Lid onto a container, two hands'],
      ['c12_ego', 'Water a plant from a cup'],
      ['c07_ego', 'Hold a cup, pick up a shaker'],
      ['d06_ego', 'Carry a cutting board, two hands'],
      ['nd08_ego', 'Move a steel pan to the island'],
      ['nd02_ego', 'Bring a coffee cup to the island'],
      ['d09_ego', 'Carry a mug to the island'],
      ['nd14_ego', 'Carry a cactus to the island'],
      ['c12_exo', 'Water a plant from a mug'],
      ['nc14_exo', 'Put two blocks into a tray'],
      ['b05_exo', 'Open and close a microwave'],
      ['nb02_exo', 'Open both wardrobe doors'],
      ['nc06_exo', 'Uncover a saucepan and lift it'],
      ['c06_exo', 'Tip tea from a tin into a mug'],
      ['d01_exo', 'Carry a carafe to the table'],
    ].filter(([k]) => DEMOS[k]);
    const CAT = { A: 'walk', B: 'push · open · close', C: 'pick · place · pour', D: 'carry' };
    const rail = $('#rail');
    if (!rail || !ORDER.length) return;
    const vMain = $('#thMain video'), vSrc = $('#thSrc video'), vFpv = $('#thFpv video');
    const g1 = new SyncGroup([vMain, vFpv]);
    let active = null, visible = false;
    const sec = $('#demos');
    new IntersectionObserver(es => es.forEach(e => {
      visible = e.isIntersecting;
      if (visible) { g1.play(); play(vSrc); } else { g1.pause(); vSrc.pause(); }
    }), { rootMargin: '100px 0px' }).observe(sec);

    const nice = s => (s || '').replace(/_/g, ' ');
    const actLabel = a => {
      const tgt = a.target || a.on || a.fixture;
      return `<b>${a.do}</b>${a.object ? nice(a.object) : ''}${tgt ? ' → ' + nice(tgt) : ''}${a.hand ? ' · ' + (a.hand[0] || '').toUpperCase() : ''}`;
    };

    ORDER.forEach(([k, short]) => {
      const d = DEMOS[k];
      const b = document.createElement('button');
      b.className = 'thumb'; b.dataset.k = k; b.dataset.view = d.view; b.dataset.cat = d.category;
      b.innerHTML = `<div class="im"><img loading="lazy" src="assets/img/${k}_third.jpg" alt=""><img class="src" loading="lazy" src="assets/img/${k}_src.jpg" alt=""></div>
        <div class="tx"><div class="k"><span class="cat cat-${d.category}">${d.category}</span><span>${d.view === 'ego' ? 'head cam' : 'room cam'}</span></div>${short}</div>`;
      b.onclick = () => select(k, true);
      rail.appendChild(b);
    });

    function select(k, user) {
      if (active === k) return;
      active = k;
      const d = DEMOS[k];
      $$('.thumb', rail).forEach(t => t.classList.toggle('on', t.dataset.k === k));
      const set = (v, f, poster) => { v.poster = poster || ''; v.src = f; v.load(); };
      set(vMain, `assets/videos/${k}_third.mp4`, `assets/img/${k}_third.jpg`);
      set(vFpv, `assets/videos/${k}_fpv.mp4`, `assets/img/${k}_fpv.jpg`);
      set(vSrc, `assets/videos/${k}_src.mp4`, `assets/img/${k}_src.jpg`);
      ['#thMain', '#thSrc', '#thFpv'].forEach(s => { const p = $(s); p.classList.remove('fade'); void p.offsetWidth; p.classList.add('fade'); });
      $('#thSrc .lbl').textContent = d.view === 'ego' ? 'human · head camera' : `human · room camera (${d.camera})`;
      if (visible) { g1.play(); play(vSrc); }
      $('#thTitle').textContent = d.title.charAt(0).toUpperCase() + d.title.slice(1);
      $('#thSummary').textContent = d.summary;
      const dy = d.dyn || {};
      const chips = [
        `<span class="chip cat cat-${d.category}">${d.category} · ${CAT[d.category]}</span>`,
        `<span class="chip">${d.view === 'ego' ? 'head camera' : 'room camera'}</span>`,
        dy.zmp_margin_min_m != null ? `<span class="chip">ZMP ≥ ${(dy.zmp_margin_min_m * 100).toFixed(1)} cm</span>` : '',
        dy.torque_ratio_max != null ? `<span class="chip">τ ≤ ${Math.round(dy.torque_ratio_max * 100)}% limit</span>` : '',
        d.repair_rounds != null ? `<span class="chip">${d.repair_rounds} repair round${d.repair_rounds === 1 ? '' : 's'}</span>` : '',
      ];
      $('#thMeta').innerHTML = chips.join('');
      const tl = $('#thTimeline');
      $$('.seg', tl).forEach(s => s.remove());
      const T = Math.max(d.src_dur || 0, ...d.actions.map(a => a.t[1]));
      d.actions.forEach(a => {
        const s = document.createElement('div');
        s.className = 'seg' + (a.do === 'walk' || a.do === 'hold' ? ' walk' : '');
        s.style.left = `calc(${(a.t[0] / T) * 100}% + 2px)`;
        s.style.width = `calc(${((a.t[1] - a.t[0]) / T) * 100}% - 4px)`;
        s.innerHTML = actLabel(a);
        s.title = `${a.do} ${a.object || ''} ${a.t[0]}–${a.t[1]} s`;
        tl.insertBefore(s, tl.firstChild);
      });
      tl.dataset.T = T;
      $('#thDur').textContent = `human ${(+d.src_dur).toFixed(1)} s · G1 ${(+d.g1_dur).toFixed(1)} s`;
      if (user) {
        const b = $(`.thumb[data-k="${k}"]`, rail);
        if (b) {
          const l = b.offsetLeft - rail.offsetLeft, r = l + b.offsetWidth;
          if (l < rail.scrollLeft || r > rail.scrollLeft + rail.clientWidth) rail.scrollTo({ left: l - 24, behavior: 'smooth' });
        }
      }
    }

    const head = $('#thTimeline .head');
    const tickHead = () => {
      const T = +$('#thTimeline').dataset.T || 1;
      const t = vSrc.currentTime || 0;
      head.style.left = Math.min(100, (t / T) * 100) + '%';
      requestAnimationFrame(tickHead);
    };
    requestAnimationFrame(tickHead);

    $$('#filters .pill').forEach(p => p.onclick = () => {
      $$('#filters .pill').forEach(q => q.classList.toggle('on', q === p));
      const f = p.dataset.f;
      let first = null;
      $$('.thumb', rail).forEach(t => {
        const ok = f === 'all' || t.dataset.view === f || t.dataset.cat === f;
        t.classList.toggle('hide', !ok);
        if (ok && !first) first = t.dataset.k;
      });
      const cur = $(`.thumb[data-k="${active}"]`, rail);
      if (cur && cur.classList.contains('hide') && first) select(first);
    });
    select(ORDER[0][0]);
  })();

  /* ------------------------------------------------------------ terminal replay */
  (() => {
    const term = $('#term');
    if (!term) return;
    const L = [
      ['p', '# agent session b6_C12/exo · zed_cam1 · window 0–7 s'],
      ['dim', 'events observed 6 → actions 2 (lift, tilt, return merged into one pour)'],
      ['w', '› round 0 · five variants'],
      ['', '  v1  pick 0–2.5   pour 2.5–7.0     <span class="ok">kin ✓  dyn ✓</span>'],
      ['', '  v2  pick 0–3.0   pour 3.0–7.0     <span class="bad">kin ✗  stream source, fr 94</span>'],
      ['', '  v3  pick 0–2.0   pour 2.0–7.0     <span class="ok">kin ✓  dyn ✓</span>  <span class="hl">← kept</span>'],
      ['', '  v4  pick 0–2.5   pour + hold      <span class="bad">kin ✗  stream source, fr 84</span>'],
      ['', '  v5  plant 9 cm right, 12 cm in   <span class="ok">kin ✓  dyn ✓</span>'],
      ['w', '› round 1 · the video tilts at ~1.6 s: pour earlier'],
      ['', '  v1  pick 0–1.5   stretched 1.25×  <span class="bad">kin ✗  stream source, fr 84</span>'],
      ['', '  v2  pick 0–1.75  pour 1.75–7.0    <span class="ok">kin ✓  dyn ✓</span>  <span class="hl">← kept</span>'],
      ['w', '› MuJoCo dynamics · 34.39 kg · μ 0.6 · 141 frames'],
      ['', '  ZMP margin    min 2.59 cm  ≥ 1 cm    <span class="ok">✓</span>'],
      ['', '  joint torque  max 45 %     ≤ 80 %    <span class="ok">✓</span>  <span class="dim">waist pitch</span>'],
      ['', '  joint speed   max 53 %     ≤ 100 %   <span class="ok">✓</span>'],
      ['', '  grasp         mug held 113 frames    <span class="ok">✓</span>  <span class="dim">drift 0.11 mm</span>'],
      ['ok', '✓ accepted · 1 repair round · 14.5 CPU-min · render 100 s'],
    ];
    const run = () => {
      term.innerHTML = '';
      $('#termBadge').textContent = 'replaying';
      L.forEach(([c, t], i) => {
        const d = document.createElement('div');
        d.className = 'ln ' + c; d.innerHTML = t; term.appendChild(d);
        setTimeout(() => d.classList.add('on'), reduced ? 0 : 280 + i * 330);
      });
      setTimeout(() => {
        const c = document.createElement('span'); c.className = 'cur'; term.appendChild(c);
        $('#termBadge').textContent = 'replay ↻';
      }, reduced ? 0 : 280 + L.length * 330);
    };
    once(term, run);
    $('#termBadge').style.cursor = 'pointer';
    $('#termBadge').onclick = run;
  })();

  /* ------------------------------------------------------------ live labels */
  (() => {
    const view = $('#labView');
    if (!view || !LABELS) return;
    const rgb = $('video.rgb', view), dep = $('video.dl:not(.sl)', view), seg = $('video.sl', view);
    const cv = $('canvas', view), ctx = cv.getContext('2d');
    const split = $('.split', view);
    const group = new SyncGroup([rgb, dep, seg]);
    let userPaused = false;
    new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting && !userPaused) group.play(); else group.pause();
    }), { rootMargin: '100px 0px' }).observe(view);
    const F = LABELS.frames, N = F.length, fps = LABELS.fps || 20;
    const on = { skel: true, obj: true, depth: true, masks: false, trail: false };
    let sx = 0.7;

    // strips
    const J = LABELS.joint_names.length;
    const mk = id => { const s = $(id); for (let j = 0; j < J; j++) s.appendChild(document.createElement('i')); return $$('i', s); };
    const sq = mk('#stripQ'), st = mk('#stripT');
    const qmin = Array(J).fill(Infinity), qmax = Array(J).fill(-Infinity), tmax = Array(J).fill(1e-6);
    F.forEach(f => f.q.forEach((v, j) => { qmin[j] = Math.min(qmin[j], v); qmax[j] = Math.max(qmax[j], v); tmax[j] = Math.max(tmax[j], Math.abs(f.tau[j])); }));
    sq.forEach((e, j) => e.title = LABELS.joint_names[j]);
    st.forEach((e, j) => e.title = LABELS.joint_names[j]);
    const mix = (a, b, k) => a.map((x, i) => Math.round(x + (b[i] - x) * k));
    const ramp = k => { const c = k < .5 ? mix([22, 40, 52], [25, 179, 148], k * 2) : mix([25, 179, 148], [220, 255, 240], (k - .5) * 2); return `rgb(${c})`; };
    const div = k => { const c = k < 0 ? mix([40, 44, 52], [91, 140, 255], -k) : mix([40, 44, 52], [240, 164, 58], k); return `rgb(${c})`; };

    const E = LABELS.edges;
    const draw = i => {
      const f = F[i];
      ctx.clearRect(0, 0, cv.width, cv.height);
      if (on.trail) {
        ctx.beginPath(); let st0 = false;
        for (let j = 0; j <= i; j++) { const m = F[j].mug; if (!m) continue; st0 ? ctx.lineTo(m[0], m[1]) : ctx.moveTo(m[0], m[1]); st0 = true; }
        ctx.strokeStyle = 'rgba(201,180,255,.95)'; ctx.lineWidth = 2.5; ctx.setLineDash([5, 5]); ctx.stroke(); ctx.setLineDash([]);
      }
      if (on.skel) {
        ctx.lineCap = 'round';
        ctx.shadowColor = 'rgba(25,179,148,.9)'; ctx.shadowBlur = 8;
        ctx.strokeStyle = '#7fe0c8'; ctx.lineWidth = 2.6;
        for (const [a, b] of E) {
          const p = f.kp[a], q = f.kp[b]; if (!p || !q) continue;
          ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke();
        }
        ctx.shadowBlur = 0;
        f.kp.forEach((p, j) => {
          if (!p) return;
          ctx.beginPath(); ctx.arc(p[0], p[1], j > 16 ? 2.2 : 3.6, 0, 7);
          ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 1.6; ctx.strokeStyle = '#19b394'; ctx.stroke();
        });
      }
      if (on.obj) {
        const tagAt = (p, txt, col) => {
          if (!p) return;
          ctx.strokeStyle = col; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(p[0], p[1], 13, 0, 7); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(p[0] - 19, p[1]); ctx.lineTo(p[0] - 8, p[1]); ctx.moveTo(p[0] + 8, p[1]); ctx.lineTo(p[0] + 19, p[1]);
          ctx.moveTo(p[0], p[1] - 19); ctx.lineTo(p[0], p[1] - 8); ctx.moveTo(p[0], p[1] + 8); ctx.lineTo(p[0], p[1] + 19); ctx.stroke();
          ctx.font = '500 11px "JetBrains Mono", monospace';
          const w = ctx.measureText(txt).width + 12;
          ctx.fillStyle = 'rgba(10,11,13,.78)'; ctx.fillRect(p[0] + 18, p[1] - 30, w, 19);
          ctx.fillStyle = col; ctx.fillText(txt, p[0] + 24, p[1] - 16.5);
        };
        tagAt(f.mug, `minion_mug  z ${f.mug_xyz[2].toFixed(3)} m`, '#f0a43a');
        tagAt(f.plant, 'potted_plant', '#f6c77a');
      }
      // readout
      $('#roFrame').textContent = `${i} / ${N - 1} · ${(i / fps).toFixed(2)} s`;
      $('#roZmp').textContent = (f.zmp_margin * 100).toFixed(2) + ' cm';
      $('#gZmp').style.width = Math.min(100, Math.max(0, f.zmp_margin * 100 / 10 * 100)) + '%';
      $('#roTau').textContent = Math.round(f.tau_ratio * 100) + '%';
      $('#gTau').style.width = Math.min(100, f.tau_ratio * 100) + '%';
      $('#roGrf').textContent = `${Math.round(f.grf[0])} / ${Math.round(f.grf[1])} N`;
      $('#gGrfL').style.width = Math.min(100, f.grf[0] / 400 * 100) + '%';
      $('#gGrfR').style.width = Math.min(100, f.grf[1] / 400 * 100) + '%';
      $('#roLvl').textContent = Math.round(f.level * 100) + '% of height';
      $('#gLvl').style.width = Math.min(100, f.level * 100) + '%';
      $('#sHold').classList.toggle('on', !!f.holding[0]);
      $('#sPour').classList.toggle('on', !!f.pour);
      $('#sFL').classList.toggle('on', !!f.foot[0]);
      $('#sFR').classList.toggle('on', !!f.foot[1]);
      $('#roMug').textContent = `mug ${f.mug_xyz.map(v => v.toFixed(2)).join(', ')} m`;
      for (let j = 0; j < J; j++) {
        const r = qmax[j] - qmin[j];
        sq[j].style.background = r < 1e-4 ? '#2a2e36' : ramp((f.q[j] - qmin[j]) / r);
        st[j].style.background = div(f.tau[j] / tmax[j]);
      }
      scrub.value = i;
    };

    const scrub = $('#labScrub');
    scrub.max = N - 1;
    const idx = t => Math.min(N - 1, Math.max(0, Math.floor(t * fps + 1e-3)));
    let lastI = -1;
    const loop = () => {
      const i = idx(rgb.currentTime || 0);
      if (i !== lastI) { draw(i); lastI = i; }
      if ('requestVideoFrameCallback' in rgb) rgb.requestVideoFrameCallback(loop); else requestAnimationFrame(loop);
    };
    if ('requestVideoFrameCallback' in rgb) { rgb.requestVideoFrameCallback(loop); requestAnimationFrame(function r() { const i = idx(rgb.currentTime || 0); if (i !== lastI) { draw(i); lastI = i; } requestAnimationFrame(r); }); }
    else requestAnimationFrame(loop);
    draw(0);

    const btn = $('#labPlay');
    const setBtn = () => btn.textContent = rgb.paused ? '▶' : '❚❚';
    rgb.addEventListener('play', setBtn); rgb.addEventListener('pause', setBtn);
    btn.onclick = () => { if (rgb.paused) { userPaused = false; group.play(); } else { userPaused = true; group.pause(); } };
    scrub.oninput = () => { userPaused = true; group.pause(); const t = (+scrub.value + 0.5) / fps; group.seek(t); draw(+scrub.value); lastI = +scrub.value; };

    const setSplit = () => {
      dep.style.clipPath = seg.style.clipPath = `inset(0 0 0 ${sx * 100}%)`;
      split.style.left = sx * 100 + '%';
    };
    let drag = false;
    split.addEventListener('pointerdown', e => { drag = true; split.setPointerCapture(e.pointerId); });
    split.addEventListener('pointerup', () => drag = false);
    split.addEventListener('pointermove', e => { if (!drag) return; const r = view.getBoundingClientRect(); sx = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)); setSplit(); });
    setSplit();
    const togs = $$('.lab-ctl .tog');
    togs.forEach(b => b.onclick = () => {
      const k = b.dataset.l; on[k] = !on[k];
      if (k === 'depth' && on.depth) on.masks = false;
      if (k === 'masks' && on.masks) on.depth = false;
      togs.forEach(t => t.classList.toggle('on', !!on[t.dataset.l]));
      const right = on.depth || on.masks;
      dep.style.display = on.depth ? '' : 'none';
      seg.style.display = on.masks ? '' : 'none';
      split.style.display = $('#labRight').style.display = right ? '' : 'none';
      $('#labRight').textContent = on.masks ? 'instance masks' : '16-bit depth (mm)';
      lastI = -1;
    });
  })();

  /* ------------------------------------------------------------ 3d specification edits */
  (() => {
    const tabs = $('#edTabs'), stage = $('#edStage');
    if (!tabs || !stage) return;
    const vBT = $('#edBaseThird video'), vBF = $('#edBaseFpv video');
    const vVT = $('#edVarThird video'), vVF = $('#edVarFpv video');
    vBT.dataset.src = 'assets/videos/ed_d03_base_third.mp4';
    vBF.dataset.src = 'assets/videos/ed_d03_base_fpv.mp4';
    const group = new SyncGroup([vBT, vVT, vBF, vVF]);
    let visible = false, active = null;
    new IntersectionObserver(es => es.forEach(e => {
      visible = e.isIntersecting;
      if (visible) group.play(); else group.pause();
    }), { rootMargin: '120px 0px' }).observe(stage);

    const EDITS = [
      {
        k: 'obj',
        tab: 'Object swap',
        tag: 'category mesh swap',
        badge: 'grasp + collision re-checked',
        file: 'variants/objects1.toml',
        desc: '<b>Carry a cup from the coffee table to the dining table</b> · Swaps <span class="mono">steel_cup</span> in-category to an orange-banded paper cup (adapting grasp radius) and replaces four tabletop meshes across GSO and Objaverse.',
        diff: [
          ['c', '# s01.toml · [[objects]] name = "steel_cup" (category = "cup")'],
          ['-', '- asset  = "objaverse/4df0a6658377..."  # brushed steel cup'],
          ['-', '- radius = 0.038   height = 0.100'],
          ['+', '+ asset  = "objaverse/2bd6b3c75bd7..."  # paper cup, orange band'],
          ['+', '+ radius = 0.0407  height = 0.1018'],
          ['c', '# tabletop props swapped within category (seed = 101)'],
          ['-', '- cactus.asset         = "objaverse/c0175dba..."'],
          ['+', '+ cactus.asset         = "gso/Ecoforms_Plant_URN_SAN"'],
          ['-', '- laptop.asset         = "objaverse/4dea8c98..."'],
          ['+', '+ laptop.asset         = "objaverse/9e37ff6c..."'],
          ['+', '+ coffee_machine.asset = "objaverse/f01ef223..."'],
        ],
        zmp: '1.88 cm', tau: '63.6%', extra: 'hand load 3.15 N',
      },
      {
        k: 'int',
        tab: 'Start & goal (+49 cm)',
        tag: 're-planned trajectory',
        badge: 'motion re-compiled',
        file: 'variants_v3/interact3.toml',
        desc: '<b>Perturbed pick &amp; place coordinates</b> · Shifts the cup start spot <span class="mono">+49 cm</span> along the coffee table and the dining-table target <span class="mono">+45 cm</span>; the compiler plans new footsteps, torso yaw and reach.',
        diff: [
          ['c', '# s01.toml · robot stance & cup start on coffee_table'],
          ['-', '- [robot] start = [-0.250, 0.020, 90.0]'],
          ['+', '+ [robot] start = [ 0.245, 0.026, 90.0]'],
          ['-', '- steel_cup.xy  = [-0.370, 0.325]'],
          ['+', '+ steel_cup.xy  = [ 0.117, 0.316]       # shifted +0.49 m'],
          ['c', '# [[actions]] walk goal & place target on dining_table'],
          ['-', '- walk.to       = [-1.800, 0.270, 90.0]'],
          ['+', '+ walk.to       = [-1.344, 0.266, 90.0]'],
          ['-', '- place.xy      = [-1.920, 0.575]'],
          ['+', '+ place.xy      = [-1.470, 0.570]       # shifted +0.45 m'],
        ],
        zmp: '1.89 cm', tau: '58.1%', extra: 'new footsteps & reach',
      },
      {
        k: 'scn',
        tab: 'Room & distractors',
        tag: '8 furniture + distractors',
        badge: 'scene + clutter swap',
        file: 'variants_v3/scene1.toml',
        desc: '<b>Whole-room furniture &amp; clutter edit</b> · Replaces 8 furniture models (sofa, chairs, counters, TV, wardrobe) with proportion-matched 3D assets, relocates props across tables, and spawns YCB distractors.',
        diff: [
          ['c', '# scene.toml · proportion-matched 3D furniture models'],
          ['-', '- yellow_sofa.model = "procedural/sofa_yellow_2seat"'],
          ['+', '+ yellow_sofa.model = "objaverse/e72df1d4ff52..."'],
          ['-', '- chair_s1.model    = "procedural/chair_sling_beige_black"'],
          ['+', '+ chair_s1.model    = "polyhaven/dining_chair_02"'],
          ['+', '+ tv_screen.model   = "objaverse/1ad9bc5bd621..."'],
          ['c', '# s01.toml · relocated props + collision-free distractors'],
          ['-', '- cactus            = { on = "dining_table", xy = [-1.75, 0.61] }'],
          ['+', '+ cactus            = { on = "coffee_table", xy = [-0.14, 0.68] }'],
          ['+', '+ yellow_bottle     = { on = "dining_table", asset = "ycb/022_windex_bottle" }'],
          ['+', '+ extra_canister_1  = { on = "back_counter", xy = [-4.59, 1.01] }'],
        ],
        zmp: '1.88 cm', tau: '63.8%', extra: 'collision-free clutter',
      },
      {
        k: 'look',
        tab: 'Surface presets',
        tag: 'materials + furniture',
        badge: '3D surface presets',
        file: 'variants/look2.toml',
        desc: '<b>3D material &amp; furniture style presets</b> · Changes floor, countertops and upholstery natively in the 3D scene (warm oak floor, burgundy sofa, mid-century lounge chair, marble island) with exact lighting and masks.',
        diff: [
          ['c', '# scene.toml · 3D surface materials & furniture (seed = 302)'],
          ['-', '- [world] floor         = [0.058, 0.082, 0.122]  # dark slate'],
          ['+', '+ [world] floor         = [0.550, 0.470, 0.380]  # warm oak'],
          ['-', '- yellow_sofa.material  = [0.836, 0.437, 0.004]'],
          ['+', '+ yellow_sofa.material  = [0.550, 0.200, 0.180]  # burgundy'],
          ['+', '+ yellow_sofa.model     = "objaverse/8a2e8ea27e6d..."'],
          ['-', '- butterfly_chair.model = "procedural/butterfly_chair..."'],
          ['+', '+ butterfly_chair.model = "polyhaven/mid_century_lounge_chair"'],
          ['+', '+ chair_n1.model        = "polyhaven/bar_chair_round_01"'],
          ['+', '+ kitchen_island.top    = "marble"'],
        ],
        zmp: '1.88 cm', tau: '63.8%', extra: '361 frames · 2 cameras',
      },
      {
        k: 'comb',
        tab: 'Combined: path + room',
        tag: 'new path + new room',
        badge: 'interact + scene',
        file: 'variants_v3/interact_scene1.toml',
        desc: '<b>Composed trajectory &amp; scene edit</b> · Simultaneously shifts pick/place spots (<span class="mono">+53 cm</span> / <span class="mono">+44 cm</span>, re-compiling whole-body motion) and swaps room furniture plus three new GSO/Objaverse distractors.',
        diff: [
          ['c', '# interact + scene composed · re-compiled & MuJoCo-checked'],
          ['-', '- [robot] start         = [-0.250, 0.020, 90.0]'],
          ['+', '+ [robot] start         = [ 0.249, 0.015, 90.0]'],
          ['-', '- steel_cup             = [-0.37, 0.33] -> place [-1.92, 0.58]'],
          ['+', '+ steel_cup             = [ 0.16, 0.31] -> place [-1.48, 0.56]'],
          ['+', '+ butterfly_chair.model = "polyhaven/modern_arm_chair_01"'],
          ['+', '+ chair_n2.model        = "polyhaven/SchoolChair_01"'],
          ['+', '+ extra_towel_1         = { on = "dining_table", xy = [-2.44, 1.07] }'],
          ['+', '+ extra_plant_2         = { on = "dining_table", asset = "gso/Ecoforms_CORAL" }'],
          ['+', '+ extra_rice_cooker_3   = { on = "back_counter", xy = [-4.58, 1.28] }'],
        ],
        zmp: '1.88 cm', tau: '61.9%', extra: 'new path + 3 distractors',
      },
    ];

    const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const select = e => {
      if (active === e.k) return;
      active = e.k;
      $$('button', tabs).forEach(b => b.classList.toggle('on', b.dataset.k === e.k));
      const tCur = vBT.currentTime || 0;
      vVT.poster = `assets/img/ed_d03_${e.k}_third.jpg`;
      vVF.poster = `assets/img/ed_d03_${e.k}_fpv.jpg`;
      const fT = `assets/videos/ed_d03_${e.k}_third.mp4`, fF = `assets/videos/ed_d03_${e.k}_fpv.mp4`;
      delete vVT.dataset.src; delete vVF.dataset.src;
      if (visible) { vVT.src = fT; vVF.src = fF; vVT.load(); vVF.load(); }
      else { vVT.removeAttribute('src'); vVF.removeAttribute('src'); vVT.dataset.src = fT; vVF.dataset.src = fF; }
      ['#edVarThird', '#edVarFpv'].forEach(s => { const p = $(s); p.classList.remove('fade'); void p.offsetWidth; p.classList.add('fade'); });
      const syncOnce = v => v.addEventListener('loadedmetadata', () => { v.currentTime = tCur; }, { once: true });
      syncOnce(vVT); syncOnce(vVF);
      if (visible) group.play();
      $('#edModeTag').textContent = e.tag;
      $('#edTagThird').textContent = `${e.tab.toLowerCase()} · third person`;
      $('#edTagFpv').textContent = `${e.tab.toLowerCase()} · G1 head camera`;
      $('#edFile').textContent = e.file;
      $('#edBadge').textContent = e.badge;
      $('#edDesc').innerHTML = e.desc;
      $('#edCode').innerHTML = e.diff.map(([tp, ln]) => {
        if (tp === 'c') return `<span class="c">${esc(ln)}</span>`;
        if (tp === '-') return `<span class="dl-rm">${esc(ln)}</span>`;
        return `<span class="dl-add">${esc(ln)}</span>`;
      }).join('\n');
      $('#edFoot').innerHTML = `<span class="chk">kinematics</span><span class="chk">MuJoCo dynamics</span><span class="chk">grasp held</span>`
        + `<span class="met">ZMP ≥ ${e.zmp}</span><span class="met">τ ≤ ${e.tau}</span><span class="met">${e.extra}</span>`;
    };

    EDITS.forEach(e => {
      const b = document.createElement('button');
      b.dataset.k = e.k; b.textContent = e.tab;
      b.onclick = () => select(e);
      tabs.appendChild(b);
    });
    select(EDITS[0]);
  })();

  /* ------------------------------------------------------------ transfer */
  (() => {
    const tabs = $('#trTabs'), grid = $('#trGrid');
    if (!tabs || !Object.keys(TRANSFER).length) return;
    const SETS = {
      // every set: simulation, depth, instance masks, then three appearances of the same motion
      c12: { name: 'Watering a plant', real: { real1: 'default prompt', real2: 'lighting L2 · carpet · blue mug',
                                               real3: 'lighting L8 · carpet · blue mug' } },
      d04e: { name: 'Carrying a mug', real: { real1: 'lighting L5 · oak · blue mug', real2: 'lighting L8 · oak',
                                              real3: 'lighting L2 · orange mug' } },
      d01: { name: 'Carrying a carafe', real: { real1: 'default prompt', real2: 'lighting L1 · concrete · brushed steel',
                                                real3: 'lighting L1 · oak' } },
    };
    const PANEL = { sim: ['sim', 'simulation · Blender Cycles'], depth: ['dep', 'depth condition'], seg: ['msk', 'instance masks'] };
    let group = null, io = null;
    const show = k => {
      $$('button', tabs).forEach(b => b.classList.toggle('on', b.dataset.k === k));
      if (group) group.pause();
      if (io) io.disconnect();
      grid.style.minHeight = grid.offsetHeight + 'px';
      grid.innerHTML = '';
      const vids = [];
      const labs = TRANSFER[k].filter(l => !(SETS[k].skip || []).includes(l));
      grid.classList.toggle('three', labs.length % 3 === 0);
      labs.forEach(lab => {
        const [cls, txt] = PANEL[lab] || ['real', 'sim-to-real · ' + ((SETS[k].real || {})[lab] || lab)];
        const p = document.createElement('div');
        p.className = 'panel ' + cls;
        p.innerHTML = `<video muted loop playsinline poster="assets/img/tr_${k}.jpg" data-src="assets/videos/tr_${k}_${lab}.mp4"></video>
          <span class="tag"><span class="dot"></span>${txt}</span>`;
        grid.appendChild(p); vids.push($('video', p));
      });
      requestAnimationFrame(() => { grid.style.minHeight = ''; });
      group = new SyncGroup(vids);
      io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? group.play() : group.pause()), { rootMargin: '100px 0px' });
      io.observe(grid);
    };
    Object.keys(SETS).filter(k => TRANSFER[k] && TRANSFER[k].length).forEach(k => {
      const b = document.createElement('button'); b.dataset.k = k; b.textContent = SETS[k].name; b.onclick = () => show(k); tabs.appendChild(b);
    });
    show($('button', tabs).dataset.k);
  })();

  /* ------------------------------------------------------------ ablation table (paper Table 3) */
  (() => {
    const el = $('#abl');
    if (!el) return;
    // [configuration, detail, Kin., Dyn., ZMP frames, CPU-min, class]
    const A = [
      ['(a) Balance model inside the compiler'],
      ['No balance shift', '', 79, 22, 7268, 1.1, ''],
      ['Point masses, finite diff.', '', 80, 28, 3206, 1.8, ''],
      ['+ Savitzky–Golay deriv.', 'no single-frame acceleration spikes', 79, 37, 156, 1.7, 'in'],
      ['+ load-aware inverse dyn.', 'held objects, hand forces', 79, 60, 41, 2.0, 'in hi'],
      ['+ iterative refinement', 'mm pelvis steps ⇄ whole-body IK', 80, 73, 21, 2.2, 'in hi'],
      ['+ cross-segment blending', 'residual offset carried over', 80, 74, 20, 2.0, 'in hi'],
      ['(b) Local dynamic re-planning'],
      ['Full compiler + re-planning', 'pace, stance, grasp', 80, 78, 22, 3.4, 'ours'],
      ['Point masses + re-planning', '', 80, 28, 3047, 6.1, 'bad'],
    ];
    el.innerHTML = '<thead><tr><th>Configuration</th><th class="n">Kin. ↑</th><th>Dyn. ↑ (of 80)</th><th class="n">ZMP fr. ↓</th><th class="n">CPU-min ↓</th></tr></thead>';
    const tb = document.createElement('tbody');
    A.forEach(r => {
      const tr = document.createElement('tr');
      if (r.length === 1) { tr.className = 'grp'; tr.innerHTML = `<td colspan="5">${r[0]}</td>`; }
      else {
        const [n, s, k, d, z, c, cls] = r;
        tr.className = cls;
        tr.innerHTML = `<td class="nm">${n}${s ? `<small>${s}</small>` : ''}</td><td class="n">${k}</td>`
          + `<td class="dyn"><div class="tr"><i data-w="${d / 80 * 100}"></i></div><b>${d}</b></td>`
          + `<td class="n">${z}</td><td class="n">${c.toFixed(1)}</td>`;
      }
      tb.appendChild(tr);
    });
    el.appendChild(tb);
    once(el, () => $$('i[data-w]', el).forEach((b, i) => setTimeout(() => b.style.width = b.dataset.w + '%', i * 110)));
  })();

  /* ------------------------------------------------------------ bibtex */
  const cb = $('#copyBib');
  if (cb) cb.onclick = () => {
    navigator.clipboard.writeText($('#bibText').textContent).then(() => { cb.textContent = 'copied'; setTimeout(() => cb.textContent = 'copy', 1600); });
  };
})();
