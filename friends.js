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
  const save = (id, name) => { localStorage.friends = JSON.stringify([...get().filter(f => f.id !== id), { id, name }]); draw(); };
  const row = (text, ...buttons) => { const r = el('div', 'fw'); r.append(el('span', '', text)); for (const [t, fn] of buttons) { const b = el('button', '', t); b.onclick = fn; r.append(b); } return r; };
  const input = el('input'); input.placeholder = 'ID друга'; input.inputMode = 'numeric'; input.maxLength = 8;
  function draw() {
    box.replaceChildren(el('h3', '', `Друзья · ${get().length}`), el('div', '', `Ваш ID: ${myId() || '…'}`));
    if (note) box.append(el('p', '', note));
    if (invite) box.append(row(`${invite.name} зовёт играть`, ['Принять', () => (location.href = 'online.html#' + invite.room)], ['Нет', () => { invite = null; draw(); }]));
    for (const a of asks) box.append(row(`Заявка: ${a.name}`, ['Добавить', () => { socket.emit('friend-accept', a.id); save(a.id, a.name); asks = asks.filter(x => x !== a); draw(); }], ['Нет', () => { asks = asks.filter(x => x !== a); draw(); }]));
    for (const f of get()) box.append(row((p => `${p ? '🟢' : '⚪'} ${['♞', '🦁', '🐯', '🐺', '🦊', '🐼', '🐸', '🦅', '🐲', '👑'][p?.av || 0]} ${p?.name || f.name}${p ? ' · ⭐ ' + p.r : ''}`)(online.find(p => p.id === f.id)), ['💬', () => window.Chat?.open(f.id, f.name)], ['Позвать', () => socket?.emit('invite', f.id, room => { if (room) location.href = 'online.html#' + room; else { note = 'Друг сейчас не в сети'; draw(); } })]));
    const add = row('', ['Отправить заявку', () => { socket?.emit('friend-request', input.value.trim(), ok => { note = ok ? 'Заявка отправлена' : 'Игрок не в сети или ID неверный'; draw(); }); }]);
    add.firstChild.replaceWith(input); box.append(add);
  }
  const ping = () => socket?.connected && socket.emit('presence', get().map(f => f.id), list => { online = list; if (document.activeElement !== input) draw(); });
  const script = el('script'); script.src = S + '/socket.io/socket.io.js';
  script.onload = () => {
    let token = sessionStorage.token || (sessionStorage.token = Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-'));
    socket = window.FS = io(S, { auth: cb => cb({ token, profile: localStorage.profile, name: localStorage.nick, av: localStorage.av }) });
    socket.on('connect', () => { note = ''; draw(); ping(); });
    socket.on('profile', p => { localStorage.profile = p; window.TP?.draw(); draw(); });
    socket.on('friend-request', a => { asks = [...asks.filter(x => x.id !== a.id), a]; draw(); });
    socket.on('friend-added', f => save(f.id, f.name));
    socket.on('invite', i => { invite = i; draw(); });
  };
  script.onerror = () => { note = 'Нет связи с сервером'; draw(); };
  document.body.append(script); setInterval(ping, 8000); draw();
})();
