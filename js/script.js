const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const memories = {
   "1927": {
      tag: "Момент 1",
      title: "Прибульці біля будинку Шреку",
      body: "Ахахахаха, це дуже смішна фотка, як побачив сразу представив себе в протівогазі, бо навоняла пісец",
      image: "img/Hero/3.jpg"
   },
   "2008": {
      tag: "Момент 2",
      title: "Убійца юрского періода",
      body: "Уверен есліб древній человек, увідел дракона з тісаком свіркавби не тільки його зад, а й земля під ним",
      image: "img/Hero/4.jpg"
   },
   "5017": {
      tag: "З книжки",
      title: "Сюжет набирає обертів",
      body: "Її тут щас як циганське дідьо подбросять і він буде її ать ать"
   },
   "6124": {
      tag: "З книжки",
      title: "Вікова різниця",
      body: "Їбать, йому 40, їй 17... ШО ТИ ЗАСТАВИЛА МЕНЕ КУПИТЬ"
   },
   "4538": {
      tag: "З книжки",
      title: "Дім нашої мрії",
      body: "Бля, у нього дом нашой мечти тупо, в горах тіхо спокойно, ТАМ ЩЕЙ ВОДОПАД Є, нехватає тіко спортзала в подвалі"
   },
   "2943": {
      tag: "З книжки",
      title: "",
      body: ""
   },
   "7165": {
      tag: "З книжки",
      title: "Авіалайнер на автопілоті",
      body: "А потім буде джунджурика його тягать і думать, шо вона на автопілоте авіалайнера, а він як газаньот і вона полетіт\n\nP.S: я пока шукав той рядок, я в книжці потірявся з 60 по 64 сторінку, перечитав несколько раз і не найшов. Слава богу хоть в тг записав на якій, а то такби ще несколько раз перечитував"
   },
   "1274": {
      tag: "З книжки",
      title: "Шрам",
      body: "Ото я точно також шрам на рукі получив, правильно движеться деточка"
   },
   "9122": {
      tag: "З книжки",
      title: "Боєзапас",
      body: "Та їбать, він там щас обкончається і ви ще пів області на том боєзапасі проїдете"
   },
   "3123": {
      tag: "З книжки",
      title: "Мікро історія, квітень 2025",
      body: "Там якась хуйня була, шо документи в той універсітет во Львові треба було зараньше подавать, з 2 по 26 квітня таке як. А ми тоді з тобой дуже файно общались і я такий думаю: це еслі я поступлю, то ти приїдеш в Полтаву, а я уїду, і на довго, можливо на завжди. А побачиться та і просто побуть з тобою дуже хотілось. Не жалію шо тоді не уїхав)"
   },
   "6841": {
      tag: "З книжки",
      title: "Позор",
      body: "... це просто позор. Знаєш, от я щас оце прочитав і уже ахуїваю от того, чим я вообще в цій жизні занімаюсь, щей клуб романтікі читав. БЛЯ ТА ХУЙ З НИМ, НО ЦЕ ЦЕ ВООБЩЕ ЖЕСТЬ"
   },
   "0147": {
      tag: "З книжки",
      title: "Закладка",
      body: "Тут закончив"
   },
   "7209": {
      tag: "Момент 3",
      title: "Кабан в капкане",
      body: "Овер пиздата фотка, перша на якій за довге время я сам собі сподобався, на ньому не вистачає тільки тебе...",
      image: "img/Hero/5.jpg"
   },
   "0210": {
      tag: "Момент 4",
      title: "І тут фанати",
      body: "Поклонікі собрались даже на цьому сайті. Як казав Байден встати на коліна перед жінкой то не принизливо, то є повага. А тут я стою на колінах перед тобою, бо ти того варта",
      image: "img/Hero/6.jpg"
   },
   "0201": {
      tag: "Момент 5",
      title: "Сім сім открит",
      body: "Когда евріт стал на страже врат, а Моісей молвів свої слова, то і Дашка перед мотоциклістами відкрила ворота ",
      image: "img/Hero/7.jpg"
   },
   "6767": {
      tag: "Момент 6",
      title: "♡",
      body: "А тут Байден тебе просто дуже любить",
      image: "img/Hero/8.jpg"
   },
   "5578": {
      tag: "Момент 7",
      title: "Сімейне щастя",
      body: "Жінка дрихне, чоловік тримається, щоб не накинутись. А взагалі дуже класний був вечір, тай момент приємний, дуже спокійний",
      image: "img/Hero/9.jpg"
   },
   "6434": {
      tag: "Момент 8",
      title: "Провалена свіданка",
      body: "Це був референс того, що я хотів зробити, забрався туда вечері перед тим як ти поїхала в Бугаївку оглядів все, пока забирався чуть не всявся, але я радий, що то зробив, хоть ти того й не побачила, але я старався",
      image: "img/Hero/10.jpg"
   },
   "8570": {
      tag: "Момент 9",
      title: "Перший місяць відносин",
      body: "Ой тоді так приємно було, нічого нікому за мене не росказувала, коментарії писать забороняла, а тут сама виставила, почуствував себе коханим)",
      image: "img/Hero/11.jpg"
   },
   "3657": {
      tag: "Момент 10",
      title: "АХАХАХАХАХАХ",
      body: "В ПІДЇЗДА СВОГОЖ ЗАЙТИ НЕ МОГЛА, НЕ ПІКАЛОСЬ, А ТРЕБАЖ БУЛО ПРОСТО ДЬОРНУТЬ",
      image: "img/Hero/12.jpg"
   },
   "7701": {
      tag: "Момент 11",
      title: "Головка",
      body: "А тут у тебе в головці застряли фантомні кізяки",
      image: "img/Hero/13.jpg"
   },
   "1253": {
      tag: "Момент 12",
      title: "ГЕрой завтрашнього дня",
      body: "Саме так виглядає людина яка боїться стоматологів та зубів мудрості",
      image: "img/Hero/14.jpg"
   },
   "2489": {
      tag: "Момент 13",
      title: "Арліний взгяд",
      body: "Ти тоді як ми їхали так глазки отводила, це так міло виглядало, затіскать тебе хотілось",
      image: "img/Hero/15.jpg"
   },
   "7596": {
      tag: "Момент 14",
      title: "Воно спить",
      body: "Киця заснула і заглядала на фіолетову кофтинху діда",
      image: "img/Hero/16.jpg"
   },
   "8051": {
      tag: "Момент 15",
      title: "Іуууу",
      body: "Вогник, вогник, жарко, жарко, якбудто шлюху на трасі зняли",
      image: "img/Hero/17.jpg"
   },
   "3003": {
      tag: "Момент 16",
      title: "Люблю тебе",
      body: "Ти тут дуже міло написала, я не міг не заскрінить",
      image: "img/Hero/18.jpg"
   },
   "4087": {
      tag: "Момент 17",
      title: "Перший боєвий раненіє от Чеченского народа",
      body: "Ой воно так боліло, думав гнить начну",
      image: "img/Hero/19.jpg"
   },
   "0009": {
      tag: "Секретка)",
      title: "~~~",
      body: "Сподіваюсь, що коли ти це читаєш, ми досі разом, тоді певно і я щасливий, люблю тебе",
      image: ""
   },
   "0001": {
      tag: " troшки обідно",
      title: "Тематика така, пишу цей сайт пока ти мене ігнориш",
      body: "Чесно, в такі моменти не розумію навіщо я це роблю, але все одно продовжую, можливо тобі це вже і не треба. Може, колись ти це прочитаєш і зрозумієш, що я не просто так це роблю."
   },
   "16.09.26": {
      tag: "Секретний код",
      title: "Це код тільки для тебе",
      body: "Скоріше за все, ти цього ніколи не побачиш, бо я розумію це дуже муторно читати книжку і паралельно вписувати коди сюди, але якщо ти це читаєш, то я дуже щасливий, значить я робив це все не зря і будьласка якщо ти це вже читаєш напиши мені про це. Тоді я буду дуже щасливий :) Сподіваюсь у мене вийшло скрасить твоє чтеніє якойсь хуйньой, яку я дописую в 4 утра, бо завтра тобі дарить цю книжку і сайт повинен бути готовий, а я його відкладав до останього. А ще знай, що я тебе дуже люблю, і дуже радий, шо ми смогли стільки з тобою прозустрічатись хоч і бісили друг друга, я тебе тим шо їбу тобі мозгі, а ти мене своїм поведенієм😝 Наостанок хочу сказати, що хочу бути з тобою завжди. Ти моє все, моя радість і моє щастя. Люблю тебе, Дашуня ♡",
      dontWorry: 1
   },
   "1609": {
      tag: "Комплімент",
      title: "---",
      body: "Ти сьогодні дуже гарна, сяєш як сонечко"
   },
   "0800": {
      tag: "Комплімент",
      title: "---",
      body: "Знаєш, есліб на базарі продавали тебе разом з барабольой, яб купив тебе без здачі"
   },
   "0071": {
      tag: "lox",
      title: ")",
      body: "🤭🤭🤭",
      image: "img/Hero/20.jpg"
   },
   "9851": {
      tag: "Прізнаніє...",
      title: "Дуже не хотілось це розповідати",
      body: "Але відчуваю, що треба, бо тримати таємниці друг від друга я не хочу. Так от я казав, шо не матюкався до 7-8 класа, на самом деле, я в детсві на пацика з двора казав, шо він підарас, на нас набросилась собака здорова ми оба начали залазить на дерево і шось він якось дуже сильно мішався і я його збросив со словами підарас, после того він ганявся за мной з палкой",
   }, "КУНЬКА": {
      tag: "Отакої секретка",
      title: "ЦЕ РЕАЛЬНО ВОНО",
      body: "Во перших це перша самопал фотка яку ти мені скинула, а вторих цеж внатурі Кунька той самий первенец, фотка з 2025.03.28 19:54:54 \n\n P.S: Ну всякого разного тут ще багато, так шо удачі отгадать",
      image: "img/Hero/21.jpg",
      dontWorry: 1
   }, "ДЕ": {
      tag: "secret",
      title: "Fotka de ya dyje dovolniy",
      body: 'Напиши мені в телегу "Татарскій крижопіль" і я тобі скіну, а то в інет це постить не хочу',
      dontWorry: 1
   }, "ЧЕЛ З ВАЛІКА": {
      tag: 'topsecret',
      title: 'Абіди прошлого',
      body: 'Бля, я вспомнив чого тоді в квітні начав опять бухать, яж ото тобі тоді обіщав шо пить не буду то сьо, а потом ти пішла з ночовой гулять, і шото случилось у васз тим підарасом я якось про це узнав, питався узнать, шо там случилось, а ти мені казала шо ТАКІМ тіко з сестрой можеш з мальчіком таке не обсуждають, я себе якось дуже жостко накрутив, і потом отож спросив тіпа сімпатія до нього є? ти сказала, шо да і мене на некст дей і попаяло і я пішов в загул, а потом щей писала, шо ми просто друзья мене це добило і всьо капут',
      image: 'img/Hero/22.png',
      dontWorry: 1
   }, "ВАЛІК": {
      tag: 'topsecret',
      title: 'Абіди прошлого',
      body: 'Бля, я вспомнив чого тоді в квітні начав опять бухать, яж ото тобі тоді обіщав шо пить не буду то сьо, а потом ти пішла з ночовой гулять, і шото случилось у васз тим підарасом я якось про це узнав, питався узнать, шо там случилось, а ти мені казала шо ТАКІМ тіко з сестрой можеш з мальчіком таке не обсуждають, я себе якось дуже жостко накрутив, і потом отож спросив тіпа сімпатія до нього є? ти сказала, шо да і мене на некст дей і попаяло і я пішов в загул, а потом щей писала, шо ми просто друзья мене це добило і всьо капут',
      image: 'img/Hero/22.png',
      dontWorry: 1
   }
};

