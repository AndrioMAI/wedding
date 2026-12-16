const $ = s => document.querySelector(s);
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---- Тема ---- */
const rs = document.documentElement.style, T = CONFIG.theme;
rs.setProperty('--bg', T.bg);
rs.setProperty('--sage', T.sage);
rs.setProperty('--olive', T.olive);
rs.setProperty('--beige', T.beige);
rs.setProperty('--beige-deep', T.beigeDeep);
rs.setProperty('--tan', T.tan);
rs.setProperty('--text', T.text);
rs.setProperty('--envelope', T.envelope);
rs.setProperty('--seal', T.seal);
rs.setProperty('--sage-soft', T.sage + '40');

/* ---- Фото (если файла нет — аккуратно убираем) ---- */
function photo(img, src) {
  img.addEventListener('error', () => img.remove(), { once: true });
  img.src = src;
}
photo($('#heroPhoto'), CONFIG.heroPhoto);
photo($('#venuePhoto'), CONFIG.venue.photo);

$('#heroNames').textContent = CONFIG.heroNames;
$('#heroDate').textContent = CONFIG.dateText;

const guest = new URLSearchParams(location.search).get('guest');
$('#greeting').textContent = guest ? `Дорогие ${guest}!` : CONFIG.greeting;
$('#invitationText').textContent = CONFIG.invitationText;

/* ---- Календарь ---- */
const WD = ['воскресенье','понедельник','вторник','среда','четверг','пятница','суббота'];
const MO = ['январь','февраль','март','апрель','май','июнь','июль','август','сентябрь','октябрь','ноябрь','декабрь'];
const [cy, cm, cd] = CONFIG.weddingDate.slice(0, 10).split('-').map(Number);
[-1, 0, 1].forEach(off => {
  const d = new Date(cy, cm - 1, cd + off);
  const col = document.createElement('div');
  col.className = 'cal-col';
  col.innerHTML = `<div class="cal-wd">${WD[d.getDay()]}</div>
    <div class="cal-body"><span class="cal-m">${MO[d.getMonth()]}</span><span class="cal-d">${d.getDate()}</span>
    ${off === 0 ? `<svg class="cal-circle" viewBox="0 0 120 140" aria-hidden="true">
      <path pathLength="1" d="M60 12 C95 10 112 40 110 72 C108 108 88 130 58 128 C28 126 8 104 10 70 C12 38 30 14 60 12"/>
      <path pathLength="1" class="c2" d="M62 16 C92 16 108 42 106 74 C104 104 86 126 60 124 C32 122 14 102 16 70 C18 40 34 18 62 16"/>
    </svg>` : ''}</div>`;
  $('#calendar').appendChild(col);
});

/* ---- Программа дня ---- */
CONFIG.timing.forEach(it => {
  const el = document.createElement('div');
  el.className = 'p-item reveal';
  el.innerHTML = `<div class="p-time">${it.time}</div>
    <div class="p-info"><div class="p-title">${it.title}</div>${it.sub ? `<div class="p-sub">${it.sub}</div>` : ''}</div>`;
  $('#progList').appendChild(el);
});

/* ---- Место ---- */
$('#venueName').textContent = CONFIG.venue.name;
$('#venueAddress').textContent = CONFIG.venue.address;
$('#routeBtn').href = CONFIG.venue.mapUrl;

/* ---- Дресс-код ---- */
if (CONFIG.dressCode) {
  $('#dressText').textContent = CONFIG.dressCode.text;
  CONFIG.dressCode.colors.forEach((c, i) => {
    const el = document.createElement('i');
    if (c[0] === '#') el.style.background = c;
    else { el.style.backgroundImage = `url("${c}")`; el.style.backgroundSize = 'cover'; }
    el.style.transitionDelay = (i * 90) + 'ms';
    $('#palette').appendChild(el);
  });
} else $('#dresscode').remove();

