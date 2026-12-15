
(function () {
   const SCRATCH = {
      maxHeight: '58svh',  
      brush: 40,           
      reveal: 0.5,
      hint: 'Три до дир ✦'
   };

   const css = `
.picture.scratch{position:relative;overflow:hidden;max-height:${SCRATCH.maxHeight};transition:max-height 1s cubic-bezier(.2,.7,.2,1)}
.picture.scratch.revealed{max-height:300svh}
.picture.scratch img{width:100%;display:block}
.picture .scratch__cv{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab;transition:opacity .9s ease}
.picture .scratch__cv.gone{opacity:0;pointer-events:none}`;
   document.head.insertAdjacentHTML('beforeend', `<style>${css}</style>`);

   const picture = document.getElementById('picture');
   if (!picture) return;
   const dpr = Math.min(devicePixelRatio || 1, 2);

   function foil(ctx, w, h) {
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, '#3a2f45'); g.addColorStop(.45, '#6b5880'); g.addColorStop(.7, '#9a7fae'); g.addColorStop(1, '#4a3b58');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      // блиск: дрібні зірочки й тонкі діагональні відблиски
      for (let i = 0; i < w * h / 900; i++) {
         ctx.fillStyle = `rgba(255,${200 + Math.random() * 55 | 0},${220 + Math.random() * 35 | 0},${Math.random() * .35})`;
         const r = Math.random() * 1.6; ctx.beginPath(); ctx.arc(Math.random() * w, Math.random() * h, r, 0, 6.283); ctx.fill();
      }
      ctx.strokeStyle = 'rgba(255,248,241,.07)'; ctx.lineWidth = 14;
      for (let x = -h; x < w; x += 70) { ctx.beginPath(); ctx.moveTo(x, h); ctx.lineTo(x + h, 0); ctx.stroke(); }
      ctx.fillStyle = 'rgba(255,248,241,.9)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.font = `italic ${Math.max(20, w / 14)}px Georgia, serif`;
      ctx.fillText(SCRATCH.hint, w / 2, h / 2);
   }

   function attach(img) {
      const id = 'scratched:' + img.getAttribute('src');
      if (localStorage.getItem(id)) return;                    
      picture.classList.add('scratch');
      const cv = document.createElement('canvas');
      cv.className = 'scratch__cv'; picture.append(cv);
      const w = picture.clientWidth, h = picture.clientHeight;
      cv.width = w * dpr; cv.height = h * dpr;
      const ctx = cv.getContext('2d');
      ctx.scale(dpr, dpr); foil(ctx, w, h);
      ctx.globalCompositeOperation = 'destination-out';
      ctx.strokeStyle = ctx.fillStyle = '#000';               
      ctx.lineCap = ctx.lineJoin = 'round'; ctx.lineWidth = SCRATCH.brush;

      let last = null, moves = 0, done = false;
      const pos = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * w / r.width, (e.clientY - r.top) * h / r.height]; };
      const coverage = () => {
         const d = ctx.getImageData(0, 0, cv.width, cv.height).data, step = 8 * dpr;
         let clear = 0, total = 0;
         for (let y = 0; y < cv.height; y += step) for (let x = 0; x < cv.width; x += step) { total++; if (d[(y * cv.width + x) * 4 + 3] < 40) clear++; }
         return clear / total;
      };
      function finish() {
         done = true;
         try { navigator.vibrate && navigator.vibrate([30, 40, 30]); } catch (e) {}
         localStorage.setItem(id, '1');
         picture.classList.add('revealed'); cv.classList.add('gone');
         setTimeout(() => cv.remove(), 1000);
      }
      cv.addEventListener('pointerdown', e => { e.preventDefault(); cv.setPointerCapture(e.pointerId); last = pos(e); ctx.beginPath(); ctx.arc(last[0], last[1], SCRATCH.brush / 2, 0, 6.283); ctx.fill(); });
      cv.addEventListener('pointermove', e => {
         if (!last || done) return;
         const p = pos(e); ctx.beginPath(); ctx.moveTo(last[0], last[1]); ctx.lineTo(p[0], p[1]); ctx.stroke(); last = p;
         if (++moves % 12 === 0 && coverage() > SCRATCH.reveal) finish();
      });
      ['pointerup', 'pointercancel'].forEach(t => cv.addEventListener(t, () => { last = null; if (!done && coverage() > SCRATCH.reveal) finish(); }));
   }

   new MutationObserver(muts => {
      const own = n => n.classList && n.classList.contains('scratch__cv');
      if (muts.every(m => [...m.addedNodes, ...m.removedNodes].every(own))) return;   // це наш власний canvas
      picture.classList.remove('scratch', 'revealed');
      const img = picture.querySelector('img');
      if (!img) return;
      const go = () => attach(img);
      img.complete && img.naturalWidth ? go() : img.addEventListener('load', go, { once: true });
   }).observe(picture, { childList: true });
})();
