// Întrebările quizului pentru laboratorul constanta de torsiune (română).
const GM={st:79e9,br:37e9,cu:45e9,al:26e9,w:161e9},GV=9.8055,R=0.04,KW=(G,d,L)=>Math.PI*G*(d/1000)**4/(32*L/100),
 ANG=(G,d,L,m)=>2*m/1000*GV*R/KW(G,d,L)*180/Math.PI,KEYS=["st","br","cu","al","w"];
const QUIZ=[
 {q:"Pentru un fir cu diametrul d și lungimea L, constanta de torsiune K = πGd⁴/(32L). Dacă dublezi diametrul, K…",o:["devine de 16 ori mai mare", "se dublează", "devine de 4 ori mai mare"],a:0,
  e:"K ∝ d⁴: straturile exterioare ale firului sunt forfecate cel mai mult și contribuie cel mai mult; dublarea lui d înmulțește K cu 2⁴ = 16. De aceea d trebuie măsurat cel mai precis: 4Δd/d intră în incertitudinea lui G."},
 {q:"Cele două mase acționează asupra tamburului prin fire care trag în sensuri opuse. Această dispunere…",o:["produce un cuplu pur, fără forță rezultantă asupra firului", "dublează tensiunea din fir și îl face mai rigid", "elimină abaterea de zero a acului pe cadran"],a:0,
  e:"Două forțe egale, opuse și paralele, aplicate la capetele unui diametru, formează un cuplu: răsucesc firul fără să-l tragă lateral."},
 {q:"Prezice, apoi verifică: același material și același diametru, dar lungimea firului se dublează (25 cm → 50 cm). Pentru aceleași mase, unghiul de răsucire…",o:["se dublează", "se înjumătățește", "nu se schimbă"],a:0,
  e:"K ∝ 1/L, deci un fir mai lung este mai moale la torsiune: același moment produce un unghi de două ori mai mare."},
 {q:"Prezice, apoi verifică: reprezinți momentul M în funcție de citirea α pe cadran. Dreapta…",o:["are panta K și poate să nu treacă prin origine", "are panta K și trebuie să treacă exact prin origine", "nu este o dreaptă, ci o parabolă prin origine"],a:0,
  e:"M = K(α − α<sub>0</sub>): panta este K, iar ordonata la origine reflectă doar abaterea de zero necunoscută a acului, pe care regresia o elimină."},
 {make(){const a=ANG(GM.st,2,50,100);return{q:`Măsoară în aplicație: oțel, d = 2,0 mm, L = 50 cm, 100 g în fiecare taler. Cu câte grade se rotește acul față de poziția lui de zero (citită cu talerele goale)?`,a,u:"°",tol:0.02,e:`K = πGd⁴/(32L) ≈ 0,248 N·m/rad și M = 2mgR ≈ 0,0784 N·m, deci α = M/K ≈ ${qf(a,3)}° (se acceptă 2%).`};}},
 {make(){const a=ANG(GM.br,1.5,30,50);return{q:`Măsoară în aplicație: alamă, d = 1,5 mm, L = 30 cm, 50 g în fiecare taler. Cu câte grade se rotește acul față de poziția lui de zero?`,a,u:"°",tol:0.02,e:`α = 2mgR/K cu K = πGd⁴/(32L), G = 37 GPa: α ≈ ${qf(a,3)}° (se acceptă 2%).`};}},
 {make(){const i=qr(0,4),N=["oțel", "alamă", "cupru", "aluminiu", "wolfram"][i],d=[1,1.5,2,2.5,3][qr(0,4)],L=qr(4,20)*5,a=KW(GM[KEYS[i]],d,L)*1000;return{q:`Calculează: cât este constanta de torsiune a unui fir de ${N} (G = ${GM[KEYS[i]]/1e9} GPa) cu d = ${qf(d)} mm și L = ${L} cm, în 10⁻³ N·m/rad?`,a,u:"× 10⁻³ N·m/rad",tol:0.01,e:`K = πGd⁴/(32L) = ${qf(a,3)} × 10⁻³ N·m/rad.`};}},
 {make(){const d=[1,1.5,2,2.5,3][qr(0,4)],L=qr(4,20)*5,K=+KW(GM[KEYS[qr(0,4)]],d,L).toPrecision(3),a=32*K*L/100/(Math.PI*(d/1000)**4)/1e9;return{q:`Calculează: un fir cu d = ${qf(d)} mm și L = ${L} cm are constanta de torsiune măsurată K = ${qf(K,3)} N·m/rad. Cât este modulul de forfecare al materialului?`,a,u:"GPa",tol:0.01,e:`G = 32KL/(πd⁴) = ${qf(a,3)} GPa.`};}}
];
