// Întrebările quizului pentru laboratorul timpul de ciocnire (română).
const MAT={st:[210e9,0.30,7850],br:[100e9,0.34,8500],al:[70e9,0.33,2700],cu:[120e9,0.34,8960],wc:[600e9,0.22,15600]},G=9.8055,
 VI=(d0,L)=>{const th=Math.asin(d0/L);return Math.sqrt(2*G*L*(1-Math.cos(th)));},
 TAUH=(m,D,L,d0)=>{const[E,n,rho]=MAT[m],r=D/2000,M=rho*4/3*Math.PI*r**3,ms=M/2,Rs=r/2,Es=1/(2*(1-n*n)/E),v=VI(d0/100,L);
   return 2.94*Math.pow(15*ms*v*v/(16*Es*Math.sqrt(Rs)),0.4)/v*1e6;};   // Hertz, identical balls, µs
const QUIZ=[
 {q:"Conform teoriei lui Hertz, timpul de ciocnire a două bile elastice depinde de viteza de impact ca…",o:["τ ∝ v<sup>−1/5</sup>: o dependență slabă", "τ ∝ v<sup>−1</sup>: o dependență puternică", "τ nu depinde deloc de v"],a:0,
  e:"Forța de contact crește ca δ<sup>3/2</sup>: „resortul” de contact se rigidizează pe măsură ce este comprimat, deci un impact mai rapid, care comprimă mai mult, durează puțin mai puțin. Un resort liniar ar da un timp de contact independent de viteză."},
 {q:"De ce se măsoară timpul de ciocnire electric, cu un numărător cu rezoluția de 0,1 µs?",o:["durează doar zeci sau sute de microsecunde, mult prea puțin pentru un cronometru", "bilele se mișcă prea repede ca să fie urmărite cu ochiul în timpul ciocnirii", "numărătorul electronic măsoară și forța dintre bile"],a:0,
  e:"Bilele și firele închid un circuit doar cât timp se ating, transformând un eveniment mecanic de ~10⁻⁴ s într-un impuls electric a cărui durată o măsoară direct numărătorul."},
 {q:"Prezice, apoi verifică: bile identice de oțel, aceeași suspensie și același d<sub>0</sub>; schimbi diametrul de la 20 mm la 40 mm. Timpul de ciocnire…",o:["se dublează", "se înjumătățește", "nu se schimbă"],a:0,
  e:"τ ∝ (m*/(E*√R*))<sup>2/5</sup> cu m* ∝ R³, deci τ ∝ (R<sup>5/2</sup>)<sup>2/5</sup> = R: bilele mai mari rămân mai mult în contact, proporțional cu raza."},
 {q:"Prezice, apoi verifică: dublezi d<sub>0</sub> (unghiuri mici, deci viteza de impact se dublează). Timpul de ciocnire devine…",o:["cu circa 13% mai scurt", "cu circa 50% mai scurt", "cu circa 13% mai lung"],a:0,
  e:"τ ∝ v<sup>−1/5</sup>: dublarea lui v înmulțește τ cu 2<sup>−0,2</sup> ≈ 0,87. Ai nevoie de un domeniu larg de viteze ca să vezi clar legea de putere pe graficul log–log."},
 {make(){const a=TAUH("st",30,1,10);return{q:`Măsoară în aplicație: două bile de oțel, diametrul 30 mm, lungimea suspensiei 1,00 m, d<sub>0</sub> = 10 cm. Cât este timpul mediu de ciocnire?`,a,u:"µs",tol:0.05,e:`Hertz: τ = 2,94 (15m*/(16E*√R*))<sup>2/5</sup> v<sup>−1/5</sup> ≈ ${qf(a,3)} µs (se acceptă 5%; fiecare măsurătoare are o împrăștiere de circa 2%, deci fă media mai multora).`};}},
 {make(){const a=TAUH("br",20,0.5,5);return{q:`Măsoară în aplicație: două bile de alamă, diametrul 20 mm, lungimea suspensiei 0,50 m, d<sub>0</sub> = 5 cm. Cât este timpul mediu de ciocnire?`,a,u:"µs",tol:0.05,e:`Formula lui Hertz dă τ ≈ ${qf(a,3)} µs (se acceptă 5%; fă media mai multor lansări).`};}},
 {make(){const L=[0.5,1][qr(0,1)],d=qr(2,25),a=VI(d/100,L);return{q:`Calculează: un pendul de lungime L = ${qf(L)} m este deplasat orizontal cu d<sub>0</sub> = ${d} cm și lăsat liber. Cât este viteza lui în punctul cel mai de jos? (g = 9,8055 m/s²)`,a,u:"m/s",tol:0.01,e:`sin θ = d<sub>0</sub>/L și v = √(2gL(1 − cos θ)) = ${qf(a)} m/s.`};}},
 {make(){const t1=qr(60,200),v1=qr(1,5)/10,v2=qr(6,15)/10,a=t1*Math.pow(v2/v1,-0.2);return{q:`Calculează: timpul de ciocnire urmează τ = αv<sup>−0,2</sup>. La v<sub>1</sub> = ${qf(v1)} m/s este ${t1} µs. Cât este la v<sub>2</sub> = ${qf(v2)} m/s?`,a,u:"µs",tol:0.01,e:`τ<sub>2</sub> = τ<sub>1</sub>(v<sub>2</sub>/v<sub>1</sub>)<sup>−0,2</sup> = ${qf(a)} µs.`};}}
];
