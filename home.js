(() => {
  const A = ['♞\uFE0E', '🦁', '🐯', '🐺', '🦊', '🐼', '🐸', '🦅', '🐲', '👑'];
  const el = (tag, cls, text) => { const e = document.createElement(tag); e.className = cls || ''; if (text !== undefined) e.textContent = text; return e; };
  const btn = (cls, text, fn) => { const b = el('button', cls, text); b.onclick = fn; return b; };
  document.head.append(el('style', '', `#menu .pl,#menu .sec,#tmb,body>nav:not(#nv){display:none!important}
  .bn{border-radius:14px;padding:18px;margin:12px 0;background:linear-gradient(120deg,#12324a,#1d5c4a);text-align:left;font:700 22px system-ui;color:#fff}
  .bn button,#hv .go{display:block;margin-top:10px;border:0;border-radius:10px;padding:10px 22px;background:#81b64c;color:#fff;font:700 16px system-ui}
  #rt>div{flex:1}#hv{max-width:520px;margin:auto;padding:12px 12px 100px;text-align:left}#hv[hidden]{display:none}
  .card{background:#45423e;border-radius:12px;padding:12px;margin:10px 0;color:#fff}
  #pz{display:grid;grid-template-columns:repeat(8,1fr);container-type:inline-size}#pz button{border:0;padding:0;aspect-ratio:1;min-width:0;font:9.5cqw/1 'Segoe UI Symbol',serif}#pz button.s{box-shadow:inset 0 0 0 4px #f2c94c}`));
  document.getElementById('tmb').querySelectorAll('select').forEach(x => { const l = el('label', '', 'Время на ход с ботом'); l.append(x); $('set').append(l); });
  const banner = (title, label, fn) => { const d = el('div', 'bn', title); d.append(btn('', label, fn)); return d; };
  $('rt').before(banner('♟\uFE0E Задачи: мат в 1 ход', 'Решить!', () => open(1)));
  const hv = el('div'); hv.id = 'hv'; hv.hidden = true; $('menu').after(hv);
  const nv = el('nav'); nv.id = 'nv'; document.body.append(nv);
  ['♟\uFE0E Главная', '🧩 Задачи', '🎓 Учёба', '👥 Игроки', '☰ Ещё'].forEach((t, i) => nv.append(btn(i ? '' : 'on', t, () => open(i))));
  for (const id of ['av', 'stb']) $(id).addEventListener('click', () => (hv.hidden = true));
  const avatar = () => ($('av').textContent = A[localStorage.av || 0]);
  function open(i) {
    tab(''); hv.hidden = !i; $('menu').hidden = !!i; hv.replaceChildren();
    [...nv.children].forEach((b, k) => b.classList.toggle('on', k === i));
    if (i === 1) puzzle(0);
    if (i === 2) for (const [t, d] of [['Цель игры', 'Поставить мат: напасть на короля так, чтобы он не мог спастись.'], ['Начало партии', 'Займите центр пешками, выведите коней и слонов, сделайте рокировку.'], ['Вилка', 'Одна фигура нападает сразу на две. Чаще всего это делает конь.'], ['Связка', 'Фигура не может уйти, потому что за ней стоит более ценная.']]) { const c = el('div', 'card'); c.append(el('b', '', t), el('p', '', d)); hv.append(c); }
    if (i === 3) {
      hv.append(el('h2', '', 'Игроки в сети'));
      const list = el('div', '', 'Подключаемся…'); hv.append(list);
      window.FS?.emit('players', all => list.replaceChildren(...all.map((p, n) => el('div', 'card', `${n + 1}. ${A[p.av] || A[0]} ${p.name} · ⭐ ${p.r} · ID ${p.id}`))));
    }
    if (i === 4) hv.append(btn('go', 'Профиль и аватарка', () => $('av').click()), btn('go', 'Магазин досок', () => { hv.hidden = true; tab('shop'); }), btn('go', 'Настройки', () => { hv.hidden = true; tab('set'); }));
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
