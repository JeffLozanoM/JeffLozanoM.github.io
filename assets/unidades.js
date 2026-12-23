/* Vista por unidad para estudiantes que tienen "units" en su archivo cifrado.
   Las diapositivas viven cifradas en datos/ y solo se abren con el código. */
window.startUnits=async function(o,C){
const D=o.data,first=D.name.split(' ')[0],U=D.units[D.units.length-1];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const b64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const cache={};
async function load(u){
  if(cache[u.id])return cache[u.id];
  const r=await fetch('../datos/'+u.f,{cache:'no-store'});if(!r.ok)throw new Error('net');
  const f=await r.json();
  const base=await crypto.subtle.importKey('raw',new TextEncoder().encode(o.code),'PBKDF2',false,['deriveKey']);
  const key=await crypto.subtle.deriveKey({name:'PBKDF2',salt:b64(f.s),iterations:f.it,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['decrypt']);
  return cache[u.id]=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:b64(f.i)},key,b64(f.d))));
}
const st=document.createElement('style');st.textContent="#u{position:fixed;inset:0;overflow:auto;z-index:50;background:#FFFFFF;color:#003851;font:16px/1.5 'DM Sans',Arial,sans-serif}#u *{box-sizing:border-box}#u [hidden]{display:none!important}\n#u h1,#u h2,#u h3{font-family:'DM Serif Display',Georgia,serif;font-weight:400;margin:0;line-height:1.15}\n#u h1 i,#u h2 i{color:#8222A5}\n#u header{background:#003851;color:#fff}\n#u .u-in{max-width:900px;margin:0 auto;padding:14px 20px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}\n#u .u-mono{width:40px;height:40px;border-radius:50%;background:#8222A5;color:#fff;display:grid;place-items:center;font-family:'DM Serif Display',serif;flex:none}\n#u .u-who{display:flex;gap:10px;align-items:center;font-weight:700}\n#u nav{display:flex;gap:6px}\n#u nav button{background:transparent;border:0;color:#fff;font:700 15px 'DM Sans',sans-serif;padding:0 14px;min-height:44px;border-radius:99px;cursor:pointer}\n#u nav button[aria-current=page]{background:#fff;color:#003851}\n#u main{max-width:900px;margin:0 auto;padding:28px 20px 60px}\n#u .u-tag{font-size:13px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#8222A5}\n#u .u-hero h1{font-size:clamp(34px,6vw,48px);margin:4px 0 22px}\n#u .u-unit{background:#003851;color:#fff;border-radius:22px;padding:24px}\n#u .u-unit .u-tag{color:#D5DBE0}#u .u-unit h2{font-size:clamp(26px,4.5vw,36px);margin:6px 0 14px}\n#u .u-bar{height:8px;border-radius:9px;background:#D5DBE0;overflow:hidden}#u .u-bar i{display:block;height:100%;background:#8222A5;width:0}\n#u .u-unit small{display:block;margin-top:8px}\n#u .u-step{display:grid;grid-template-columns:48px minmax(0,1fr);gap:14px;margin-top:22px}\n#u .u-n{width:48px;height:48px;border-radius:50%;background:#8222A5;color:#fff;display:grid;place-items:center;font:22px 'DM Serif Display',serif}\n#u .u-box{background:#F3F5F7;border-radius:18px;padding:20px;min-width:0}\n#u .u-box h3{font-size:26px}#u .u-box p{margin:6px 0 12px}\n#u .u-chips{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px}#u .u-chips span{background:#fff;border-radius:99px;padding:6px 14px;font-size:14px}\n#u .u-btn{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 18px;border-radius:12px;border:2px solid #003851;background:#003851;color:#fff;font:700 15px 'DM Sans',sans-serif;text-decoration:none;cursor:pointer}\n#u .u-btn.u-o{background:transparent;color:#003851}#u .u-btn.u-p{background:#8222A5;border-color:#8222A5}\n#u label.u-done{display:flex;gap:10px;align-items:center;margin-top:14px;font-weight:700;min-height:44px;cursor:pointer}\n#u label.u-done input{width:22px;height:22px;accent-color:#8222A5}\n#u .u-viewer img{display:block;width:100%;aspect-ratio:16/9;border-radius:12px;border:1px solid #D5DBE0;background:#fff}\n#u .u-ctl{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:10px;flex-wrap:wrap}\n#u .u-viewer:fullscreen{background:#003851;padding:16px;display:flex;flex-direction:column;justify-content:center}\n#u .u-viewer:fullscreen img{height:calc(100vh - 100px);object-fit:contain;border:0;background:transparent}\n#u .u-viewer:fullscreen .u-ctl{color:#fff}#u .u-viewer:fullscreen .u-btn.u-o{color:#fff;border-color:#fff}\n#u .u-links{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin-top:12px}\n#u .u-row{background:#F3F5F7;border-radius:16px;padding:18px;display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;align-items:center}\n#u .u-empty{border:2px dashed #D5DBE0;border-radius:16px;padding:18px;margin-top:12px}\n\n#u header{background:#003851;color:#fff}\n#u h1,#u h3{color:#003851}#u h1 i{color:#8222A5}#u .u-unit h2{color:#fff}#u label.u-done{color:#003851}";document.head.append(st);
const root=document.createElement('div');root.id='u';document.body.append(root);
document.body.style.overflow='hidden';document.title='Mi espacio · '+first;
const K='jm-units-'+o.id;let P={};try{P=JSON.parse(localStorage.getItem(K))||{}}catch(e){}
const count=u=>['a','b','c'].filter(x=>(P[u.id]||{})[x]).length;
let cur=U,slides=[],n=0,view='home';
const $=s=>root.querySelector(s);
function shell(){
 root.innerHTML=`<header><div class="u-in"><div class="u-who"><span class="u-mono">JM</span><span>Jeeffry Montenegro<br><small>English Coach</small></span></div>
 <nav aria-label="Mi espacio">${[['home','Mi unidad'],['units','Unidades'],['prog','Progreso']].map(x=>`<button data-v="${x[0]}" aria-current="${x[0]==view?'page':'false'}">${x[1]}</button>`).join('')}<button data-out>Salir</button></nav></div></header><main></main>`;
 root.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{view=b.dataset.v;if(view=='home')cur=U;render()});
 $('[data-out]').onclick=()=>{try{localStorage.removeItem('jm-code');sessionStorage.removeItem('jm-code')}catch(e){}location.reload()};
}
function home(){
 const link=p=>`../${cur.w}?alumno=${encodeURIComponent(first)}#p${p}`;
 $('main').innerHTML=`<div class="u-hero"><div class="u-tag">Mi espacio</div><h1>Hello, <i>${esc(first)}</i></h1></div>
 <div class="u-unit"><div class="u-tag">${cur===U?'Tu unidad actual':'Repaso'} · ${esc(cur.n)}</div><h2>${esc(cur.t)}</h2><div class="u-bar"><i></i></div><small id="ct"></small></div>
 <div class="u-step"><span class="u-n">1</span><div class="u-box"><div class="u-tag">Antes de clase</div><h3>Prepárate</h3><p>${esc(cur.prep)}</p><div class="u-chips">${cur.chips.map(c=>`<span>${esc(c)}</span>`).join('')}</div><label class="u-done"><input type="checkbox" data-k="a"> Ya me preparé</label></div></div>
 <div class="u-step"><span class="u-n">2</span><div class="u-box"><div class="u-tag">En clase</div><h3>La presentación</h3><p>Las diapositivas de tu clase, para verlas o repasarlas.</p>
  <div class="u-viewer"><img alt="" hidden><p id="ld">Abriendo la presentación…</p><div class="u-ctl" hidden><button class="u-btn u-o" id="pv">← Anterior</button><b id="pg"></b><button class="u-btn" id="nx">Siguiente →</button><button class="u-btn u-o" id="fs">Pantalla completa</button></div></div>
  <label class="u-done"><input type="checkbox" data-k="b"> Ya tuve la clase</label></div></div>
 <div class="u-step"><span class="u-n">3</span><div class="u-box"><div class="u-tag">Después de clase</div><h3>Tarea y práctica</h3><p><b>Tarea:</b> ${esc(cur.hw)}</p>
  <a class="u-btn u-p" href="${link(cur.hwp)}" target="_blank" rel="noopener">Hacer la tarea</a>
  <a class="u-btn u-o" id="wa" target="_blank" rel="noopener">Enviar a mi profe</a>
  <p style="margin-top:18px">Si quieres repasar, practica cada parte:</p><div class="u-links">${cur.parts.map((t,i)=>`<a class="u-btn u-o" target="_blank" rel="noopener" href="${link(i+1)}">${i+1}. ${esc(t)}</a>`).join('')}</div>
  <label class="u-done"><input type="checkbox" data-k="c"> Ya envié mi tarea</label></div></div>`;
 $('#wa').href='https://wa.me/'+C.whatsapp+'?text='+encodeURIComponent('Hola profe, soy '+first+'. Le envío mi tarea de '+cur.n+'.');
 const upd=()=>{const k=count(cur);$('.u-bar i').style.width=k/3*100+'%';$('#ct').textContent=k+' de 3 pasos completados'};
 root.querySelectorAll('[data-k]').forEach(c=>{c.checked=!!(P[cur.id]||{})[c.dataset.k];c.onchange=()=>{(P[cur.id]=P[cur.id]||{})[c.dataset.k]=c.checked;try{localStorage.setItem(K,JSON.stringify(P))}catch(e){}upd()}});upd();
 const u=cur,vw=$('.u-viewer'),img=$('.u-viewer img');
 load(u).then(x=>{if(!vw.isConnected)return;slides=x.slides;n=0;$('#ld').remove();img.hidden=false;$('.u-ctl').hidden=false;
  $('#pv').onclick=()=>go(n-1);$('#nx').onclick=()=>go(n+1);
  $('#fs').onclick=()=>{document.fullscreenElement?document.exitFullscreen():vw.requestFullscreen()};if(!document.fullscreenEnabled)$('#fs').hidden=true;go(0)})
 .catch(()=>{if(vw.isConnected)$('#ld').textContent='No se pudo abrir la presentación. Revisa tu internet y vuelve a entrar.'});
}
function go(i){n=Math.max(0,Math.min(slides.length-1,i));const img=$('.u-viewer img');img.src='data:image/jpeg;base64,'+slides[n];img.alt='Diapositiva '+(n+1);$('#pg').textContent=(n+1)+' / '+slides.length}
addEventListener('keydown',e=>{if(view!='home'||!slides.length||!$('.u-viewer img'))return;if(e.key=='ArrowRight')go(n+1);if(e.key=='ArrowLeft')go(n-1)});
function list(prog){
 $('main').innerHTML=`<div class="u-hero"><h1>${prog?'Mi <i>progreso</i>':'Mis <i>unidades</i>'}</h1></div><div style="display:grid;gap:12px">${D.units.slice().reverse().map(u=>`<div class="u-row"><div><div class="u-tag">${esc(u.n)}${u===U?' · actual':''}</div><h3>${esc(u.t)}</h3>${prog?`<p style="margin:4px 0 0">${count(u)} de 3 pasos completados</p>`:''}</div>${prog?'':`<button class="u-btn" data-u="${esc(u.id)}">Abrir</button>`}</div>`).join('')}</div><div class="u-empty">${prog?'Tu progreso se guarda en este dispositivo.':'Las unidades terminadas quedan aquí para repasar.'}</div>`;
 root.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>{cur=D.units.find(u=>u.id==b.dataset.u);view='home';render()});
}
function render(){slides=[];shell();view=='home'?home():list(view=='prog');root.scrollTop=0}
render();
};
