// Self-assessment quiz shared by the apps. The app page defines QUIZ (list of questions) and calls quiz(button).
// Question: {q, o:[options], a:index of the right option, e:explanation}  or
//           {q, a:number, tol:relative tolerance (or abs: absolute), u:unit, e}; q/a/e may be returned by make() (new values at each attempt).
// helpers for the question files: random value a..b with step s; number with p significant digits, decimal comma in RO/ES
const qr=(a,b,s=1)=>a+s*Math.floor(Math.random()*((b-a)/s+1));
const quizLang=document.documentElement.lang.toLowerCase().split('-')[0];
const qf=(x,p=4)=>{const t=+(+x).toPrecision(p)+'';return (quizLang==='ro'||quizLang==='es')?t.replace('.',','):t;};
function quiz(btn){
  const L={ro:['Testează-te','Întrebarea','din','Verifică','Următoarea','Corect!','Greșit.','Răspunsul corect:','Scor final:','Încearcă din nou (alte valori)','Închide','Minimizează','Alege un răspuns.','Scrie un număr.','Scrie doar numărul, fără unități (de exemplu 3,25 sau 1,2e-3).'],
           es:['Ponte a prueba','Pregunta','de','Comprobar','Siguiente','¡Correcto!','Incorrecto.','Respuesta correcta:','Puntuación final:','Intentar de nuevo (otros valores)','Cerrar','Minimizar','Elige una respuesta.','Escribe un número.','Escribe solo el número, sin unidades (por ejemplo 3,25 o 1,2e-3).']
          }[quizLang]||['Test yourself','Question','of','Check','Next','Correct!','Wrong.','Correct answer:','Final score:','Try again (new values)','Close','Minimise','Choose an answer.','Enter a number.','Enter the number only, without units (for example 3.25 or 1.2e-3).'];
  const st=document.createElement('style');st.textContent=`
#qz{position:fixed;left:16px;bottom:16px;width:min(400px,calc(100vw - 32px));max-height:75vh;display:none;flex-direction:column;background:var(--panel);border:1px solid var(--line);border-radius:10px;box-shadow:0 8px 30px rgba(0,0,0,.5);z-index:50;font-size:15px}
#qz .hd{display:flex;align-items:center;gap:8px;padding:8px 12px;border-bottom:1px solid var(--line);cursor:move;user-select:none;touch-action:none;font-weight:600}
#qz .hd span{flex:1;white-space:nowrap}#qz .hd button{flex:none;width:auto;background:none;min-height:0;padding:0 6px;font-size:18px;color:var(--dim)}
#qz .bd{padding:12px 14px;overflow:auto}#qz .bd p{margin:0 0 10px}
#qz label{display:flex;gap:8px;align-items:flex-start;font-size:15px;color:var(--ink);margin:0 0 8px;cursor:pointer}#qz label input{flex:none;width:16px;height:16px;margin:4px 0 0;accent-color:var(--sky)}
#qz input[type=text]{font:inherit;color:var(--ink);background:var(--bg);border:1px solid var(--line);border-radius:8px;padding:6px 10px;width:140px}
#qz .ex{color:var(--dim);font-size:14px;text-align:justify}#qz .ok{color:#8be36b;font-weight:600}#qz .no{color:#ff5c8a;font-weight:600}
#qz .bd>button{width:auto;margin-top:6px;padding:0 18px}`;document.head.append(st);
  const w=document.createElement('div');w.id='qz';w.setAttribute('role','dialog');w.setAttribute('aria-label',L[0]);w.innerHTML=`<div class="hd"><span>${L[0]}</span><button type="button" title="${L[11]}" aria-label="${L[11]}" aria-expanded="true">–</button><button type="button" title="${L[10]}" aria-label="${L[10]}">×</button></div><div class="bd"></div>`;
  document.body.append(w);const bd=w.querySelector('.bd'),[bm,bx]=w.querySelectorAll('.hd button');
  let Q,i,score;
  // what the student typed -> its value ([] = not a number). Accepts 3.25, 3,25, -2, 1.2e-3, 1,2·10^-3, 1.2×10⁻³.
  // A single separator (point or comma) is always the decimal mark, so "1,234" means 1.234 and never 1234;
  // thousands separators are recognised only when unambiguous: 1.234.567, 1,234,567, 1.234,5 or 1,234.5.
  const SUP={'⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9','⁻':'-','⁺':'+'};
  function read(t){
    t=t.trim().replace(/\s+/g,'').replace(/[−–]/g,'-').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]/g,c=>SUP[c]).replace(/[×x·*]10\^?/i,'e');
    const m=/^([+-]?)(\d*[.,]?\d*|\d{1,3}(?:([.,])\d{3})+(?:(?!\3)[.,]\d*)?)(e[+-]?\d+)?$/i.exec(t);
    if(!m||!/\d/.test(m[2]))return [];
    let n=m[2];if(m[3]){const d=n.lastIndexOf(m[3]===','?'.':',');n=(d<0?n:n.slice(0,d)).split(m[3]).join('')+(d<0?'':'.'+n.slice(d+1));}else n=n.replace(',','.');
    const v=parseFloat(m[1]+n+(m[4]||''));return Number.isFinite(v)?[v]:[];
  }
  const fmt=x=>{const t=+x.toPrecision(4)+'';return (quizLang==='ro'||quizLang==='es')?t.replace('.',','):t;};
  function start(){Q=QUIZ.map(o=>{o=o.make?{...o,...o.make()}:{...o};
    if(o.o){const k=o.o.map((_,j)=>j);for(let j=k.length-1;j>0;j--){const r=Math.floor(Math.random()*(j+1));[k[j],k[r]]=[k[r],k[j]];}o.o=k.map(j=>o.o[j]);o.a=k.indexOf(o.a);}   // options in uniformly random order (Fisher–Yates)
    return o;});i=0;score=0;show();}
  function show(){
    if(i===Q.length){bd.innerHTML=`<p><b>${L[8]} ${score} / ${Q.length}</b></p><button>${L[9]}</button>`;bd.querySelector('button').onclick=()=>{start();keep();};return;}
    const o=Q[i];
    bd.innerHTML=`<p><b>${L[1]} ${i+1} ${L[2]} ${Q.length}</b></p><p>${o.q}</p>`+
      (o.o?o.o.map((s,k)=>`<label><input type="radio" name="qa" value="${k}"><span>${s}</span></label>`).join(''):`<p><input type="text" inputmode="decimal"> ${o.u||''}</p>`)+
      `<div class="fb"></div><button>${L[3]}</button>`;
    const b=bd.querySelector('button'),warn=t=>{bd.querySelector('.fb').innerHTML=`<p class="no">${t}</p>`;keep();};
    b.onclick=()=>{
      let ok,right;
      if(o.o){const c=bd.querySelector('input:checked');if(!c){warn(L[12]);return;}ok=+c.value===o.a;right=o.o[o.a];}
      else{const t=bd.querySelector('input').value,vs=read(t);if(!vs.length){warn(t.trim()?L[14]:L[13]);return;}
        ok=vs.some(v=>Math.abs(v-o.a)<=(o.abs??Math.abs(o.a)*(o.tol??0.01))+1e-9*Math.max(1,Math.abs(o.a)));right=fmt(o.a)+(o.u==='°'?'':' ')+(o.u||'');}
      if(ok)score++;
      bd.querySelectorAll('input').forEach(e=>e.disabled=true);
      bd.querySelector('.fb').innerHTML=`<p>${ok?`<span class="ok">${L[5]}</span>`:`<span class="no">${L[6]}</span> ${L[7]} ${right}`}</p><p class="ex">${o.e}</p>`;
      b.textContent=L[4];b.disabled=true;b.onclick=null;setTimeout(()=>{b.disabled=false;b.onclick=()=>{i++;show();keep();};},500);keep();};
    const tx=bd.querySelector('input[type=text]');if(tx)tx.onkeydown=e=>{if(e.key==='Enter'&&!tx.disabled)b.click();};
  }
  if(typeof QUIZ==='undefined'||!QUIZ.length){btn.parentNode.hidden=true;w.remove();return;}
  btn.textContent=L[0];
  const keep=()=>{const r=w.getBoundingClientRect();if(!r.width||w.style.bottom!=='auto')return;w.style.left=Math.max(0,Math.min(r.left,innerWidth-r.width))+'px';w.style.top=Math.max(0,Math.min(r.top,innerHeight-r.height))+'px';};
  btn.onclick=()=>{w.style.display='flex';bd.style.display='';bm.setAttribute('aria-expanded','true');if(!Q)start();keep();};addEventListener('resize',keep);
  for(const k of['keydown','keyup','keypress'])w.addEventListener(k,e=>e.stopPropagation());addEventListener('keydown',e=>{if(e.key==='Escape')w.style.display='none';},true);
  bx.onclick=()=>{w.style.display='none';};
  bm.onclick=()=>{bd.style.display=bd.style.display?'':'none';bm.setAttribute('aria-expanded',String(!bd.style.display));keep();};
  const hd=w.querySelector('.hd');hd.onpointerdown=e=>{if(e.target.tagName==='BUTTON')return;const r=w.getBoundingClientRect(),dx=e.clientX-r.left,dy=e.clientY-r.top;
    hd.setPointerCapture(e.pointerId);hd.onpointermove=m=>{w.style.left=Math.max(0,Math.min(m.clientX-dx,innerWidth-r.width))+'px';w.style.top=Math.max(0,Math.min(m.clientY-dy,innerHeight-w.getBoundingClientRect().height))+'px';w.style.bottom='auto';};
    hd.onpointerup=hd.onpointercancel=()=>{hd.onpointermove=null;};};
}