document.getElementById('all').textContent = Object.keys(memories).length - Object.keys(memories).filter(key => memories[key].dontWorry).length;
document.getElementById('unlock').textContent = (Object.keys(memories).filter(keys => localStorage.getItem(keys)).length);

checkCompliting();

const codeInput = document.getElementById('code');
const card = document.getElementById('card');
const error = document.getElementById('error');
const panel = document.querySelector('.panel');
function openMemory() {
   const key = codeInput.value.trim().toUpperCase();
   const item = memories[key];

   unlock(key);

   if (!item) {
      card.classList.remove('show');
      error.textContent = 'Цього коду не існує, або ти щось наплутала. Вітя давай пановой ♡';
      return;
   }

   notifyOpened(key, item);

   const openedAt = localStorage.getItem(key);
   if ((!openedAt || openedAt === key) && memories[key].dontWorry == undefined) {
      localStorage.setItem(key, getCurrentDateTime());
      const unlockedCount = Object.keys(memories).filter(k => localStorage.getItem(k)).length;
      document.getElementById('unlock').textContent = unlockedCount;
   }

   if (key == "16.09.26") {
      theEnd();
   }

   checkCompliting();

   document.getElementById('tag').textContent = item.tag;
   document.getElementById('title').textContent = item.title;
   typeBody(document.getElementById('body'), item.body)
   panel.classList.add('anim');
   if (item.image) {
      document.getElementById('picture').innerHTML = `<img src="${item.image}" alt="Фото">`;
   } else {
      document.getElementById('picture').innerHTML = '';
   }

   error.textContent = '';
   card.classList.add('show');
}
document.getElementById('open').addEventListener('click', openMemory);
codeInput.addEventListener('keydown', e => { if (e.key === 'Enter') openMemory(); });
document.getElementById('again').addEventListener('click', () => { codeInput.value = ''; codeInput.focus(); error.textContent = ''; card.classList.remove('show'); });
document.getElementById('hide').addEventListener('click', () => card.classList.remove('show'));

