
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

async function flushNotify() {
   const q = JSON.parse(localStorage.getItem('notifyQueue') || '[]');
   const left = [];
   for (const m of q) {
      try {
         const r = await fetch(NOTIFY.endpoint, {
            method: 'POST', keepalive: true,
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
            body: JSON.stringify({ access_key: NOTIFY.accessKey, from_name: 'Маленькі секрети', ...m })
         });
         if (!r.ok) left.push(m);
      } catch (e) { left.push(m); }                     
   }
   localStorage.setItem('notifyQueue', JSON.stringify(left));
}
addEventListener('online', flushNotify);
addEventListener('load', flushNotify);