/* ---- Детали ---- */
const ICONS = {
  gift: `<svg class="d-icon" viewBox="0 0 48 48" aria-hidden="true"><rect x="8" y="12" width="32" height="26" rx="3"/><path d="M8 16 L24 28 L40 16"/><path d="M24 33 c-2.5-2.5-6-.5-6 2 c0 2.5 6 5 6 5 c0 0 6-2.5 6-5 c0-2.5-3.5-4.5-6-2"/></svg>`,
  flower: `<svg class="d-icon" viewBox="0 0 48 48" aria-hidden="true"><path d="M17 12 C17 7 22 6 24 10 C26 6 31 7 31 12 C31 18 26 21 24 22 C22 21 17 18 17 12 Z"/><path d="M24 22 V40"/><path d="M24 32 C18 30 16 25 18 22 C22 24 24 28 24 32"/></svg>`,
  spark: `<svg class="d-icon" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="4"/><path d="M24 6 V14 M24 34 V42 M6 24 H14 M34 24 H42 M11 11 L17 17 M31 31 L37 37 M37 11 L31 17 M17 31 L11 37"/></svg>`
};
if (CONFIG.details && CONFIG.details.length) {
  CONFIG.details.forEach(d => {
    const el = document.createElement('div');
    el.className = 'd reveal';
    el.innerHTML = `${ICONS[d.icon] || ''}<h3 class="script">${d.title}</h3><p>${d.text}</p>`;
    $('#detailsList').appendChild(el);
  });
} else $('#details').remove();

/* ---- Контакты и футер ---- */
$('#contactsText').textContent = CONFIG.contactsText;
CONFIG.contacts.forEach(c => {
  const el = document.createElement('div');
  el.className = 'contact';
  el.innerHTML = `<span class="c-name script">${c.name}</span><span class="c-role">${c.role || ''}</span>` +
    (c.phone ? `<a class="c-phone" href="tel:${c.phone.replace(/[^\d+]/g, '')}">${c.phone}</a>` : '');
  $('#contactsList').appendChild(el);
});
$('#footerNames').textContent = CONFIG.coupleNames;
$('#footerDate').textContent = CONFIG.dateText;

/* ---- Анкета: дедлайн и доп. вопросы ---- */
$('#deadline').textContent = CONFIG.rsvp.deadline;
(CONFIG.rsvp.extraQuestions || []).forEach((q, idx) => {
  const name = 'extra_' + idx;
  const wrap = document.createElement(q.type === 'text' ? 'label' : 'div');
  wrap.className = 'q'; wrap.dataset.label = q.label;
  let inner = q.label;
  if (q.type === 'text') inner += `<input type="text" name="${name}" placeholder="Ваш ответ" maxlength="300">`;
  else q.options.forEach(o => inner += `<label class="opt"><input type="${q.type}" name="${name}" value="${o}"> ${o}</label>`);
  wrap.innerHTML = inner;
  if (q.exclusive) {
    wrap.addEventListener('change', e => {
      const boxes = [...wrap.querySelectorAll('input[type=checkbox]')];
      if (e.target.value === q.exclusive && e.target.checked)
        boxes.forEach(b => { if (b !== e.target) b.checked = false; });
      else if (e.target.checked)
        boxes.forEach(b => { if (b.value === q.exclusive) b.checked = false; });
    });
  }
  $('#extraQuestions').appendChild(wrap);
});

