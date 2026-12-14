
const NOTIFY = {
   accessKey: '477d621b-5859-408d-b800-3988138ed817',
   endpoint: 'https://api.web3forms.com/submit'
};

function notifyOpened(key, item) {
   try {
      if (!NOTIFY.accessKey || NOTIFY.accessKey.startsWith('ВСТАВТЕ')) return;
      const done = 'notified:' + key;
      if (localStorage.getItem(done)) return;           
      localStorage.setItem(done, '1');
      const unlocked = document.getElementById('unlock').textContent, all = document.getElementById('all').textContent;
      const when = new Date().toLocaleString('uk-UA');
      queueNotify({
         subject: `Секрет відкрито: ${item.title || item.tag || key}`,
         message: `Код ${key} (${item.tag || ''})\nКартка: ${item.title || '—'}\nЧас: ${when}\nВідкрито: ${Number(unlocked) + 1 > Number(all) ? all : Number(unlocked) + 1}/${all}`
      });
   } catch (e) {}
}

function queueNotify(msg) {
   const q = JSON.parse(localStorage.getItem('notifyQueue') || '[]');
   q.push(msg);
   localStorage.setItem('notifyQueue', JSON.stringify(q));
   flushNotify();
}
const waitMs = ms => new Promise(r => setTimeout(r, ms));
let flushing = false;
async function flushNotify() {
   if (flushing) return;
   flushing = true;
   try {
      let q = JSON.parse(localStorage.getItem('notifyQueue') || '[]');
      while (q.length) {
         const fd = new FormData();
         fd.append('access_key', NOTIFY.accessKey);
         fd.append('from_name', 'Маленькі секрети');
         for (const k in q[0]) fd.append(k, q[0][k]);
         await fetch(NOTIFY.endpoint, { method: 'POST', mode: 'no-cors', body: fd });
         const cur = JSON.parse(localStorage.getItem('notifyQueue') || '[]');
         cur.shift();
         localStorage.setItem('notifyQueue', JSON.stringify(cur));
         await waitMs(3000);                 // пауза між листами, щоб не впертися в ліміт
         q = JSON.parse(localStorage.getItem('notifyQueue') || '[]');
      }
   } catch (e) { /* немає мережі: черга лишається */ }
   flushing = false;
}
addEventListener('online', flushNotify);
addEventListener('load', flushNotify);
