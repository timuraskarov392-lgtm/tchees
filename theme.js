(() => {
const B = ':is(button.big,.c>button,#pr button,.go,.act,.bn button,#fr button,#pf button:not(.item),.pop button,.rk button,#game>button,#game>section button,#lobby button,#give,a.btn,button.btn,#voice)';
const C = ':is(#pf,#fr,.card,#rt,.rk,#set .sc,#hv .mi,.st>div,.tr>div,#tmb,#log)';
const css = `
:root{--bg:#252522;--s1:#302f2a;--s2:#3b3933;--line:#ffffff14;--em:#83bd4b;--em2:#5e9139;--gold:#ddbb62;--tx:#fff;--mut:#b9b9b2;--r:14px;--h:48px;--t:.22s cubic-bezier(.2,.8,.2,1);--card:var(--s2);--ink:var(--tx)}
html,html body{background:var(--bg)!important;color:var(--tx)!important;font-family:'Golos Text',system-ui,sans-serif!important;overflow-x:hidden;-webkit-tap-highlight-color:transparent}
button,input,select{font-family:inherit!important}
header,header#top,body>nav{background:var(--s1)!important;border-color:var(--line)!important}
header b,#set .sc h3,.st b,#hv .mi em{color:var(--em)!important}
h1,h2,h3{letter-spacing:-.01em}
${C}{background:var(--s1)!important;border:1px solid var(--line)!important;border-radius:var(--r)!important;box-shadow:0 8px 24px #0004!important}
#pf,#fr,.card,#rt,.rk,.g,.fw,#hv .mi{animation:rise .3s ease-out both}
.fw,#set .g,.item,.tr>div{background:var(--s2)!important;border-radius:var(--r)!important}
.hero,.bn{background:linear-gradient(135deg,#3d4a2c,#302f2a)!important;border:1px solid #ddbb6255!important;border-radius:18px!important}
${B}{box-sizing:border-box;min-height:var(--h);border-radius:var(--r)!important;border:1px solid var(--line)!important;font-weight:700!important;font-size:16px!important;text-shadow:none!important;box-shadow:0 4px 14px #0005!important;transition:transform var(--t),box-shadow var(--t),filter var(--t)!important}
${B}:not([style*="background"]){background:var(--s2)!important;color:var(--tx)!important}
:is(button.big,.go,.act:not([style]),.bn button,#give,#go,#quick,#create,#enter,a.btn:not(.alt),.pop button):not([style*="background"]):not(#_):not(#_){background:linear-gradient(180deg,var(--em),var(--em2))!important;color:#fff!important}
#stb.big,#co,a.btn.alt{background:var(--s2)!important}
.gift:not(:disabled),.coin{background:linear-gradient(180deg,#f3d99a,var(--gold))!important;color:#2b2005!important}
.coin{border-radius:var(--r)!important}
button{transition:transform var(--t),box-shadow var(--t),border-color var(--t),filter var(--t)}
@media(hover:hover){${B}:hover,.md button:hover,#hv .mi:hover,.item:hover{transform:scale(1.02);box-shadow:0 0 18px #83bd4b66!important}}
button:not(#bd button,#board button,#pz button):active,a.btn:active{transform:scale(.96)!important;filter:brightness(1.12)}
button:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid var(--gold);outline-offset:2px}
input:not([type=checkbox]),select{box-sizing:border-box;min-height:var(--h);background:var(--s2)!important;color:var(--tx)!important;border:1px solid var(--line)!important;border-radius:var(--r)!important;max-width:100%}
input[type=checkbox]{width:22px;height:22px;accent-color:var(--em)}
.md button{background:var(--s1)!important;border-radius:var(--r)!important}.md .on,.item.on{border-color:var(--em)!important;box-shadow:0 0 0 1px var(--em),0 0 16px #83bd4b55!important}
nav button{border:0;transition:color var(--t),background-color var(--t),transform var(--t)!important}nav button.on{color:var(--em)!important;background:#83bd4b22!important;box-shadow:inset 0 3px 0 var(--em)!important}
#top #av{background:var(--em)!important;box-shadow:0 0 0 2px var(--gold)}
#bd,#board{width:100%;border-radius:10px!important;overflow:hidden;border:3px solid var(--s2)!important;box-sizing:border-box;box-shadow:0 12px 30px #0007!important}
#bd button,#board button{position:relative;transition:box-shadow var(--t),filter var(--t)!important}
#bd button.l,#board button.h{box-shadow:inset 0 0 0 99px #ddbb6255!important}
#bd button.s{box-shadow:inset 0 0 0 4px var(--gold),inset 0 0 0 99px #ddbb6277!important}
#board button.m{box-shadow:none!important}
#bd button.m::after,#board button.m::after{content:'';position:absolute;inset:36%;border-radius:50%;background:#5e9139dd;animation:pop .2s ease-out}
#bd button.k,#board button.k{background:radial-gradient(circle,#ff6b5e,#a3232c)!important;animation:check 1s ease-in-out 2}
#bd button.l span,#board button.h span{display:block;animation:pop .25s ease-out}
.cd{opacity:.85}
#st,#status{background:var(--s1);border:1px solid var(--line);border-left:4px solid var(--em);border-radius:var(--r);padding:12px 14px;font-weight:700;animation:rise .3s}
#game>#top,#game>#bottom{display:flex;align-items:center;background:var(--s1)!important;border:1px solid var(--line);border-radius:var(--r);padding:12px 14px!important;margin:8px 0;font:700 16px 'Golos Text',system-ui!important;font-variant-numeric:tabular-nums}
#room,#tm{color:var(--gold)!important;font-weight:700}
.pop{animation:fade .22s}

main,#menu,#hv,#pf{box-sizing:border-box}#menu,#hv{width:100%!important;max-width:520px;padding:16px 16px calc(112px + env(safe-area-inset-bottom,0px))!important;margin:0 auto!important}
body #pf{margin:16px auto calc(112px + env(safe-area-inset-bottom,0px))!important;width:calc(100% - 32px)!important}
#menu #go{position:static!important}#menu>section,#menu>.bn,#rt,#fr,#hv .hero{margin:0 0 20px!important}#menu .md{margin-bottom:12px}
#rt{display:flex;gap:8px;background:none!important;border:0!important;box-shadow:none!important;padding:0!important}#rt>div{flex:1;background:var(--s1);border-radius:18px;padding:12px 4px;min-width:0}
.fw{flex-wrap:wrap}.fw span{min-width:0;overflow-wrap:anywhere}#fr input{flex:1 1 120px!important}
#top span{white-space:nowrap}small,.g small,#hv .mi small{color:var(--mut)}
#nv{padding:6px 4px calc(6px + env(safe-area-inset-bottom,0px))!important}#nv button{flex:1 1 0!important;min-width:0;min-height:56px;font-size:12px!important;line-height:1.7;padding:4px 0!important;border-radius:14px}
.tr{gap:6px}.tr>div{min-width:0;padding:8px 2px!important;font-size:11px!important}#pf{overflow:hidden}
@keyframes rise{from{opacity:0;transform:translateY(10px)}}@keyframes pop{from{transform:scale(.6);opacity:0}}@keyframes fade{from{opacity:0}}@keyframes check{50%{filter:brightness(1.35)}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}`;
const add = () => { const s = document.createElement('style'); s.textContent = css; document.head.append(s); };
add();
})();