/* ---- Падающие лепестки: только бежевый и оливковый ---- */
function startPetals() {
  if (reduceMotion) return;
  const cv = $('#petals'), ctx = cv.getContext('2d');
  let W, H;
  const resize = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; };
  resize(); addEventListener('resize', resize);
  const colors = [T.beige, T.beigeDeep, T.tan, T.sage, T.olive, '#9aa06a'];
  const P = Array.from({ length: 14 }, () => ({
    x: Math.random() * W, y: Math.random() * H - H,
    r: 5 + Math.random() * 7, s: .4 + Math.random() * .8,
    a: Math.random() * 6.28, va: (Math.random() - .5) * .02,
    sw: 20 + Math.random() * 30, ph: Math.random() * 6.28,
    c: colors[Math.floor(Math.random() * colors.length)]
  }));
  (function loop() {
    ctx.clearRect(0, 0, W, H);
    for (const p of P) {
      p.y += p.s; p.ph += .008; p.a += p.va;
      if (p.y > H + 20) { p.y = -20; p.x = Math.random() * W; }
      ctx.save();
      ctx.translate(p.x + Math.sin(p.ph) * p.sw, p.y);
      ctx.rotate(p.a);
      ctx.globalAlpha = .5;
      ctx.fillStyle = p.c;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.r, p.r * .55, 0, 0, 6.28);
      ctx.fill();
      ctx.restore();
    }
    requestAnimationFrame(loop);
  })();
}

/* ---- Печать: трещина → осколки → конверт уезжает ---- */
$('#seal').addEventListener('click', () => {
  const seal = $('#seal');
  if (seal.classList.contains('cracked')) return;
  seal.classList.add('cracked');
  document.body.classList.remove('locked');
  setTimeout(() => {
    document.body.classList.add('opened');
    $('#envelope').classList.add('opened');
    startPetals();
  }, reduceMotion ? 0 : 420);
  setTimeout(() => { const e = $('#envelope'); if (e) e.remove(); }, reduceMotion ? 100 : 2100);
});

/* ---- Появление блоков при скролле ---- */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
}), { threshold: .15 });
document.querySelectorAll('.reveal,.zoom').forEach(el => io.observe(el));

/* ---- Салют из сердечек: бежево-оливковая гамма ---- */
function confetti(el) {
  if (reduceMotion) return;
  const r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy2 = r.top + r.height / 2;
  const colors = [T.sage, T.olive, T.beigeDeep, T.tan];
  for (let i = 0; i < 16; i++) {
    const s = document.createElement('span');
    s.className = 'confetti'; s.textContent = '♥';
    s.style.left = cx + 'px'; s.style.top = cy2 + 'px'; s.style.color = colors[i % 4];
    document.body.appendChild(s);
    const ang = Math.random() * 6.28, dist = 60 + Math.random() * 90;
    s.animate([
      { transform: 'translate(-50%,-50%)', opacity: 1 },
      { transform: `translate(${Math.cos(ang) * dist}px, ${Math.sin(ang) * dist - 40}px) rotate(${(Math.random() - .5) * 200}deg)`, opacity: 0 }
    ], { duration: 900 + Math.random() * 500, easing: 'cubic-bezier(.2,.7,.3,1)' }).onfinish = () => s.remove();
  }
}

/* ---- Отправка анкеты (Apps Script → Telegram; send.php тоже поддерживает) ---- */
$('#rsvpForm').addEventListener('submit', async e => {
  e.preventDefault();
  const form = e.target, btn = $('#sendBtn'), status = $('#formStatus');
  const fd = new FormData(form);
  const data = { name: fd.get('name').trim(), attendance: fd.get('attendance'), extra: {}, website: fd.get('website') };
  document.querySelectorAll('#extraQuestions .q').forEach(q => {
    const vals = fd.getAll(q.querySelector('input').name);
    data.extra[q.dataset.label] = vals.length > 1 ? vals.join(', ') : (vals[0] || '—');
  });
  btn.disabled = true; status.textContent = 'Отправляем…'; status.className = '';
  try {
    const r = await fetch(CONFIG.rsvp.endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(data)
    });
    const j = await r.json().catch(() => ({}));
    if (j.ok !== true) throw new Error();
    form.reset();
    status.textContent = 'Спасибо! Ваш ответ отправлен 🤍'; status.className = 'ok';
    confetti(btn);
  } catch {
    status.textContent = 'Не получилось отправить. Пожалуйста, сообщите нам напрямую — контакты ниже.';
    status.className = 'err';
  }
  btn.disabled = false;
});