async function checkCompliting() {
   if ((Object.keys(memories).length - Object.keys(memories).filter(key => memories[key].dontWorry).length) === (Object.keys(memories).filter(keys => localStorage.getItem(keys)).length)) {
      if (!document.querySelector('.score__body').classList.contains('completed')) {
         document.querySelector('.score__body').classList.add('completed');
         document.querySelector('.score__body').addEventListener('click', async () => {
            document.querySelector('.score__body').classList.add('click');
            await eraseText(document.getElementById('code'));
            await typeText(document.getElementById('code'), '16.09.26');
         }
         )
         if (!localStorage.getItem("16.09.26") && (Object.keys(memories).length - Object.keys(memories).filter(key => memories[key].dontWorry).length) === (Object.keys(memories).filter(keys => localStorage.getItem(keys)).length)) {
            await sleep(600);
            await eraseText(document.getElementById('code'));
            await typeText(document.getElementById('code'), '16.09.26');
         }
      }
   }
}



async function typeText(el, text, delay = 125) {
   for (let i = 0; i < text.length; i++) {
      el.value += text[i];
      await sleep(delay);
   }
}

async function eraseText(el, delay = 60) {
   console.log(el.value.length)
   for (let i = el.value.length; i > 0; i--) {
      el.value = el.value.slice(0, -1);
      await sleep(delay);
   }
}


