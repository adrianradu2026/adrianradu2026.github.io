// Window with the MATLAB and Python versions of the calculation of an app. The page loads the PROGRAM of the app (program.js in its folder:
// file names, texts in the three languages, make(parameters, matlab, {url}) with «key» for the texts), defines PAR() = current parameters and calls codeBox(button).
// Texts and the header shared by the programs; an app can have its own version of a text.
const CODE={text:{
en:{src:'Based on the application',par:'The parameters below are those set on the page when the program was generated.',app:'Results in the application (the last digits may differ slightly):',sP:'Parameters',sG:'Graphs',sA:'Animation',
 ani:'1 = with animation (needs a graphics window), 0 = without',g:'gravitational acceleration (m/s^2)',rt:'the motion is shown in real time',rp:'real time, then the motion is repeated',try:'Things to try:',gt:'t (s)',gx:'x (m)',gy:'y (m)'},
ro:{src:'Dupa aplicatia',par:'Parametrii de mai jos sunt cei alesi in pagina in momentul generarii programului.',app:'Rezultatele din aplicatie (ultimele cifre pot diferi putin):',sP:'Parametrii',sG:'Graficele',sA:'Animatia',
 ani:'1 = cu animatie (necesita o fereastra grafica), 0 = fara',g:'acceleratia gravitationala (m/s^2)',rt:'miscarea este redata in timp real',rp:'in timp real, apoi miscarea se repeta',try:'De incercat:',gt:'t (s)',gx:'x (m)',gy:'y (m)'},
es:{src:'Basado en la aplicacion',par:'Los parametros siguientes son los elegidos en la pagina al generar el programa.',app:'Resultados en la aplicacion (las ultimas cifras pueden diferir ligeramente):',sP:'Parametros',sG:'Graficas',sA:'Animacion',
 ani:'1 = con animacion (necesita una ventana grafica), 0 = sin ella',g:'aceleracion de la gravedad (m/s^2)',rt:'el movimiento se muestra en tiempo real',rp:'en tiempo real, luego el movimiento se repite',try:'Para probar:',gt:'t (s)',gx:'x (m)',gy:'y (m)'}},
 plain:t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,''),            // no diacritics
 num:x=>String(+x.toPrecision(10)),                                      // no rounding noise, such as 0.30000000000000004
 head:(K,url,eq,rows)=>['«title»',...eq,'','«src» '+url+' (Adrian Radu)','«par»','','«app»',...rows.map(s=>'  '+s)].map(s=>(K+' '+s).trimEnd()).join('\n')+'\n',
 tips:(K,n)=>`\n${K} «try»\n`+Array.from({length:n},(_,i)=>`${K} - «t${i+1}»\n`).join('')};
