(() => {
  const el = (tag, cls, text) => { const e = document.createElement(tag); e.className = cls || ''; if (text !== undefined) e.textContent = text; return e; };
  const AV = ['♞', '🦁', '🐯', '🐺', '🦊', '🐼', '🐸', '🦅', '🐲', '👑'], FS = () => window.FS;
  const myId = () => { try { return JSON.parse(atob(localStorage.profile.split('.')[0].replace(/-/g, '+').replace(/_/g, '/'))).id; } catch { return ''; } };
  const hm = t => new Date(t).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
  document.head.append(el('style', '', `#chat{position:fixed;left:0;right:0;top:0;z-index:60;display:flex;flex-direction:column;background:#252522;animation:rise .25s}
  #chat .hd{display:flex;align-items:center;gap:10px;padding:10px 12px;background:#302f2a;border-bottom:1px solid #ffffff14}#chat .hd b{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  #chat .ms{flex:1;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:6px}
  .bb{max-width:80%;padding:8px 12px;border-radius:16px;background:#3b3933;align-self:flex-start;overflow-wrap:anywhere;animation:rise .2s}.bb.me{align-self:flex-end;background:#5e9139}.bb small{display:block;opacity:.7;font-size:11px;text-align:right}
  #chat form{display:flex;gap:8px;padding:10px 12px calc(10px + env(safe-area-inset-bottom,0px));background:#302f2a}#chat input{flex:1;min-width:0;border-radius:22px!important;padding:0 16px!important}#chat form button{width:48px;border-radius:50%!important;padding:0!important}
  .cv{display:flex;align-items:center;gap:12px;width:100%;margin:8px 0;padding:12px;border:0;border-radius:16px;background:#302f2a;color:#fff;text-align:left}.cv span.t{flex:1;min-width:0}.cv small{display:block;opacity:.65;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .cv em{background:#83bd4b;color:#fff;border-radius:12px;padding:2px 8px;font-style:normal;font-size:12px}.av2{width:44px;height:44px;line-height:44px;text-align:center;border-radius:50%;background:#3b3933;font-size:22px;flex:none}
  #toast{position:fixed;top:12px;left:12px;right:12px;z-index:70;padding:12px 14px;border-radius:14px;background:#302f2a;border:1px solid #83bd4b;color:#fff;animation:rise .25s}`));
  const toast = t => { document.getElementById('toast')?.remove(); const n = el('div', '', t); n.id = 'toast'; n.onclick = () => n.remove(); document.body.append(n); setTimeout(() => n.remove(), 4000); };
  let panel = null, cur = null;
  const fit = () => { if (panel) { panel.style.height = (visualViewport?.height || innerHeight) + 'px'; panel.style.top = (visualViewport?.offsetTop || 0) + 'px'; } };
  visualViewport?.addEventListener('resize', fit); visualViewport?.addEventListener('scroll', fit);
  const bubble = (m, mine) => { const b = el('div', 'bb' + (mine ? ' me' : ''), m.text), s = el('small', '', hm(m.at) + (mine ? (m.read_at || m.read ? ' ✓✓' : ' ✓') : '')); b.append(s); b.dataset.id = m.id; return b; };
  function open(id, name) {
    if (!FS()) return toast('Нет связи с сервером');
    cur = id; panel?.remove(); panel = el('div'); panel.id = 'chat';
    const back = el('button', '', '←'), title = el('b', '', name || 'ID ' + id), list = el('div', 'ms'), form = el('form'), inp = el('input'), send = el('button', '', '➤');
    back.onclick = () => { panel.remove(); panel = null; cur = null; };
    const hd = el('div', 'hd'); hd.append(back, title); inp.placeholder = 'Сообщение'; inp.maxLength = 500; send.type = 'submit'; form.append(inp, send); panel.append(hd, list, form);
    document.body.append(panel); fit();
    const me = myId(), scroll = () => (list.scrollTop = list.scrollHeight);
    FS().emit('dm:history', { with: id }, rows => { list.replaceChildren(...(rows || []).map(m => bubble(m, m.from_id === me))); scroll(); FS().emit('dm:read', { with: id }); });
    form.onsubmit = e => { e.preventDefault(); const text = inp.value.trim(); if (!text) return; inp.value = ''; FS().emit('dm:send', { to: id, text }, r => { if (r?.error) toast(r.error); }); };
    panel.onmsg = m => { if (m.from === id || m.to === id) { list.append(bubble({ ...m, read: false }, m.from === me)); scroll(); if (m.from === id) FS().emit('dm:read', { with: id }); } };
    panel.onread = () => list.querySelectorAll('.bb.me small').forEach(s => { if (!s.textContent.includes('✓✓')) s.textContent += '✓'; });
  }
  function list(host) {
    host.append(el('h2', '', '💬 Сообщения'));
    const q = el('input'); q.placeholder = 'Поиск'; q.style.cssText = 'width:100%'; const box = el('div', '', 'Загрузка…'); host.append(q, box);
    FS()?.emit('dm:list', rows => {
      const draw = () => { const f = q.value.toLowerCase(), r = (rows || []).filter(c => (c.name || c.peer).toLowerCase().includes(f) || c.peer.includes(f));
        box.replaceChildren(...(r.length ? r.map(c => { const b = el('button', 'cv'), t = el('span', 't'); t.append(el('b', '', (c.online ? '🟢 ' : '') + (c.name || 'ID ' + c.peer)), el('small', '', (c.from_id === myId() ? 'Вы: ' : '') + c.text)); b.append(el('span', 'av2', AV[c.av || 0]), t, ...(c.unread ? [el('em', '', c.unread)] : [])); b.onclick = () => open(c.peer, c.name); return b; }) : [el('p', '', rows ? 'Пока нет переписок. Откройте друга и нажмите 💬.' : 'Нет связи с сервером')])); };
      q.oninput = draw; draw();
    });
  }
  const hook = () => { const s = FS(); if (!s || s.__dm) return; s.__dm = 1;
    s.on('dm:new', m => { panel?.onmsg?.(m); if (m.from !== myId() && !(panel && cur === m.from)) toast(`💬 ${m.name || 'Игрок'}: ${m.text.slice(0, 60)}`); });
    s.on('dm:read', () => panel?.onread?.()); };
  setInterval(hook, 500);
  new MutationObserver(() => { const hv = document.getElementById('hv'); if (!hv || hv.hidden || hv.querySelector('.cb')) return; const h = hv.querySelector('h2,.hero'); if (!h) return;
    const b = el('button', 'go cb', '💬 Сообщения'); b.onclick = () => { hv.replaceChildren(); list(hv); }; hv.prepend(b); }).observe(document.body, { childList: true, subtree: true });
  window.Chat = { open, list };
})();