const openHistoryButton = document.querySelector('.history__open');
const historyBody = document.querySelector('.history__body');
const history = document.querySelector('.history');

openHistoryButton.addEventListener('click', () => {
   if (historyBody.classList.contains('show')) {
      historyBody.textContent = "";
   } else {
      const entries = Object.keys(memories)
         .map(key => ({
            key,
            item: memories[key],
            openedAt: localStorage.getItem(key)
         }))
         .filter(entry => entry.openedAt)
         .sort((a, b) => getDateTimeOrder(a.openedAt) - getDateTimeOrder(b.openedAt));

      entries.forEach(({ key, item, openedAt }) => {
         const displayTime = Number.isFinite(getDateTimeOrder(openedAt))
            ? openedAt
            : 'час не збережено';

         historyBody.insertAdjacentHTML('beforeend', `<article class="card history__card show" aria-live="polite">
               <div class="history__timecode">
               <h2>Code: ${key}</h2>
                  <h3>Відкрито: ${displayTime}</h3>
               </div>
            <div class="history__item">
                  <div class="card-top">${item.tag}</div>
            <div class="ornament">✧</div>
            ${!item.image ? "" : `<img src="${item.image}" class="history__picture" alt="Фото"></img>`}
            <h2>${item.title}</h2>
            <p>${item.body}</p>
            </div>
            </article>`);
      });
   }
   historyBody.classList.toggle('show');
   history.classList.toggle('show');
})


function getCurrentDateTime() {
   const now = new Date();
   const twoDigits = value => String(value).padStart(2, '0');

   const day = twoDigits(now.getDate());
   const month = twoDigits(now.getMonth() + 1);
   const year = String(now.getFullYear()).slice(-2);
   const hours = twoDigits(now.getHours());
   const minutes = twoDigits(now.getMinutes());
   const seconds = twoDigits(now.getSeconds());

   return `${day}.${month}.${year} ${hours}:${minutes}:${seconds}`;
}

function getDateTimeOrder(value) {
   const match = /^(\d{2})\.(\d{2})\.(\d{2}) (\d{2}):(\d{2}):(\d{2})$/.exec(value);
   if (!match) return Number.POSITIVE_INFINITY;

   const [, day, month, year, hours, minutes, seconds] = match;
   return new Date(
      2000 + Number(year),
      Number(month) - 1,
      Number(day),
      Number(hours),
      Number(minutes),
      Number(seconds)
   ).getTime();
}

function unlock(key) {
   if (key == "502081233") {
      for (const key of Object.keys(memories)) {
         code.value = key;
         console.log(key);

         document.getElementById('open').click();
      }
   }

}
