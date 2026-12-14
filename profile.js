(() => {
  const T = [['Зелёная', '#ebecd0', '#739552', 0], ['Дерево', '#f0d9b5', '#b58863', 100], ['Синяя', '#dee3e6', '#5b7f9e', 150], ['Фиолетовая', '#eadff5', '#7d5ba6', 250], ['Золотая', '#fff1b8', '#b38b2d', 500], ['Красная', '#f6dfd8', '#b5533f', 80], ['Розовая', '#fde4ee', '#c96b93', 120], ['Океан', '#d8f1f3', '#2f8f9d', 200], ['Мрамор', '#f4f4f2', '#8d939b', 300], ['Ночная', '#8b93b0', '#3a3f63', 400]];
  const empty = { bw: 0, bl: 0, bd: 0, spent: 0, own: [0], use: 0 };
  const get = () => { try { return { ...empty, own: [0], ...JSON.parse(localStorage.tp || '{}') }; } catch { return { ...empty, own: [0] }; } };
  const save = s => { localStorage.tp = JSON.stringify(s); draw(); };
  const net = () => { try { return JSON.parse(atob(localStorage.profile.split('.')[0].replace(/-/g, '+').replace(/_/g, '/'))); } catch { return {}; } };
  const style = document.head.appendChild(document.createElement('style'));
  const box = document.createElement('div');
  box.id = 'pf';
  document.querySelector('header').after(box);
  let view = '';
  const el = (tag, cls, text) => { const e = document.createElement(tag); e.className = cls; if (text !== undefined) e.textContent = text; return e; };
  function draw() {
    const s = get(), n = net(), w = n.w || 0; let coins = w * 50 + s.bw * 10 + (s.pz || []).length * 5 + (s.bonus || 0) + (n.g || 0) - s.spent;
    if (coins < 0) { s.spent += coins; coins = 0; localStorage.tp = JSON.stringify(s); }
    const [, light, dark] = T[s.use] || T[0];
    style.textContent = `#bd button,#pv i,#board button,#pz button{background:${light}}#bd button.d,#pv i.d,#board button.d,#pz button.d{background:${dark}}#bd button.k,#board button.k{background:#d9534f}
    #pf{box-sizing:border-box;max-width:520px;margin:10px auto;padding:14px;background:#45423e;color:#fff;border-radius:14px;font:15px system-ui;text-align:center}
    .tr{display:flex;gap:8px;margin-top:10px}.tr>div{flex:1;background:#302e2b;border-radius:10px;padding:8px;font-size:12px}.tr b{display:block;font-size:20px}
    .coin{display:inline-block;background:linear-gradient(#ffe9a3,#d4a82f);color:#2a1d00;border-radius:20px;padding:8px 16px;font-weight:700}
    #pf input{box-sizing:border-box;width:100%;margin-top:12px;padding:12px;border:0;border-radius:10px;background:#302e2b;color:#fff;font:inherit;text-align:center}
    .item{display:flex;align-items:center;gap:12px;width:100%;margin-top:10px;padding:10px;border:2px solid transparent;border-radius:12px;background:#302e2b;color:#fff;font:600 16px system-ui}.item.on{border-color:#81b64c}.item i{width:48px;height:48px;border-radius:8px}.item span{flex:1;text-align:left}
    @keyframes tin{from{opacity:0;transform:translateX(28px)}}#pf,#menu,#game,#set,#lobby{animation:tin .28s ease-out}
    button{transition:transform .12s,background-color .2s,border-color .2s}button:active{transform:scale(.96)}
    @media(prefers-reduced-motion:reduce){#pf,#menu,#game,#set,#lobby{animation:none}}`;
    box.replaceChildren();
    const name = localStorage.nick || 'Игрок';
    if (view === 'shop') {
      box.append(el('h2', '', 'Магазин досок'), el('div', 'coin', `🪙 ${coins} Tcoins`), el('p', '', 'Победа над ботом даёт 10 Tcoins, над другом 50.'));
      T.forEach(([title, l, d, price], i) => {
        const have = s.own.includes(i) || !!((n.o || 0) & (1 << i)), b = el('button', 'item' + (s.use === i ? ' on' : '')), sw = el('i', '');
        sw.style.background = `conic-gradient(${d} 25%,${l} 0 50%,${d} 0 75%,${l} 0)`;
        b.append(sw, el('span', '', title), el('em', '', s.use === i ? '✓ Выбрана' : have ? 'Выбрать' : coins < price ? `🔒 ${price} Tcoins` : `${price} Tcoins`));
        b.onclick = () => { if (!have && coins < price) { b.lastChild.textContent = `Не хватает ${price - coins} Tcoins`; return; } if (!have) { s.own.push(i); s.spent += price; } s.use = i; save(s); };
        box.append(b);
      });
      return;
    }
    const head = el('div', '');
    head.append(el('h2', '', '♞\uFE0E ' + name), el('div', 'coin', `🪙 ${coins} Tcoins`));
    const row = el('div', 'tr');
    for (const [t, v] of [['Рейтинг', n.r || 1200], ['Победы', w + s.bw], ['Поражения', (n.l || 0) + s.bl], ['Ничьи', (n.d || 0) + s.bd]]) {
      const c = el('div', ''); c.append(el('b', '', v), t); row.append(c);
    }
    box.append(head, row);
    const rt = document.getElementById('rt');
    if (rt) rt.innerHTML = `<div>⭐<b>${n.r || 1200}</b>Рейтинг</div><div>🏆<b>${w + s.bw}</b>Победы</div><div>🪙<b>${coins}</b>Tcoins</div>`;
    if (view === 'profile') {
      const inp = el('input', ''); inp.maxLength = 16; inp.placeholder = 'Ваш ник'; inp.value = localStorage.nick || '';
      inp.onchange = () => { localStorage.nick = inp.value.trim(); window.FS?.disconnect().connect(); draw(); };
      box.append(inp);
      const grid = el('div', 'tr'); grid.style.flexWrap = 'wrap';
      ['♞\uFE0E', '🦁', '🐯', '🐺', '🦊', '🐼', '🐸', '🦅', '🐲', '👑'].forEach((a, i) => { const b = el('button', 'item' + (Number(localStorage.av || 0) === i ? ' on' : ''), a); b.style.cssText = 'width:17%;justify-content:center;font-size:30px'; b.onclick = () => { localStorage.av = i; dispatchEvent(new Event('avatar')); window.FS?.disconnect().connect(); draw(); }; grid.append(b); });
      box.append(el('p', '', 'Выберите аватарку'), grid);
    }
  }
  window.TP = { draw, claimed: () => get().day === new Date().toDateString(), bonus: () => { const s = get(); if (s.day === new Date().toDateString()) return; s.day = new Date().toDateString(); s.bonus = (s.bonus || 0) + 20; save(s); }, puzzle: n => { const s = get(); s.pz = [...new Set([...(s.pz || []), n])]; save(s); }, view: v => { view = v; document.body.dataset.v = v; draw(); scrollTo(0, 0); }, bot: r => { const s = get(); s[r]++; save(s); } };
  draw();
})();
