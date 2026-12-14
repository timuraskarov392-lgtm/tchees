function voiceChat(socket, side, host) {
  let pc = null, mic = null, peerReady = false;
  const btn = document.createElement('button'), note = document.createElement('div'), audio = document.createElement('audio');
  btn.textContent = '🎤 Голос'; audio.autoplay = true; host.append(btn, note, audio);
  const say = t => (note.textContent = t);
  const hang = () => { pc?.close(); pc = null; audio.srcObject = null; };
  const stop = () => { hang(); mic?.getTracks().forEach(t => t.stop()); mic = null; btn.textContent = '🎤 Голос'; btn.style.background = ''; };
  const make = () => {
    hang();
    pc = new RTCPeerConnection({ iceServers: [{ urls: 'stun:stun.l.google.com:19302' }] });
    mic.getTracks().forEach(t => pc.addTrack(t, mic));
    pc.ontrack = e => { audio.srcObject = e.streams[0]; audio.play().catch(() => {}); };
    pc.onconnectionstatechange = () => { const s = pc?.connectionState; if (s === 'connected') say('🔊 Вы слышите друг друга'); if (s === 'failed') say('Не удалось соединить в этой сети. Попробуйте Wi‑Fi'); };
  };
  const send = async type => {
    await pc.setLocalDescription(type === 'offer' ? await pc.createOffer() : await pc.createAnswer());
    const c = pc;
    await new Promise(done => { if (c.iceGatheringState === 'complete') return done(); c.addEventListener('icegatheringstatechange', () => c.iceGatheringState === 'complete' && done()); setTimeout(done, 2500); });
    if (c === pc) socket.emit('voice', { type, sdp: c.localDescription.sdp });
  };
  btn.onclick = async () => {
    if (mic) { stop(); say('Голос выключен'); return socket.emit('voice', { type: 'off' }); }
    try { mic = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }); }
    catch { return say('Нет доступа к микрофону. Разрешите его в настройках'); }
    btn.textContent = '🔴 Выключить голос'; btn.style.background = '#d9534f';
    say(peerReady ? 'Соединяем…' : 'Ждём, пока соперник нажмёт «Голос»');
    socket.emit('voice', { type: 'ready' });
  };
  socket.on('voice', async m => {
    try {
      if (m.type === 'off') { peerReady = false; hang(); say(mic ? 'Соперник выключил голос' : ''); }
      else if (m.type === 'ready') { peerReady = true; if (!mic) return say('Соперник включил голос. Нажмите «🎤 Голос»'); make(); await send('offer'); }
      else if (m.type === 'offer' && mic) {
        if (pc?.signalingState === 'have-local-offer' && side() === 'w') return;
        make(); await pc.setRemoteDescription(m); await send('answer');
      } else if (m.type === 'answer' && pc?.signalingState === 'have-local-offer') await pc.setRemoteDescription(m);
    } catch { say('Ошибка голосовой связи, нажмите кнопку ещё раз'); }
  });
  socket.on('disconnect', () => { peerReady = false; stop(); say(''); });
}
if (typeof socket !== 'undefined') voiceChat(socket, () => me, document.getElementById('game'));
