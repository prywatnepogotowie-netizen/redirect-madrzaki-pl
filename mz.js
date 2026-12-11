// Mądrzaki – wspólne: nagłówek, stopka, silnik quizu
var EMBED=/[?&]embed=1/.test(location.search);
(function(){
const H='<header class="top"><a class="logo" href="index.html">🦉 Mądr<span>zaki</span></a><nav><a href="klasa.html">🎒 Klasa</a><a href="matematyka.html">Matematyka</a><a href="egzamin.html">Egzamin 8</a><a href="w-glowie.html">W głowie</a><a href="angielski.html">Angielski</a><a href="finanse.html">Finanse</a><a href="pro.html" style="color:var(--y);font-weight:800">⭐ Pro</a><a href="kontakt.html">Kontakt</a></nav></header>';
const F='<footer class="foot">Mądrzaki – nauka dla 10–17 lat. Dla młodszych: <a href="https://bystrzaki.online">Bystrzaki</a>.<br>MedKrak Sp. z o.o., ul. Ujastek 1, 31-752 Kraków · NIP 9452286086 · KRS 0001083404 · tel. 536 465 050 · <a href="mailto:kontakt@bystrzaki.online">kontakt@bystrzaki.online</a><br><a href="kontakt.html">Dane kontaktowe i prywatność</a> · <a href="regulamin.html">Regulamin</a> · <a href="pro.html">Mądrzaki Pro</a></footer>';

document.addEventListener('DOMContentLoaded',()=>{if(EMBED){document.body.classList.add('embed');return}document.body.insertAdjacentHTML('afterbegin',H);document.body.insertAdjacentHTML('beforeend',F)});
})();
const MZ={
 rnd:(a,b)=>a+Math.floor(Math.random()*(b-a+1)),
 pick:a=>a[Math.floor(Math.random()*a.length)],
 shuf:a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a},
 gcd:(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a||1},
 fmt:x=>{if(typeof x==='string')return x;const r=Math.round(x*1000)/1000;return String(r).replace('.',',')},
 parse:s=>{s=String(s).trim().replace(/\s/g,'').replace(',','.').replace('−','-');
   let m=s.match(/^(-?\d+)\s*(\d+)\/(\d+)$/);
   m=s.match(/^(-?\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/);if(m)return +m[1]/+m[2];
   if(s===''||isNaN(+s))return NaN;return +s},
 save:(k,v)=>{try{localStorage.setItem('mz-'+k,JSON.stringify(v))}catch(e){}},
 load:(k,d)=>{try{const v=localStorage.getItem('mz-'+k);return v?JSON.parse(v):d}catch(e){return d}},
 // quiz: qs = [{q, opts?, a, ex}] ; a = index (mc) lub liczba/tekst (otwarte)
 quiz(el,qs,o={}){
  let i=0,ok=0,wrong=[],t0=Date.now(),timer=null,left=o.time||0,done=false;
  const box=document.createElement('div');el.innerHTML='';el.appendChild(box);
  const finish=()=>{if(done)return;done=true;clearInterval(timer);
   const pct=Math.round(ok/qs.length*100);
   let h=`<div class="card"><div class="big">${ok} / ${qs.length}</div><p>${pct}% ${pct>=90?'🏆 Mistrzostwo!':pct>=70?'💪 Bardzo dobrze!':pct>=50?'👍 Nieźle, ćwicz dalej.':'📚 Warto powtórzyć temat.'}</p><p class="mut">Czas: ${Math.round((Date.now()-t0)/60000)} min</p>`;
   if(wrong.length){h+='<h3>Omówienie błędów</h3>';wrong.forEach(w=>{h+=`<div class="card" style="margin:8px 0;background:var(--card2)"><b>${w.q.q}</b><br>Twoja odpowiedź: <span style="color:var(--bad)">${w.your}</span><br>Poprawna: <span style="color:var(--ok)">${w.good}</span>${w.q.ex?'<br><span class="mut">'+w.q.ex+'</span>':''}</div>`})}
   h+=`<div class="row" style="margin-top:12px"><button class="btn" id="mzAgain">Jeszcze raz</button>${o.back?'<button class="btn sec" id="mzBack">Wróć</button>':''}</div></div>`;
   box.innerHTML=h;box.querySelector('#mzAgain').onclick=()=>o.again?o.again():MZ.quiz(el,qs,o);
   if(o.back)box.querySelector('#mzBack').onclick=o.back;
   if(o.onEnd)o.onEnd(ok,qs.length);};
  const goodTxt=q=>q.opts?q.opts[q.a]:MZ.fmt(q.a);
  const show=()=>{if(i>=qs.length)return finish();const q=qs[i];
   let h=`<div class="card"><div class="row mut"><span>Zadanie ${i+1} z ${qs.length}</span><span style="margin-left:auto" id="mzT"></span></div><div class="bar"><i style="width:${i/qs.length*100}%"></i></div><div class="q">${q.q}</div>`;
   if(q.opts)h+='<div class="opts">'+q.opts.map((x,k)=>`<button class="opt" data-k="${k}">${'ABCDEF'[k]}. ${x}</button>`).join('')+'</div>';
   else h+=`<div class="row"><input type="text" id="mzIn" inputmode="${q.txt?'text':'decimal'}" autocomplete="off" placeholder="Twoja odpowiedź" style="flex:1;min-width:160px"><button class="btn" id="mzOk">Sprawdź</button></div>${q.hint?'<p class="mut" style="font-size:13px">'+q.hint+'</p>':''}`;
   h+=`<div class="fb" id="mzFb"></div><div class="row" style="margin-top:12px"><button class="btn hide" id="mzNx">Dalej ▶</button>${o.exam?'':''}</div></div>`;
   box.innerHTML=h;
   const fb=box.querySelector('#mzFb'),nx=box.querySelector('#mzNx');
   const res=(good,your)=>{if(good)ok++;else wrong.push({q,your,good:goodTxt(q)});
    if(o.exam){i++;show();return}
    fb.className='fb '+(good?'ok':'bad');fb.innerHTML=(good?'✅ Dobrze! ':'❌ Poprawna odpowiedź: <b>'+goodTxt(q)+'</b>. ')+(q.ex?'<br><span class="mut">'+q.ex+'</span>':'');
    nx.classList.remove('hide');nx.focus();if(o.speak&&q.say)o.speak(q.say)};
   nx.onclick=()=>{i++;show()};
   if(q.opts)box.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{if(box.dataset.lock)return;const k=+b.dataset.k,g=k===q.a;
     if(!o.exam){box.querySelectorAll('.opt').forEach(x=>x.disabled=true);b.classList.add(g?'ok':'bad');box.querySelectorAll('.opt')[q.a].classList.add('ok')}
     res(g,q.opts[k])});
   else{const inp=box.querySelector('#mzIn'),go=()=>{const v=inp.value;if(!v.trim())return;let g;
      if(q.txt){const n=s=>s.trim().toLowerCase().replace(/[.!?]/g,'').replace(/\s+/g,' ').replace(/’/g,"'");g=[].concat(q.a).some(a=>n(a)===n(v))}
      else{const p=MZ.parse(v);g=Math.abs(p-q.a)<(q.tol||0.001)}
      inp.disabled=true;box.querySelector('#mzOk').disabled=true;res(g,v)};
     box.querySelector('#mzOk').onclick=go;inp.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();if(!inp.disabled)go();else nx.click()}};setTimeout(()=>inp.focus(),50)}
   upT()};
  const upT=()=>{const t=box.querySelector('#mzT');if(t&&o.time){t.textContent='⏱ '+Math.floor(left/60)+':'+String(left%60).padStart(2,'0')}};
  if(o.time)timer=setInterval(()=>{left--;upT();if(left<=0){while(i<qs.length){wrong.push({q:qs[i],your:'(brak – koniec czasu)',good:goodTxt(qs[i])});i++}finish()}},1000);
  show();
 }
};
// ——— Panel obok (metody liczenia) ———
MZ.side=function(url,title){MZ.bpClose&&MZ.bpClose();let p=document.getElementById('mzSide');
 if(!p){const st=document.createElement('style');st.textContent='#mzSide{position:fixed;left:0;right:0;bottom:0;height:62vh;z-index:61;background:#0f172a;border-top:4px solid #db2777;display:flex;flex-direction:column;box-shadow:0 -10px 30px #0009}#mzSide header{display:flex;align-items:center;gap:8px;padding:8px 12px;background:#1e293b}#mzSide header b{flex:1;font-size:15px}#mzSide header button{border:0;border-radius:10px;padding:8px 12px;font:700 14px sans-serif;cursor:pointer;background:#334155;color:#fff}#mzSide iframe{flex:1;border:0;width:100%;background:#0f172a}@media(min-width:900px){#mzSide{left:auto;top:0;height:100vh;width:44vw;border-top:0;border-left:4px solid #db2777}body.side-on{margin-right:44vw}}@media(max-width:899px){body.side-on{padding-bottom:64vh}}';document.head.appendChild(st);
  document.body.insertAdjacentHTML('beforeend','<div id="mzSide"><header><b id="mzSideT"></b><a id="mzSideO" target="_blank" style="font-size:13px">↗ pełny ekran</a><button id="mzSideX">✕ Zamknij</button></header><iframe id="mzSideF"></iframe></div>');p=document.getElementById('mzSide');document.getElementById('mzSideX').onclick=MZ.sideClose}
 document.getElementById('mzSideT').textContent=title||'';document.getElementById('mzSideF').src=url;document.getElementById('mzSideO').href=url.replace(/[?&]embed=1/,'').replace('?&','?');p.style.display='flex';document.body.classList.add('side-on')};
