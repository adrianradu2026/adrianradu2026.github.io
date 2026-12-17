// Întrebările quizului pentru aplicația cu pendule (română). Perioada exactă: T = 4√(L/g) K(sin(θ0/2)).
const G=9.80665,AGM=(a,b)=>{while(Math.abs(a-b)>1e-15){[a,b]=[(a+b)/2,Math.sqrt(a*b)];}return a;},
 TP=(L,d)=>4*Math.sqrt(L/G)*Math.PI/2/AGM(1,Math.cos(d*Math.PI/360));
const QUIZ=[
 {q:'În modelul armonic (amplitudini mici), perioada pendulului simplu depinde de…',o:['lungime și g, atât','lungime, g și masa corpului','lungime, g și amplitudine'],a:0,
  e:'Pentru sin θ ≈ θ, ecuația θ″ = −(g/L)θ dă T<sub>0</sub> = 2π√(L/g): nu apar nici masa (se simplifică în ecuația de mișcare), nici amplitudinea.'},
 {q:'La amplitudine mare, perioada reală a pendulului, comparată cu cea armonică T<sub>0</sub>, este…',o:['mai mare','mai mică','aceeași'],a:0,
  e:'Deoarece sin θ < θ, momentul forței de revenire este mai mic decât în modelul armonic, pendulul este accelerat mai puțin și îi trebuie mai mult timp pentru o oscilație: T > T<sub>0</sub>, cu 7,3% la 60° și cu 18% la 90°.'},
 {q:'Prezice, apoi verifică în tabel: toate pendulele sunt lăsate liber de la θ<sub>0</sub> = 60°. Abaterea relativă (T − T<sub>0</sub>)/T<sub>0</sub> este…',o:['aceeași pentru toate pendulele','cea mai mare la pendulul cel mai lung','cea mai mare la pendulul cel mai scurt'],a:0,
  e:'T = 4√(L/g) K(sin(θ<sub>0</sub>/2)) și T<sub>0</sub> = 2π√(L/g) au același factor √(L/g), deci raportul lor depinde doar de θ<sub>0</sub>.'},
 {q:'Prezice, apoi verifică în tabel: la același θ<sub>0</sub> = 60°, abaterea absolută T − T<sub>0</sub> este…',o:['cea mai mare la pendulul cel mai lung','aceeași pentru toate pendulele','cea mai mare la pendulul cel mai scurt'],a:0,
  e:'Abaterea relativă este aceeași, deci cea absolută, (T/T<sub>0</sub> − 1)·T<sub>0</sub>, crește odată cu T<sub>0</sub>, adică precum √L.'},
 {make(){return{q:'Măsoară în aplicație: N = 1, L<sub>max</sub> = 2 m, θ<sub>0</sub> = 90°. Cât este perioada numerică T?',a:TP(2,90),u:'s',tol:0.005,
  e:`O citești în tabel: T = ${qf(TP(2,90))} s, față de T<sub>0</sub> = ${qf(2*Math.PI*Math.sqrt(2/G))} s în modelul armonic (se acceptă 0,5%).`};}},
 {make(){return{q:'Măsoară în aplicație: N = 1, L<sub>max</sub> = 1 m, θ<sub>0</sub> = 45°. Cât este perioada numerică T?',a:TP(1,45),u:'s',tol:0.005,
  e:`T = ${qf(TP(1,45))} s, cu circa ${qf((TP(1,45)/(2*Math.PI/Math.sqrt(G))-1)*100,2)}% mai mare decât T<sub>0</sub> = ${qf(2*Math.PI/Math.sqrt(G))} s (se acceptă 0,5%).`};}},
 {make(){const L=qr(5,30)/10,T=2*Math.PI*Math.sqrt(L/G);return{q:`Calculează: cât este perioada unui pendul de lungime L = ${qf(L)} m în modelul armonic? (g = 9,80665 m/s²)`,a:T,u:'s',tol:0.01,
  e:`T<sub>0</sub> = 2π√(L/g) = ${qf(T)} s. O poți compara cu coloana T<sub>0</sub> din tabel.`};}},
 {make(){const N=qr(3,10),L=qr(10,30)/10,d=L/(2*(N-1))*100;return{q:`Calculează: N = ${N} pendule cu lungimile în progresie aritmetică și L<sub>max</sub> = ${qf(L)} m. Cel mai scurt trebuie să aibă cel puțin L<sub>max</sub>/2. Cât este pasul maxim permis Δ, în cm?`,a:d,u:'cm',tol:0.01,
  e:`L<sub>N</sub> = L<sub>max</sub> − (N − 1)Δ ≥ L<sub>max</sub>/2 dă Δ ≤ L<sub>max</sub>/[2(N − 1)] = ${qf(d)} cm.`};}}
];
