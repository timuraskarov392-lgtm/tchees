(() => {
  const T = [['Зелёная', '#ebecd0', '#739552', 0], ['Дерево', '#f0d9b5', '#b58863', 100], ['Синяя', '#dee3e6', '#5b7f9e', 150], ['Фиолетовая', '#eadff5', '#7d5ba6', 250], ['Золотая', '#fff1b8', '#b38b2d', 500]];
  const get = () => { try { return { bw: 0, bl: 0, bd: 0, spent: 0, own: [0], use: 0, ...JSON.parse(localStorage.tp || '{}') }; } catch { return { bw: 0, bl: 0, bd: 0, spent: 0, own: [0], use: 0 }; } };
  const save = s => { localStorage.tp = JSON.stringify(s); draw(); };
  const net = () => { try { return JSON.parse(atob(localStorage.profile.split('.')[0].replace(/-/g, '+').replace(/_/g, '/'))); } catch { return {}; } };
  const style = document.head.appendChild(document.createElement('style'));
  const box = document.createElement('div');
  box.style.cssText = 'max-width:520px;margin:8px auto;padding:12px;box-sizing:border-box;width:96%;border:1px solid #d4a82f;box-shadow:0 6px 16px #0006;background:#45423e;color:#fff;border-radius:12px;font:14px system-ui;text-align:center';
  box.id = 'pf';
  document.querySelector('header').after(box);
  let open = false;
  function draw() {
    const s = get(), n = net(), w = (n.w || 0), coins = w * 50 + s.bw * 10 - s.spent;
    const [, light, dark] = T[s.use] || T[0];
    style.textContent = `#bd button,#pv i,#board button{background:${light}}#bd button.d,#pv i.d,#board button.d{background:${dark}}#bd button.k,#board button.k{background:#d9534f}`;
    const stat = (v, t, c) => `<div style="flex:1;background:#302e2b;border-radius:10px;padding:8px"><div style="font-size:20px;font-weight:700;color:${c}">${v}</div><div style="font-size:12px;opacity:.75">${t}</div></div>`;
    box.innerHTML = `<div style="display:flex;align-items:center;gap:10px;text-align:left"><div style="width:46px;height:46px;border-radius:50%;background:#81b64c;font-size:28px;line-height:46px;text-align:center">♞\uFE0E</div><div style="flex:1"><b style="font-size:18px"></b><div style="opacity:.75">⭐ Рейтинг ${n.r || 1200}</div></div><div style="background:linear-gradient(#ffe9a3,#d4a82f);color:#2a1d00;border-radius:20px;padding:8px 14px;font-weight:700">🪙 ${coins} Tcoins</div></div><div style="display:flex;gap:6px;margin:10px 0 4px">${stat(w + s.bw, 'Победы', '#81b64c') + stat((n.l || 0) + s.bl, 'Поражения', '#ff7b6b') + stat((n.d || 0) + s.bd, 'Ничьи', '#ddd')}</div>`;
    box.querySelector('b').textContent = localStorage.nick || 'Игрок';
    const rt = document.getElementById('rt');
    if (rt) rt.innerHTML = `<div>⭐<b>${n.r || 1200}</b>Рейтинг</div><div>🏆<b>${w + s.bw}</b>Победы</div><div>🪙<b>${coins}</b>Tcoins</div>`;
    const btn = (text, fn) => { const b = document.createElement('button'); b.textContent = text; b.style.cssText = 'margin:4px;padding:8px 12px;border:0;border-radius:8px;background:#5d9948;color:#fff;font:inherit'; b.onclick = fn; box.append(b); };
    btn(open ? 'Закрыть магазин' : 'Магазин досок', () => { open = !open; draw(); });
    if (open) T.forEach(([name, , color, price], i) => {
      const have = s.own.includes(i);
      btn(`${name}: ${s.use === i ? 'выбрана' : have ? 'выбрать' : price + ' Tcoins'}`, () => {
        if (!have && coins < price) return;
        if (!have) { s.own.push(i); s.spent += price; }
        s.use = i; save(s);
      });
      box.lastChild.style.background = color;
    });
  }
  window.TP = { draw, shop: () => { open = !open; document.body.classList.toggle('pf', open); draw(); }, bot: result => { const s = get(); s[result]++; save(s); } };
  draw();
})();