MZ.sideClose=function(){const p=document.getElementById('mzSide');if(p){p.style.display='none';document.getElementById('mzSideF').src='about:blank'}document.body.classList.remove('side-on')};
// ——— Brudnopis ———
document.addEventListener('DOMContentLoaded',()=>{
 if(EMBED)return;
 const st=document.createElement('style');st.textContent='body.side-on .fbw-tab{display:none!important}#bpBtn{position:fixed;right:14px;bottom:14px;z-index:50;border:0;border-radius:99px;padding:12px 16px;font:800 15px "Plus Jakarta Sans",sans-serif;background:#facc15;color:#1e1b05;box-shadow:0 6px 20px #0008;cursor:pointer}#bp{position:fixed;left:0;right:0;bottom:0;height:46vh;z-index:60;background:#fffdf5;border-top:4px solid #facc15;display:none;touch-action:none}#bp.on{display:block}#bp canvas{width:100%;height:100%;display:block;background-image:linear-gradient(#e5e7eb 1px,transparent 1px),linear-gradient(90deg,#e5e7eb 1px,transparent 1px);background-size:24px 24px}#bpBar{position:absolute;top:8px;right:8px;display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end}#bpQ{position:absolute;left:10px;top:10px;max-width:55%;font:800 18px "Plus Jakarta Sans",sans-serif;color:#0f172a;background:#fef3c7;border-radius:10px;padding:6px 10px;pointer-events:none}#bpQ:empty{display:none}@media(min-width:900px){#bp{left:auto;top:0;height:100vh;width:44vw;border-top:0;border-left:4px solid #facc15}body.side-on{margin-right:44vw}}@media(max-width:899px){body.side-on{padding-bottom:48vh}}#bpBar button{border:0;border-radius:10px;padding:8px 12px;font:700 14px sans-serif;cursor:pointer;background:#1e293b;color:#fff}#bpBar button.c{width:34px;padding:0;height:34px}';
 document.head.appendChild(st);
 document.body.insertAdjacentHTML('beforeend','<button id="bpBtn">✏️ Brudnopis</button><div id="bp"><canvas id="bpC"></canvas><div id="bpQ"></div><div id="bpBar"><button class="c" data-c="#1e293b" style="background:#1e293b">●</button><button class="c" data-c="#2563eb" style="background:#2563eb">●</button><button class="c" data-c="#dc2626" style="background:#dc2626">●</button><button id="bpG">🧽</button><button id="bpX">🗑 Wyczyść</button><button id="bpZ">✕ Zamknij</button></div></div>');
 const bp=document.getElementById('bp'),c=document.getElementById('bpC'),x=c.getContext('2d');let col='#1e293b',er=false,dn=false,lx,ly,data=null;
 const fit=()=>{const r=c.getBoundingClientRect(),d=devicePixelRatio||1;if(c.width)data=c.toDataURL();c.width=r.width*d;c.height=r.height*d;x.setTransform(d,0,0,d,0,0);x.lineCap=x.lineJoin='round';if(data){const im=new Image();im.onload=()=>x.drawImage(im,0,0,r.width,r.height);im.src=data}};
 const curQ=()=>{const qs=[...document.querySelectorAll('.q')].filter(e=>e.offsetParent);return qs[qs.length-1]};
 const showQ=()=>{const q=curQ(),t=q?q.textContent.trim().slice(0,90):'',e=document.getElementById('bpQ');if(e.textContent!==t)e.textContent=t};
 const close=()=>{bp.classList.remove('on');document.body.classList.remove('side-on')};
 document.getElementById('bpBtn').onclick=()=>{if(bp.classList.contains('on')){close();return}MZ.sideClose&&MZ.sideClose();bp.classList.add('on');document.body.classList.add('side-on');fit();showQ();const q=curQ();if(q&&innerWidth<900)q.scrollIntoView({block:'start',behavior:'smooth'})};
 new MutationObserver(ms=>{if(bp.classList.contains('on')&&ms.some(m=>!bp.contains(m.target)))showQ()}).observe(document.body,{childList:true,subtree:true});
 MZ.bpClose=close;
 document.getElementById('bpZ').onclick=close;
 document.getElementById('bpX').onclick=()=>{x.clearRect(0,0,c.width,c.height);data=null};
 document.getElementById('bpG').onclick=e=>{er=!er;e.target.style.background=er?'#facc15':'#1e293b'};
 bp.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{col=b.dataset.c;er=false;document.getElementById('bpG').style.background='#1e293b'});
 const p=e=>{const r=c.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
 c.onpointerdown=e=>{dn=true;[lx,ly]=p(e);c.setPointerCapture(e.pointerId)};
 c.onpointermove=e=>{if(!dn)return;const[nx,ny]=p(e);x.globalCompositeOperation=er?'destination-out':'source-over';x.strokeStyle=col;x.lineWidth=er?26:3;x.beginPath();x.moveTo(lx,ly);x.lineTo(nx,ny);x.stroke();lx=nx;ly=ny};
 c.onpointerup=c.onpointercancel=()=>dn=false;
});
(function(){try{if(window.__bzHit)return;var s=document.createElement('script');s.src='/stat.js?v=1';s.defer=true;document.head.appendChild(s)}catch(e){}})();
(function(){if(/[?&]embed=1/.test(location.search))return;try{var f=document.createElement('script');f.src='/feedback.js?v=20261211';f.defer=true;document.head.appendChild(f)}catch(e){}})();
// ——— Mądrzaki Pro (kod MZ1 podpisany ECDSA P-256, sprawdzany w przeglądarce) ———
(function(){
 const PUBS=["MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEIVF7x80L4wFE2uxjbw2EkJZ+R4wVFJXFEG288olTgjE+P4S9hpuf3R5jaT3UjAbV5AMGk0n0PpBpkynEKLPp+g==","MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAE5adQcec1w4sjwEVdq3tW7y/btd5d8DEw86x/O3c+8pec+ds1QjBrcxHQNJZQXaXJsYGl3+KArWUIDz/qUAeuKg=="];
 const today=()=>new Date().toISOString().slice(0,10);
 function b64u(s){s=s.replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';const b=atob(s),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return a}
 async function verify(code){if(!code||!/^MZ1\./.test(code)||!window.crypto||!crypto.subtle)return null;const p=code.split('.');if(p.length!==3)return null;
  try{for(const pub of PUBS){const k=await crypto.subtle.importKey('spki',b64u(pub),{name:'ECDSA',namedCurve:'P-256'},false,['verify']);
   if(await crypto.subtle.verify({name:'ECDSA',hash:'SHA-256'},k,b64u(p[2]),b64u(p[1]))){const d=JSON.parse(new TextDecoder().decode(b64u(p[1])));if(!/^z[my]$/.test(d.p))return null;return d.e<today()?{expired:true,e:d.e}:d}}}catch(e){}return null}
 MZ.isPro=()=>{const e=MZ.load('pro-exp',null);return !!e&&e>=today()};
 MZ.proExp=()=>MZ.load('pro-exp',null);
 MZ.activatePro=async code=>{code=(code||'').trim().replace(/\s+/g,'');const d=await verify(code);if(d&&!d.expired){MZ.save('pro',code);MZ.save('pro-exp',d.e)}return d};
 MZ.proReady=verify(MZ.load('pro',null)).then(d=>{if(d&&!d.expired)MZ.save('pro-exp',d.e);else{try{localStorage.removeItem('mz-pro-exp')}catch(e){}}return MZ.isPro()});
 MZ.daily=(k,n)=>{if(MZ.isPro())return true;const t=today(),o=MZ.load('daily',{});if(o.d!==t){o.d=t;o.c={}}const c=o.c[k]||0;if(c>=n)return false;o.c[k]=c+1;MZ.save('daily',o);return true};
 MZ.lockHTML=(what,why)=>`<div class="card" style="border-color:var(--y);text-align:center;margin-top:10px"><div class="ic">🔒</div><h3>${what}</h3><p>${why||'To jest w Mądrzaki Pro.'} Pro: od 14,99 zł za miesiąc, bez reklam i bez automatycznego odnawiania.</p><div class="row" style="justify-content:center;margin-top:10px"><a class="btn" href="pro.html" target="_top">⭐ Zobacz Mądrzaki Pro</a><a class="btn sec" href="pro.html#mam-kod" target="_top">Mam kod</a></div></div>`;
 MZ.lockBadge=()=>MZ.isPro()?'':' 🔒';
})();
