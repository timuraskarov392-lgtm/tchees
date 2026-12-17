(() => {
  const R = [['🐣','Новичок',0,'#c9b458'],['♟️','Ученик',600,'#8aa05f'],['🛡️','Любитель',800,'#5f9ea0'],['⚔️','Тактик',1000,'#6c8ebf'],['🥉','Бронзовый игрок',1200,'#b0713a'],['🥈','Серебряный игрок',1400,'#9aa4ae'],['🥇','Золотой игрок',1600,'#d4a82f'],['💎','Эксперт',1800,'#2bb3c9'],['🔥','Мастер',2000,'#e0582b'],['👑','Гроссмейстер',2200,'#8e5bd1'],['🏆','Легенда',2400,'#d63f7a'],['🌟','Чемпион мира',2600,'#f2c94c']];
  const idx = r => R.reduce((k, x, i) => (r >= x[2] ? i : k), 0);
  const me = () => { try { return JSON.parse(atob(localStorage.profile.split('.')[0].replace(/-/g, '+').replace(/_/g, '/'))); } catch { return {}; } };
  const el = (tag, cls, text) => { const e = document.createElement(tag); e.className = cls || ''; if (text !== undefined) e.textContent = text; return e; };
  const badge = (i, big) => { const b = el('span', 'bg' + (big ? ' big' : ''), R[i][0]); b.style.background = `radial-gradient(circle at 30% 25%,#fff8,${R[i][3]} 45%,#1b1a18)`; b.style.borderColor = R[i][3]; return b; };
  document.head.append(el('style', '', `.bg{display:inline-grid;place-items:center;width:44px;height:44px;border-radius:50%;border:2px solid;font-size:22px;flex:none}.bg.big{width:96px;height:96px;font-size:48px}
  .rk{background:linear-gradient(145deg,#302e2b,#1f1d1b);border-radius:14px;padding:14px;margin-top:12px;color:#fff;text-align:center}.bar{height:12px;border-radius:6px;background:#77736d;overflow:hidden;margin:10px 0}.bar i{display:block;height:100%;transition:width .8s}
  .md2{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}.md2 .off{filter:grayscale(1);opacity:.6}body[data-v=profile] #pf,body[data-v=shop] #pf{margin-bottom:120px}
  .pop{position:fixed;inset:0;z-index:50;background:#000c;display:grid;place-items:center;padding:20px}.pop .rk{max-width:340px;width:100%;animation:up .6s cubic-bezier(.2,1.6,.4,1)}@keyframes up{from{transform:scale(.2) rotate(-20deg);opacity:0}}
  .pop button,.rk select{font:inherit;border:0;border-radius:10px;padding:10px 24px;background:#81b64c;color:#fff}`));
  function card(p, own) {
    const r = p.r || 1200, i = idx(r), next = R[i + 1], c = el('div', 'rk');
    const bar = el('div', 'bar'), fill = el('i');
    fill.style.width = next ? Math.max(3, 100 * (r - R[i][2]) / (next[2] - R[i][2])) + '%' : '100%'; fill.style.background = R[i][3]; bar.append(fill);
    c.append(badge(i, 1), el('h2', '', R[i][1]), el('div', '', `Рейтинг: ${r} ELO · ${R[i][2]}${next ? '–' + (next[2] - 1) : '+'}`), bar, el('div', '', next ? `До звания «${next[1]}»: ${next[2] - r} ELO` : 'Высшее звание'));
    if (own) {
      const h = p.h || [];
      c.append(el('h3', '', 'История рейтинга'), el('div', '', h.length ? h.join(' → ') : 'Пока нет рейтинговых партий'), el('h3', '', 'Медали'));
      const m = el('div', 'md2');
      R.forEach((x, k) => { const b = badge(k), w = el('div'); w.style.cssText = 'width:30%;font-size:12px'; if (!(((p.a || 0) | (1 << i)) & (1 << k))) b.classList.add('off'); w.append(b, el('div', '', x[1])); m.append(w); });
      c.append(m);
    }
    return c;
  }
  const pop = (...nodes) => { const o = el('div', 'pop'), c = el('div', 'rk'), x = el('button', '', 'Закрыть'); x.onclick = () => o.remove(); c.append(...nodes, el('p'), x); o.append(c); document.body.append(o); };
  setInterval(() => {
    const r = me().r; if (!r) return;
    const i = idx(r), old = localStorage.rk;
    localStorage.rk = i;
    if (old !== undefined && i > Number(old)) pop(el('h2', '', 'ПОЗДРАВЛЯЕМ!'), el('p', '', 'Ты получил новое звание!'), badge(i, 1), el('h3', '', R[i][1]), el('div', '', `${r} ELO`));
  }, 1000);
  const box = document.getElementById('pf');
  if (box) new MutationObserver(() => { if (document.body.dataset.v === 'profile' && !box.querySelector('.rk')) box.append(card(me(), true)); }).observe(box, { childList: true });
  function board(host) {
    const sel = el('select'), list = el('div', '', 'Подключаемся…'), wrap = el('div', 'rk');
    sel.append(new Option('Все звания', -1), ...R.map((x, i) => new Option(x[1], i))); wrap.append(sel); host.append(wrap, list);
    window.FS?.emit('players', all => {
      const show = () => list.replaceChildren(...all.map((p, n) => [p, n]).filter(([p]) => sel.value == -1 || idx(p.r) == sel.value).map(([p, n]) => {
        const i = idx(p.r), row = el('div', 'card'); row.style.cssText = 'display:flex;align-items:center;gap:10px';
        row.append(el('b', '', n + 1), el('span', '', ['♞','🦁','🐯','🐺','🦊','🐼','🐸','🦅','🐲','👑'][p.av || 0]), badge(i), el('span', '', `${p.name} · ${R[i][1]} · ${p.r} ELO · побед ${p.w || 0}`));
        row.onclick = () => pop(el('h2', '', p.name), card(p), el('div', '', `Побед: ${p.w || 0} · ID ${p.id}`));
        return row;
      }));
      sel.onchange = show; show();
    });
  }
  window.Ranks = { board, idx, card };
})();