function codeBox(btn){
  const lang=document.documentElement.lang.slice(0,2),L={
    ro:['Programul MATLAB / Python','Programul face același calcul ca aplicația, cu parametrii aleși acum în pagină. Îl poți copia, modifica și folosi liber.','Copiază','Descarcă','Copiat.','Browserul a blocat copierea. Folosește „Descarcă”.','Închide','Necesită pachetele NumPy și Matplotlib.','Nu necesită niciun toolbox.'],
    es:['Programa MATLAB / Python','El programa hace el mismo cálculo que la aplicación, con los parámetros elegidos ahora en la página. Se puede copiar, modificar y usar libremente.','Copiar','Descargar','Copiado.','El navegador ha bloqueado la copia. Usa «Descargar».','Cerrar','Necesita los paquetes NumPy y Matplotlib.','No necesita ningún toolbox.']
  }[lang]||['MATLAB / Python program','The program does the same calculation as the application, with the parameters currently set on the page. You may copy, modify and use it freely.','Copy','Download','Copied.','The browser blocked copying. Use “Download”.','Close','Requires the NumPy and Matplotlib packages.','No toolbox is required.'];
  const st=document.createElement('style');st.textContent=`
#cdb,#cdw{--ml:#0b4a9e;--py:#b01030;--lt:#e6f4f0}#cdb{background:var(--lt);color:#073f3a}#cdb:hover{background:#fff}#cdb .ml{color:var(--ml)}#cdb .py{color:var(--py)}
#cdw{width:min(860px,calc(100vw - 24px));max-height:88vh;padding:0;overflow:hidden;color:var(--ink);background:var(--panel);border:1px solid var(--line);border-radius:10px;box-shadow:0 8px 30px rgba(0,0,0,.5);font-size:15px}
#cdw[open]{display:flex;flex-direction:column}#cdw::backdrop{background:rgba(0,0,0,.45)}
#cdw .hd{display:flex;align-items:center;gap:8px;padding:8px 14px;border-bottom:1px solid var(--line);font-weight:600}#cdw .hd span{flex:1}
#cdw .hd button{width:auto;background:none;min-height:0;padding:0 6px;font-size:20px;color:var(--dim)}
#cdw p{margin:10px 14px 0;color:var(--dim);font-size:14px}
#cdw .bar{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:10px 14px}#cdw .bar button{flex:none;width:auto;min-height:36px;padding:0 16px;font-size:15px}
#cdw .ml{--c:var(--ml)}#cdw .py{--c:var(--py)}#cdw .bar .ml,#cdw .bar .py{background:var(--lt);color:var(--c)}#cdw .bar [aria-pressed=true]{background:var(--c);color:#fff}#cdw .bar i{flex:1}
#cdw pre{flex:1;min-height:120px;margin:0;padding:10px 14px;overflow:auto;background:var(--bg);font:13.5px/1.5 Consolas,"Cascadia Mono",Menlo,monospace;tab-size:4}#cdw pre span{color:#8be36b}
#cdw .msg{margin:0;padding:6px 14px;min-height:34px;background:var(--lt);color:var(--c);font-weight:600}`;document.head.append(st);
  const w=document.createElement('dialog');w.id='cdw';w.setAttribute('aria-label',L[0]);
  w.innerHTML=`<div class="hd"><span>${L[0]}</span><button type="button" title="${L[6]}" aria-label="${L[6]}">×</button></div><p>${L[1]}</p>
<div class="bar"><button type="button" class="ml">MATLAB</button><button type="button" class="py">Python</button><i></i><button type="button">${L[2]}</button><button type="button">${L[3]}</button></div><pre tabindex="0"></pre><p class="msg" role="status"></p>`;
  document.body.append(w);
  const [bx,bm,bp,bc,bd]=w.querySelectorAll('button'),pre=w.querySelector('pre'),msg=w.querySelector('.msg');let matlab=true,code='';
  function show(m){
    matlab=m;bm.setAttribute('aria-pressed',m);bp.setAttribute('aria-pressed',!m);msg.textContent=m?L[8]:PROGRAM.scipy?L[7].replace('NumPy','NumPy, SciPy'):L[7];msg.className=m?'msg ml':'msg py';
    code=PROGRAM.make(PAR(),m,{url:document.querySelector('link[rel=canonical]').href}).replace(/«(\w+)»/g,(_,k)=>PROGRAM.text[lang][k]??CODE.text[lang][k]);
    pre.innerHTML=code.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/(^|  )([#%].*)$/gm,'$1<span>$2</span>');pre.scrollTop=0;}   // comments in another colour
  btn.innerHTML=L[0].replace('MATLAB','<span class="ml">MATLAB</span>').replace('Python','<span class="py">Python</span>');btn.onclick=()=>{show(matlab);w.showModal();};
  bm.onclick=()=>show(true);bp.onclick=()=>show(false);bx.onclick=()=>w.close();
  w.onclick=e=>{if(e.target===w)w.close();};                       // click outside the window
  bc.onclick=()=>navigator.clipboard.writeText(code).then(()=>{msg.textContent=L[4];},()=>{msg.textContent=L[5];});
  bd.onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([code],{type:'text/plain;charset=utf-8'}));a.download=PROGRAM.file[lang]+(matlab?'.m':'.py');a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);};
}
