(() => {
  const T = [['Зелёная', '#ebecd0', '#739552', 0], ['Дерево', '#f0d9b5', '#b58863', 100], ['Синяя', '#dee3e6', '#5b7f9e', 150], ['Фиолетовая', '#eadff5', '#7d5ba6', 250], ['Золотая', '#fff1b8', '#b38b2d', 500]];
  const get = () => { try { return { bw: 0, bl: 0, bd: 0, spent: 0, own: [0], use: 0, ...JSON.parse(localStorage.tp || '{}') }; } catch { return { bw: 0, bl: 0, bd: 0, spent: 0, own: [0], use: 0 }; } };
  const save = s => { localStorage.tp = JSON.stringify(s); draw(); };
  const net = () => { try { return JSON.parse(atob(localStorage.profile.split('.')[0].replace(/-/g, '+').replace(/_/g, '/'))); } catch { return {}; } };
  const style = document.head.appendChild(document.createElement('style'));
  const box = document.createElement('div');
  box.style.cssText = 'max-width:520px;margin:8px auto;padding:10px;background:#45423e;color:#fff;border-radius:12px;font:14px system-ui;text-align:center';
  document.querySelector('header').after(box);
  let open = false;
  function draw() {
    const s = get(), n = net(), w = (n.w || 0), coins = w * 50 + s.bw * 10 - s.spent;
    const [, light, dark] = T[s.use] || T[0];
    style.textContent = `#bd button,#pv i,#board button{background:${light}}#bd button.d,#pv i.d,#board button.d{background:${dark}}#bd button.k,#board button.k{background:#d9534f}`;
    box.innerHTML = `<b></b> · рейтинг ${n.r || 1200} · 🪙 ${coins} T<br>Победы ${w + s.bw} · Поражения ${(n.l || 0) + s.bl} · Ничьи ${(n.d || 0) + s.bd}<br>`;
    box.querySelector('b').textContent = localStorage.nick || 'Игрок';
    const btn = (text, fn) => { const b = document.createElement('button'); b.textContent = text; b.style.cssText = 'margin:4px;padding:8px 12px;border:0;border-radius:8px;background:#5d9948;color:#fff;font:inherit'; b.onclick = fn; box.append(b); };
    btn(open ? 'Закрыть магазин' : 'Магазин досок', () => { open = !open; draw(); });
    if (open) T.forEach(([name, , color, price], i) => {
      const have = s.own.includes(i);
      btn(`${name}: ${s.use === i ? 'выбрана' : have ? 'выбрать' : price + ' T'}`, () => {
        if (!have && coins < price) return;
        if (!have) { s.own.push(i); s.spent += price; }
        s.use = i; save(s);
      });
      box.lastChild.style.background = color;
    });
  }
  window.TP = { draw, bot: result => { const s = get(); s[result]++; save(s); } };
  draw();
})();
