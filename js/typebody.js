
let typingToken = 0, typingSkip = false;

async function typeBody(el, text, delay = 26) {
   const token = ++typingToken;                 
   typingSkip = false;
   if (matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = text; return; }


   const shown = document.createTextNode('');
   const caret = document.createElement('span');
   const rest = document.createElement('span');
   caret.className = 'caret';
   rest.style.opacity = '0';
   rest.textContent = text;
   el.textContent = '';
   el.append(shown, caret, rest);
   el.onclick = () => { typingSkip = true; };

   for (let i = 0; i < text.length; i++) {
      if (token !== typingToken) return;
      if (typingSkip) break;
      const ch = text[i];
      shown.nodeValue += ch;
      rest.textContent = text.slice(i + 1);
      await sleep(delay + (/[.!?…]/.test(ch) ? 260 : /[,;:—]/.test(ch) ? 110 : ch === '\n' ? 320 : 0));
   }
   if (token !== typingToken) return;
   el.textContent = text;                      
   el.onclick = null;
}

document.head.insertAdjacentHTML('beforeend', `<style>
#body .caret{display:inline-block;width:0;height:1.05em;margin-right:-2px;border-left:2px solid #f1a9c5;vertical-align:-.15em;animation:caretBlink 1s steps(1) infinite}
#body{cursor:default}
@keyframes caretBlink{50%{opacity:0}}
</style>`);
