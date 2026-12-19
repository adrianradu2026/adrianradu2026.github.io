// Întrebările quizului pentru efectul Faraday (română).
const QUIZ=[
 {q:"Cum trebuie orientat câmpul magnetic pentru a roti planul de polarizare prin efect Faraday?",o:["paralel cu direcția de propagare","perpendicular pe ea","nu contează"],a:0,e:"Contează componenta câmpului de-a lungul fasciculului."},
 {q:"Ce se întâmplă cu rotația dacă lumina se întoarce prin aceeași probă?",o:["se dublează","se anulează","rămâne aceeași"],a:0,e:"Efectul este nereciproc: sensul rotației este legat de câmp."},
 {q:"Prezice, apoi verifică: dacă inversezi sensul curentului, unghiul de stingere…",o:["se deplasează în sens opus","rămâne același","se deplasează în același sens"],a:0,e:"θ = V·B·L își schimbă semnul odată cu B."},
 {q:"Prezice, apoi verifică: pentru sticla flint, rotația în lumină albastră față de cea în lumină roșie este…",o:["mai mare","mai mică","egală"],a:0,e:"V crește spre lungimi de undă scurte."},
 {q:"Măsoară în aplicație: cu câte grade rotește bara de flint planul de polarizare la 5 A, cu laserul He–Ne? (aproximativ)",a:6.9,u:"°",tol:0.12,e:"θ = V·B·L ≈ 21 rad/(T·m) · 0,057 T · 0,1 m ≈ 0,12 rad."},
 {q:"Măsoară în aplicație: ce semn are rotația în cristalul TGG față de cea din sticla flint?",o:["opus","același","TGG nu rotește"],a:0,e:"TGG este paramagnetic: constanta Verdet este negativă."},
 {make(){const V=qr(4,30),B=qr(20,200),L=qr(5,20),t=V*B*1e-3*L*1e-2*180/Math.PI;return{q:`Calculează: V = ${V} rad/(T·m), B = ${B} mT, L = ${L} cm. Cât este unghiul de rotație (grade)?`,a:t,u:"°",tol:0.01,e:`θ = V·B·L = ${qf(t,4)}°.`};}},
 {make(){const s=qr(5,40)/100,L=[0.05,0.1,0.2][qr(0,2)],V=s*Math.PI/180*1000/L;return{q:`Calculează: panta dreptei φ(B) este ${qf(s,3)} °/mT pentru o probă de ${qf(L*100,3)} cm. Cât este constanta Verdet (rad/(T·m))?`,a:V,u:"rad/(T·m)",tol:0.01,e:`V = s·(π/180)·1000/L = ${qf(V,4)} rad/(T·m).`};}}
];
