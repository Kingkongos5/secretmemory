/* finale.js — фінал «Проявлені спогади».
   Підключати ПІСЛЯ script.js:  <script src="js/finale.js"></script>
   Стару function theEnd() зі script.js видаліть. */

const FINALE = {
   exclude: ['TEST', '0071'],          // коди, чиї фото не показувати у фіналі
   intro: ['Ти дійшла до кінця.', 'Ось усе, що ми разом проявили.'],
   outro: 'Люблю тебе, Дашуня',
   buttonText: 'Ще одна сторінка ✦'
};

(function () {
   const css = `
.fin{position:fixed;inset:0;z-index:2000;background:#17141d;color:#fff8f1;opacity:0;transition:opacity 1.2s ease}
.fin.on{opacity:1}
.fin canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.fin__scroll{position:absolute;inset:0;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch}
.fin__col{width:min(100%,440px);margin:0 auto;padding:0 22px}
.fin__intro{min-height:100svh;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;gap:14px}
.fin__intro p{font:clamp(26px,7vw,34px)/1.2 Georgia,serif;opacity:0;animation:finIn 2.2s ease forwards}
.fin__intro p+p{font-size:clamp(17px,4.6vw,20px);color:#c6b9c8;font-style:italic;animation-delay:2s}
.fin__down{margin-top:36px;width:1px;height:54px;background:linear-gradient(#f1a9c5,transparent);opacity:0;animation:finIn 1.6s 4.2s ease forwards,finDrip 2.4s 5s ease-in-out infinite}
.fin__pol{position:relative;width:80%;margin:0 0 22vh;padding:12px 12px 16px;background:#fff8f1;border-radius:3px;
   box-shadow:0 22px 60px rgba(0,0,0,.55),0 0 90px rgba(241,169,197,.12);transform:rotate(var(--r));opacity:.0;transition:opacity 1s ease}
.fin__pol:nth-of-type(even){margin-left:auto}
.fin__pol.on{opacity:1}
.fin__pol img{display:block;width:100%;aspect-ratio:3/4;object-fit:cover;object-position:50% 30%;background:#241d2d;
   filter:brightness(.12) sepia(1) saturate(.4) blur(9px)}
.fin__pol.on img{filter:none;transition:filter 3.2s cubic-bezier(.2,.7,.2,1)}
.fin__pol figcaption{margin-top:12px;color:#3a2f45;font:italic 15px/1.35 Georgia,serif;min-height:1.35em}
.fin__end{min-height:90svh;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:26px;padding-bottom:12vh}
.fin__touch{position:relative;width:auto;margin:0;padding:26px;background:none;border:0;border-radius:50%;color:inherit;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;cursor:pointer}
.fin__heart{display:block;width:120px;overflow:visible;transform-origin:50% 55%}
.fin__heart path{fill:rgba(241,169,197,0);stroke:#f1a9c5;stroke-width:1.6;stroke-linejoin:round;stroke-dasharray:1;stroke-dashoffset:1;filter:drop-shadow(0 0 calc(6px + var(--g,0)*24px) rgba(241,169,197,calc(.55 + var(--g,0)*.45)))}
.fin__heart .fin__fillp{fill:#f1a9c5;stroke:none;stroke-dasharray:none;stroke-dashoffset:0;animation:none!important;filter:none;opacity:calc(var(--g,0)*.75)}
.fin__end.on .fin__heart path{animation:finDraw 3.4s ease forwards,finFill 2s 3s ease forwards}
.fin__ring,.fin__spark{position:absolute;left:50%;top:50%;pointer-events:none}
.fin__ring{width:96px;height:96px;margin:-48px 0 0 -48px;border:1.5px solid #f1a9c5;border-radius:50%}
.fin__spark{margin:-9px 0 0 -9px;color:#f1a9c5;font:18px Georgia,serif}
.fin__end.done .fin__heart{animation:finBeat 1.25s ease-in-out infinite}
.fin__hint{font:italic 17px/1.4 Georgia,serif;color:#c6b9c8;min-height:1.4em;opacity:0}
.fin__end.on .fin__hint{animation:finIn 1.6s 3.6s ease forwards}
.fin__end.done .fin__hint{animation:none;opacity:0}
.fin__outro{font:clamp(26px,7vw,34px)/1.2 Georgia,serif;opacity:0}
.fin__end.done .fin__outro{animation:finIn 2.4s .8s ease forwards}
.fin__close{position:fixed;top:15px;right:15px;z-index:3;width:40px;height:40px;margin:0;padding:0;border-radius:50%;
   background:rgba(36,32,44,.85);border:1px solid #51465a;color:#fff8f1;font:16px system-ui,sans-serif}
.fin__back{width:auto;padding:12px 26px;background:#44394e;color:#fff8f1;border:1px solid #665873;opacity:0}
.fin__end.done .fin__back{animation:finIn 1.6s 3s ease forwards}
.fin button:focus-visible{outline:2px solid #f1a9c5;outline-offset:3px}
.fin-go{margin-top:12px}
.fin-open{overflow:hidden}
@keyframes finIn{to{opacity:1}}
@keyframes finBeat{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@keyframes finDraw{to{stroke-dashoffset:0}}
@keyframes finFill{to{fill:rgba(241,169,197,.16)}}
@keyframes finDrip{0%,100%{transform:scaleY(.4);transform-origin:top}50%{transform:scaleY(1);transform-origin:top}}
@media (prefers-reduced-motion:reduce){
 .fin__pol img{filter:none!important}.fin__intro p,.fin__down,.fin__hint{animation:none!important;opacity:1!important}
 .fin__end.done .fin__hint{opacity:0!important}.fin__end.done .fin__outro,.fin__end.done .fin__back{animation:none!important;opacity:1!important}
 .fin__end.done .fin__heart{animation:none!important}
 .fin__heart path{stroke-dashoffset:0!important;animation:none!important}}`;
   document.head.insertAdjacentHTML('beforeend', `<style>${css}</style>`);

   let overlay = null, raf = 0;
   const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

   function fireflies(cv) {
      const ctx = cv.getContext('2d');
      let w, h, dpr;
      const size = () => { dpr = Math.min(devicePixelRatio || 1, 2); w = cv.clientWidth; h = cv.clientHeight; cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
      size(); addEventListener('resize', size);
      const n = w < 600 ? 42 : 80;
      const ps = Array.from({ length: n }, () => ({
         x: Math.random() * w, y: Math.random() * h, r: 1.2 + Math.random() * 2.8,
         v: 6 + Math.random() * 16, ph: Math.random() * 6.28, c: Math.random() < .6 ? '241,169,197' : '200,181,242'
      }));
      let last = performance.now();
      (function tick(t) {
         const dt = Math.min((t - last) / 1000, .05); last = t;
         ctx.clearRect(0, 0, w, h);
         for (const p of ps) {
            if (!reduce) { p.y -= p.v * dt; p.x += Math.sin(t / 2600 + p.ph) * 8 * dt; }
            if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
            const a = .25 + .35 * (.5 + .5 * Math.sin(t / 1300 + p.ph)), R = p.r * 5;
            const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, R);
            g.addColorStop(0, `rgba(${p.c},${a})`); g.addColorStop(1, `rgba(${p.c},0)`);
            ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, R, 0, 6.283); ctx.fill();
         }
         raf = reduce ? 0 : requestAnimationFrame(tick);
      })(last);
      return () => { cancelAnimationFrame(raf); removeEventListener('resize', size); };
   }

   const HEART_D = 'M50 84C20 60 6 42 6 26 6 14 15 6 26 6c10 0 19 6 24 15 5-9 14-15 24-15 11 0 20 8 20 20 0 16-14 34-44 58z';

   // Ритуал: тримаєш серце — воно б'ється дедалі частіше (звук, вібрація, хвилі).
   function ritual(end) {
      const btn = end.querySelector('.fin__touch'), heart = end.querySelector('.fin__heart'), hint = end.querySelector('.fin__hint');
      const REST = 56, SPAN = 76, HOLD = 7;           // пульс 56→132, ~7 с утримання
      let p = 0, holding = false, beating = false, done = false, dead = false, ac = null, last = performance.now();
      const vib = ms => { try { navigator.vibrate && navigator.vibrate(ms); } catch (e) {} };

      function thump(f, g) {
         if (!ac) return;
         const t = ac.currentTime, o = ac.createOscillator(), a = ac.createGain();
         o.type = 'sine'; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * .55, t + .14);
         a.gain.setValueAtTime(.0001, t); a.gain.exponentialRampToValueAtTime(g, t + .015); a.gain.exponentialRampToValueAtTime(.0001, t + .2);
         o.connect(a).connect(ac.destination); o.start(t); o.stop(t + .22);
      }
      const pulse = k => { if (!reduce) heart.animate([{ transform: 'scale(1)' }, { transform: `scale(${k})`, offset: .35 }, { transform: 'scale(1)' }], { duration: 330, easing: 'ease-out' }); };
      const ring = () => {
         if (reduce) return;
         const r = document.createElement('span'); r.className = 'fin__ring'; btn.append(r);
         r.animate([{ transform: 'scale(.8)', opacity: .55 }, { transform: 'scale(2.4)', opacity: 0 }], { duration: 1000, easing: 'ease-out' }).onfinish = () => r.remove();
      };

      function beat() {
         if (dead || done) { beating = false; return; }
         pulse(1.17); ring(); thump(120, .8); vib(60);
         setTimeout(() => { if (!dead && !done) { pulse(1.09); thump(100, .5); vib(35); } }, 190 - p * 60);
         setTimeout(() => { if (p > .001 || holding) beat(); else beating = false; }, 60000 / (REST + SPAN * p));
      }

      function finish() {
         done = true; holding = false;
         vib([180, 90, 180, 90, 420]); thump(110, 1); setTimeout(() => thump(90, .8), 200);
         end.classList.add('done'); hint.textContent = '';
         if (!reduce) for (let i = 0; i < 28; i++) {
            const s = document.createElement('span'); s.className = 'fin__spark'; s.textContent = i % 3 ? '♡' : '✦'; btn.append(s);
            const a = Math.random() * 6.283, d = 90 + Math.random() * 140;
            s.animate([{ transform: 'translate(0,0) scale(.6)', opacity: 1 },
               { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d}px) rotate(${Math.random() * 120 - 60}deg) scale(1.2)`, opacity: 0 }],
               { duration: 1300 + Math.random() * 700, easing: 'cubic-bezier(.2,.7,.3,1)' }).onfinish = () => s.remove();
         }
         if (typeof queueNotify === 'function') {      // лист вам: вона дійшла до кінця (notify.js)
            try {
               if (!localStorage.getItem('notified:heart')) {
                  localStorage.setItem('notified:heart', '1');
                  queueNotify({ subject: 'Вона тримала серце ♡', message: 'Дійшла до кінця й відкрила серце: ' + new Date().toLocaleString('uk-UA') });
               }
            } catch (e) {}
         }
      }

      const tick = setInterval(() => {
         const n = performance.now(), dt = (n - last) / 1000; last = n;
         p = Math.min(1, Math.max(0, p + (holding ? dt / HOLD : -dt / 16)));
         heart.style.setProperty('--g', p.toFixed(3));
         if (!done) hint.textContent = p > .6 ? 'Чуєш, як воно прискорюється? Моє б`ється также, поруч з тобою' : p > .12 ? 'Тримай…' : 'Торкнись серця й потримай';
         if (p > 0 && !beating && !done) { beating = true; beat(); }
         if (p >= 1 && !done) finish();
      }, 50);

      const press = () => {
         if (done) return;
         holding = true;
         if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} }
         if (ac && ac.state === 'suspended') ac.resume();
      };
      const release = () => { holding = false; };
      btn.addEventListener('pointerdown', e => { e.preventDefault(); try { btn.setPointerCapture(e.pointerId); } catch (x) {} press(); });
      ['pointerup', 'pointercancel', 'lostpointercapture', 'blur'].forEach(t => btn.addEventListener(t, release));
      btn.addEventListener('contextmenu', e => e.preventDefault());
      btn.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!e.repeat) press(); } });
      btn.addEventListener('keyup', e => { if (e.key === ' ' || e.key === 'Enter') release(); });

      return () => { dead = true; clearInterval(tick); if (ac) ac.close().catch(() => {}); };
   }

   function close(stop) {
      stop && stop();
      overlay.classList.remove('on');
      document.body.classList.remove('fin-open');
      setTimeout(() => { overlay.remove(); overlay = null; }, 1200);
   }

   function openFinale() {
      if (overlay || typeof memories === 'undefined') return;
      const shots = Object.entries(memories)
         .filter(([k, m]) => m.image && m.title && !FINALE.exclude.includes(k))
         .map(([, m], i) => `<figure class="fin__pol" style="--r:${(i % 2 ? 2.4 : -2.8)}deg">
            <img src="${m.image}" alt="${m.title}" loading="lazy" onerror="this.closest('figure').remove()">
            <figcaption>${m.title}</figcaption></figure>`).join('');
      overlay = document.createElement('div');
      overlay.className = 'fin';
      overlay.setAttribute('role', 'dialog');
      overlay.setAttribute('aria-label', 'Фінал');
      overlay.innerHTML = `<canvas></canvas>
         <button class="fin__close" aria-label="Закрити">✕</button>
         <div class="fin__scroll"><div class="fin__col">
            <section class="fin__intro">${FINALE.intro.map(t => `<p>${t}</p>`).join('')}<div class="fin__down"></div></section>
            ${shots}
            <section class="fin__end">
               <button class="fin__touch" aria-label="Серце. Потримай, щоб воно забилося частіше">
                  <svg class="fin__heart" viewBox="0 0 100 90" aria-hidden="true"><path pathLength="1" d="${HEART_D}"/><path class="fin__fillp" d="${HEART_D}"/></svg>
               </button>
               <p class="fin__hint" aria-live="polite">Торкнись серця й потримай</p>
               <p class="fin__outro">${FINALE.outro}</p>
               <button class="fin__back">Повернутись</button>
            </section>
         </div></div>`;
      document.body.append(overlay);
      document.body.classList.add('fin-open');
      requestAnimationFrame(() => overlay.classList.add('on'));

      const stop = fireflies(overlay.querySelector('canvas'));
      const stopHeart = ritual(overlay.querySelector('.fin__end'));
      const io = new IntersectionObserver(es => es.forEach(e => {
         if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); }
      }), { root: overlay.querySelector('.fin__scroll'), threshold: .4 });
      overlay.querySelectorAll('.fin__pol,.fin__end').forEach(el => io.observe(el));

      const done = () => { io.disconnect(); removeEventListener('keydown', esc); stopHeart(); close(stop); };
      const esc = e => { if (e.key === 'Escape') done(); };
      addEventListener('keydown', esc);
      overlay.querySelector('.fin__close').onclick = done;
      overlay.querySelector('.fin__back').onclick = done;
      overlay.querySelector('.fin__close').focus();
   }

   // Викликається зі script.js, коли введено фінальний код.
   window.theEnd = function theEnd() {
      const actions = document.querySelector('#card .actions');
      if (!actions || document.querySelector('.fin-go')) return;
      const go = document.createElement('button');
      go.className = 'fin-go';
      go.textContent = FINALE.buttonText;
      go.onclick = openFinale;
      actions.after(go);
      // кнопка видима лише на картці фінального коду
      const finalTag = memories['16.09.26'].tag, tag = document.getElementById('tag');
      new MutationObserver(() => { go.hidden = tag.textContent !== finalTag; })
         .observe(tag, { childList: true, characterData: true, subtree: true });
   };
})();
