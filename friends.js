(() => {
  const S = 'https://shahmaty-online.onrender.com';
  const get = () => { try { return JSON.parse(localStorage.friends) || []; } catch { return []; } };
  const myId = () => { try { return JSON.parse(atob(localStorage.profile.split('.')[0].replace(/-/g, '+').replace(/_/g, '/'))).id; } catch { return ''; } };
  const el = (tag, cls, text) => { const e = document.createElement(tag); e.className = cls || ''; if (text !== undefined) e.textContent = text; return e; };
  document.head.append(el('style', '', `#fr{background:#262421;border-radius:14px;padding:12px;margin:16px 0;text-align:left}#fr h3{margin:0 0 8px}
  .fw{display:flex;align-items:center;gap:8px;background:#45423e;border-radius:10px;padding:8px 10px;margin:8px 0}.fw span{flex:1}
  #fr button,#fr input{font:inherit;color:#fff;border:0;border-radius:8px;padding:8px 12px;background:#5d9948}#fr input{background:#45423e;flex:1;min-width:0}
  #go{position:sticky;bottom:84px;z-index:2}`));
  const box = el('section'); box.id = 'fr';
  document.getElementById('rt').after(box);
  let socket, asks = [], invite = null, online = [], note = 'Подключаемся… сервер может просыпаться около минуты';
  const AV = ['♞', '🦁', '🐯', '🐺', '🦊', '🐼', '🐸', '🦅', '🐲', '👑'];
  let blockedList = [];
  const loadBlocks = () => socket?.emit('block:list', null, l => { blockedList = l || []; draw(); });
  const modal = (...nodes) => { const o = el('div', 'pop'), c = el('div', 'rk'); o.onclick = e => e.target === o && o.remove(); c.append(...nodes); o.append(c); document.body.append(o); return o; };
  const act = (t, fn, cls) => { const b = el('button', cls || '', t); b.style.cssText = 'display:block;width:100%;margin:8px 0'; b.onclick = fn; return b; };
  const ask = (text, yes, run) => { const o = modal(el('p', '', text), act('Отмена', () => o.remove()), act(yes, () => { o.remove(); run(); }, 'danger')); o.querySelector('.danger').style.background = '#c0453f'; };
  const unfriend = id => { localStorage.friends = JSON.stringify(get().filter(x => x.id !== id)); draw(); };
  function profile(f) {
    socket?.emit('user:get', f.id, u => { const d = u || { id: f.id, name: f.name, r: 1200 };
      const o = modal(el('h2', '', `${AV[d.av || 0]} ${d.name || f.name}`), window.Ranks ? window.Ranks.card(d) : el('p', '', '⭐ ' + d.r), el('p', '', `Побед ${d.w || 0} · Поражений ${d.l || 0} · Ничьих ${d.d || 0}`), el('p', '', `${d.online ? '🟢 в сети' : '⚪ не в сети'} · ID ${d.id}`),
        act('💬 Написать', () => { o.remove(); window.Chat?.open(f.id, d.name || f.name); }), act('Закрыть', () => o.remove())); });
  }
  function menu(f) {
    const o = modal(el('h3', '', f.name),
      act('👤 Открыть профиль', () => { o.remove(); profile(f); }),
      act('💬 Написать сообщение', () => { o.remove(); window.Chat?.open(f.id, f.name); }),
      act('♟ Пригласить в игру', () => { o.remove(); socket?.emit('invite', f.id, room => { if (room) location.href = 'online.html#' + room; else { note = 'Друг сейчас не в сети'; draw(); } }); }),
      act('Удалить из друзей', () => { o.remove(); ask('Вы действительно хотите удалить этого пользователя из друзей?', 'Удалить', () => { socket?.emit('friend-remove', f.id); unfriend(f.id); }); }),
      act('🚫 Заблокировать', () => { o.remove(); ask('Заблокировать игрока? Он не сможет писать вам, звать в игру и отправлять заявки.', 'Заблокировать', () => { socket?.emit('block', f.id, ok => { unfriend(f.id); loadBlocks(); if (!ok) { note = 'Не удалось заблокировать'; draw(); } }); }); }),
      act('Закрыть', () => o.remove()));
  }
  const save = (id, name) => { localStorage.friends = JSON.stringify([...get().filter(f => f.id !== id), { id, name }]); draw(); };
  const row = (text, ...buttons) => { const r = el('div', 'fw'); r.append(el('span', '', text)); for (const [t, fn] of buttons) { const b = el('button', '', t); b.onclick = fn; r.append(b); } return r; };
  const input = el('input'); input.placeholder = 'ID друга'; input.inputMode = 'numeric'; input.maxLength = 8;
  function draw() {
    box.replaceChildren(el('h3', '', `Друзья · ${get().length}`), el('div', '', `Ваш ID: ${myId() || '…'}`));
    if (note) box.append(el('p', '', note));
    if (invite) box.append(row(`${invite.name} зовёт играть`, ['Принять', () => (location.href = 'online.html#' + invite.room)], ['Нет', () => { invite = null; draw(); }]));
    for (const a of asks) box.append(row(`Заявка: ${a.name}`, ['Добавить', () => { socket.emit('friend-accept', a.id); save(a.id, a.name); asks = asks.filter(x => x !== a); draw(); }], ['Нет', () => { asks = asks.filter(x => x !== a); draw(); }]));
    for (const f of get()) box.append(row((p => `${p ? '🟢' : '⚪'} ${AV[p?.av || 0]} ${p?.name || f.name}${p ? ' · ⭐ ' + p.r : ''}`)(online.find(p => p.id === f.id)), ['💬', () => window.Chat?.open(f.id, f.name)], ['⋯', () => menu(f)]));
    if (blockedList.length) { box.append(el('h4', '', 'Заблокированные')); for (const b of blockedList) box.append(row(b.name || 'ID ' + b.id, ['Разблокировать', () => socket?.emit('unblock', b.id, () => loadBlocks())])); }
    const add = row('', ['Отправить заявку', () => { socket?.emit('friend-request', input.value.trim(), ok => { note = ok ? 'Заявка отправлена' : 'Игрок не в сети или ID неверный'; draw(); }); }]);
    add.firstChild.replaceWith(input); box.append(add);
  }
  const ping = () => socket?.connected && socket.emit('presence', get().map(f => f.id), list => { online = list; if (document.activeElement !== input) draw(); });
  const connect = tries => { const script = el('script'); script.src = S + '/socket.io/socket.io.js';
  script.onload = () => {
    let token = sessionStorage.token || (sessionStorage.token = Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-'));
    socket = window.FS = io(S, { auth: cb => cb({ token, profile: localStorage.profile, name: localStorage.nick, av: localStorage.av }) });
    socket.on('connect', () => { note = ''; draw(); ping(); loadBlocks(); });
    socket.on('profile', p => { localStorage.profile = p; window.TP?.draw(); draw(); });
    socket.on('friend-request', a => { asks = [...asks.filter(x => x.id !== a.id), a]; draw(); });
    socket.on('friend-added', f => save(f.id, f.name));
    socket.on('banned', () => { socket.io.opts.reconnection = false; document.body.innerHTML = '<p style="padding:32px;color:#fff;font:18px system-ui">🚫 Ваш аккаунт заблокирован владельцем игры.</p>'; });
    socket.on('friend-removed', x => unfriend(x.id));
    socket.on('invite', i => { invite = i; draw(); });
  };
  script.onerror = () => { script.remove(); if (tries < 12) { note = 'Сервер просыпается, подождите… (' + (tries + 1) + '/12)'; draw(); setTimeout(() => connect(tries + 1), 6000); } else { note = 'Нет связи с сервером. Проверьте интернет и откройте приложение ещё раз'; draw(); } };
  document.body.append(script); };
  fetch(S + '/', { mode: 'no-cors' }).catch(() => {});
  connect(0);
  setInterval(ping, 8000); draw();
})();
