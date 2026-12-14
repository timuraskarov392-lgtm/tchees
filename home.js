(() => {
  const A = ['♞\uFE0E', '🦁', '🐯', '🐺', '🦊', '🐼', '🐸', '🦅', '🐲', '👑'];
  const el = (tag, cls, text) => { const e = document.createElement(tag); e.className = cls || ''; if (text !== undefined) e.textContent = text; return e; };
  const btn = (cls, text, fn) => { const b = el('button', cls, text); b.onclick = fn; return b; };
  document.head.append(el('style', '', `#menu .pl,#menu .sec,#tmb,body>nav:not(#nv){display:none!important}
  .bn{border-radius:14px;padding:18px;margin:12px 0;background:linear-gradient(120deg,#12324a,#1d5c4a);text-align:left;font:700 22px system-ui;color:#fff}
  .bn button,#hv .go{display:block;margin-top:10px;border:0;border-radius:10px;padding:10px 22px;background:#81b64c;color:#fff;font:700 16px system-ui}
  #nv button{white-space:pre-line}.gift{width:100%;margin-top:12px;padding:15px;border:0;border-radius:14px;background:linear-gradient(#ffe9a3,#d4a82f);color:#2a1d00;font:700 16px system-ui}.gift:disabled{background:#45423e;color:#bbb}
  .st{display:flex;gap:8px;margin-top:12px}.st div{flex:1;background:#262421;border-radius:14px;padding:10px;text-align:center;color:#fff;font-size:12px}.st b{display:block;font-size:22px;color:#81b64c}#rt>div{flex:1}
  #hv .hero{display:flex;align-items:center;gap:14px;padding:16px;border-radius:16px;background:linear-gradient(120deg,#12324a,#1d5c4a);border:1px solid #e6c15a;color:#fff}#hv .hero img{width:84px;height:84px;border-radius:18px}#hv .hero b{display:block;font-size:28px}
  #hv .mi{display:flex;align-items:center;gap:14px;width:100%;margin:12px 0;padding:14px;border:0;border-radius:16px;background:#262421;color:#fff;font:700 17px system-ui;text-align:left}
  #hv .mi i{width:48px;height:48px;line-height:48px;border-radius:12px;text-align:center;font-size:24px;font-style:normal;flex:none}#hv .mi span{flex:1}#hv .mi small{display:block;font-weight:400;font-size:13px;opacity:.65}#hv .mi em{font-size:28px;font-style:normal;color:#81b64c}#hv{max-width:520px;margin:auto;padding:12px 12px 100px;text-align:left}#hv[hidden]{display:none}
  .card{background:#45423e;border-radius:12px;padding:12px;margin:10px 0;color:#fff}
  #pz{display:grid;grid-template-columns:repeat(8,1fr);container-type:inline-size}#pz button{border:0;padding:0;aspect-ratio:1;min-width:0;font:9.5cqw/1 'Segoe UI Symbol',serif}#pz button.s{box-shadow:inset 0 0 0 4px #f2c94c}`));
  document.getElementById('tmb').querySelectorAll('select').forEach(x => { const l = el('label', '', 'Время на ход с ботом'); l.append(x); $('set').append(l); });
  const banner = (title, label, fn) => { const d = el('div', 'bn', title); d.append(btn('', label, fn)); return d; };
  $('rt').before(banner('♟\uFE0E Задачи: мат в 1 ход', 'Решить!', () => open(1)));
  const hv = el('div'); hv.id = 'hv'; hv.hidden = true; $('menu').after(hv);
  const nv = el('nav'); nv.id = 'nv'; document.body.append(nv);
  ['♟\uFE0E\nГлавная', '🧩\nЗадачи', '🎓\nУчёба', '👥\nИгроки', '☰\nЕщё'].forEach((t, i) => nv.append(btn(i ? '' : 'on', t, () => open(i))));
  for (const id of ['av', 'stb']) $(id).addEventListener('click', () => (hv.hidden = true));
  const avatar = () => ($('av').textContent = A[localStorage.av || 0]);
  function open(i) {
    tab(''); hv.hidden = !i; $('menu').hidden = !!i; hv.replaceChildren();
    [...nv.children].forEach((b, k) => b.classList.toggle('on', k === i));
    if (i === 1) puzzle(0);
    if (i === 2) for (const [t, d] of [['Цель игры', 'Поставить мат: напасть на короля так, чтобы он не мог спастись.'], ['Начало партии', 'Займите центр пешками, выведите коней и слонов, сделайте рокировку.'], ['Вилка', 'Одна фигура нападает сразу на две. Чаще всего это делает конь.'], ['Связка', 'Фигура не может уйти, потому что за ней стоит более ценная.']]) { const c = el('div', 'card'); c.append(el('b', '', t), el('p', '', d)); hv.append(c); }
    if (i === 3) { hv.append(el('h2', '', 'Рейтинг игроков')); window.Ranks?.board(hv); }
    if (i === 4) {
      const hero = el('div', 'hero'), img = el('img'), name = el('div');
      img.src = document.querySelector('#set .hero img')?.src || 'icon-192.png'; img.alt = 'Tchees'; name.append(el('b', '', 'Tchees'), 'Ещё'); hero.append(img, name);
      const item = (icon, color, title, text, fn) => { const b = btn('mi', '', fn), ic = el('i', '', icon), t = el('span', '', title); ic.style.background = color; t.append(el('small', '', text)); b.append(ic, t, el('em', '', '›')); return b; };
      const go = t => { hv.hidden = true; tab(t); };
      const gift = el('button', 'gift');
      const paint = () => { const got = TP.claimed(); gift.textContent = got ? '✅ Бонус получен. Приходите завтра' : '🎁 Забрать ежедневный бонус +20 Tcoins'; gift.disabled = got; };
      gift.onclick = () => { TP.bonus(); paint(); }; paint();
      let games = []; try { games = JSON.parse(localStorage.games) || []; } catch {}
      const wins = games.filter(g => g.res === 'w').length, first = games.findIndex(g => g.res !== 'w'), stats = el('div', 'st');
      for (const [v, t] of [[games.length, 'Партий'], [(games.length ? Math.round(100 * wins / games.length) : 0) + '%', 'Побед'], ['🔥 ' + (first < 0 ? games.length : first), 'Серия']]) { const c = el('div', '', t); c.prepend(el('b', '', v)); stats.append(c); }
      let id = ''; try { id = JSON.parse(atob(localStorage.profile.split('.')[0].replace(/-/g, '+').replace(/_/g, '/'))).id || ''; } catch {}
      const copy = item('🆔', '#7d5ba6', 'Мой ID: ' + (id || '…'), 'Нажмите, чтобы скопировать', () => { if (id) navigator.clipboard?.writeText(String(id)).then(() => (copy.querySelector('small').textContent = 'Скопировано ✓')); });
      const share = item('📤', '#2f8f9d', 'Позвать друзей', 'Отправить ссылку на игру', () => { const url = location.origin + location.pathname; if (navigator.share) navigator.share({ title: 'Tchees', text: 'Сыграй со мной в шахматы', url }).catch(() => {}); else navigator.clipboard?.writeText(url).then(() => (share.querySelector('small').textContent = 'Ссылка скопирована ✓')); });
      const tips = ['Сначала выводите коней и слонов, потом ферзя.', 'Сделайте рокировку пораньше: королю будет безопаснее.', 'Перед ходом проверьте, что соперник может забрать.', 'Ладьи сильнее всего на открытых линиях.', 'В конце партии король становится активной фигурой.'];
      const tip = el('div', 'card'); tip.append(el('b', '', '💡 Совет дня'), el('p', '', tips[new Date().getDate() % tips.length]));
      hv.append(hero, gift, stats,
        item('👤', '#4a7fb5', 'Профиль и аватарка', 'Ник, звание и медали', () => $('av').click()),
        item('🛒', '#b38b2d', 'Магазин досок', 'Новые цвета за Tcoins', () => go('shop')),
        item('⚙\uFE0E', '#5d9948', 'Настройки', 'Сложность, звук и история партий', () => go('set')),
        copy, share, tip);
    }
  }
  const P = [[[101, 85], [20, 52], [102, 70]], [[100, 68], [20, 52], [117, 66], [1, 34], [115, 55], [6, 37]], [[100, 68], [21, 37], [99, 67], [22, 54]]];
  function puzzle(n) {
    let sel = null;
    const load = () => { reset(); for (const [f, t] of P[n]) play([f, t, 0]); };
    const back = () => { reset(); moves.forEach(play); };
    const bd = el('div'), msg = el('p', '', `Задача ${n + 1} из 3. Мат в 1 ход, ходят ${P[n].length % 2 ? 'чёрные' : 'белые'}.`); bd.id = 'pz';
    hv.replaceChildren(el('h2', '', 'Задачи'), msg, bd, btn('go', 'Следующая', () => puzzle((n + 1) % 3)));
    load();
    const draw = () => bd.replaceChildren(...Array.from({ length: 64 }, (_, i) => {
      const s = (i >> 3) * 16 + (i & 7), p = B[s], b = btn(((i >> 3) + i) & 1 ? 'd' : '', '', () => {
        load();
        const m = legal().find(m => m.f === sel && m.t === s);
        if (m) { make(m); const mate = check() && !legal().length; if (mate) { msg.textContent = 'Верно, мат!'; TP.puzzle(n); } else { msg.textContent = 'Это не мат, попробуйте ещё'; load(); } sel = null; }
        else sel = B[s] * side > 0 ? s : null;
        draw(); back();
      });
      if (p) b.append(el('span', p > 0 ? 'w' : 'b', ['', '♟', '♞', '♝', '♜', '♛', '♚'][Math.abs(p)] + '\uFE0E'));
      if (s === sel) b.classList.add('s');
      return b;
    }));
    draw(); back();
  }
  addEventListener('avatar', avatar); avatar();
})();
