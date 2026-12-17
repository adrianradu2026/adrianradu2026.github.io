// Quiz questions for the collision time lab (English).
const MAT={st:[210e9,0.30,7850],br:[100e9,0.34,8500],al:[70e9,0.33,2700],cu:[120e9,0.34,8960],wc:[600e9,0.22,15600]},G=9.8055,
 VI=(d0,L)=>{const th=Math.asin(d0/L);return Math.sqrt(2*G*L*(1-Math.cos(th)));},
 TAUH=(m,D,L,d0)=>{const[E,n,rho]=MAT[m],r=D/2000,M=rho*4/3*Math.PI*r**3,ms=M/2,Rs=r/2,Es=1/(2*(1-n*n)/E),v=VI(d0/100,L);
   return 2.94*Math.pow(15*ms*v*v/(16*Es*Math.sqrt(Rs)),0.4)/v*1e6;};   // Hertz, identical balls, µs
const QUIZ=[
 {q:"According to Hertz’s theory, the collision time of two elastic balls depends on the impact speed as…",o:["τ ∝ v<sup>−1/5</sup>: a weak dependence", "τ ∝ v<sup>−1</sup>: a strong dependence", "τ does not depend on v at all"],a:0,
  e:"The contact force grows as δ<sup>3/2</sup>: the contact “spring” stiffens as it is compressed, so a faster impact, which compresses more, lasts a little less. A linear spring would give a contact time independent of speed."},
 {q:"Why is the collision time measured electrically, with a counter of 0.1 µs resolution?",o:["it lasts only tens to hundreds of microseconds, far too short for a stopwatch", "the balls move too fast to be followed by eye during the collision", "the electronic counter also measures the force between the balls"],a:0,
  e:"The balls and threads close a circuit only while they touch, turning a mechanical event of ~10⁻⁴ s into an electrical pulse whose duration the counter measures directly."},
 {q:"Predict, then check: identical steel balls, same suspension and the same d<sub>0</sub>; you change the diameter from 20 mm to 40 mm. The collision time…",o:["doubles", "is halved", "does not change"],a:0,
  e:"τ ∝ (m*/(E*√R*))<sup>2/5</sup> with m* ∝ R³, so τ ∝ (R<sup>5/2</sup>)<sup>2/5</sup> = R: larger balls stay longer in contact, in proportion to their radius."},
 {q:"Predict, then check: you double d<sub>0</sub> (small angles, so the impact speed doubles). The collision time becomes…",o:["about 13% shorter", "about 50% shorter", "about 13% longer"],a:0,
  e:"τ ∝ v<sup>−1/5</sup>: doubling v multiplies τ by 2<sup>−0.2</sup> ≈ 0.87. You need a wide range of speeds to see the power law clearly on the log–log graph."},
 {make(){const a=TAUH("st",30,1,10);return{q:`Measure in the app: two steel balls, diameter 30 mm, suspension length 1.00 m, d<sub>0</sub> = 10 cm. What is the mean collision time?`,a,u:"µs",tol:0.05,e:`Hertz: τ = 2.94 (15m*/(16E*√R*))<sup>2/5</sup> v<sup>−1/5</sup> ≈ ${qf(a,3)} µs (accepted within 5%; each measurement scatters by about 2%, so average several).`};}},
 {make(){const a=TAUH("br",20,0.5,5);return{q:`Measure in the app: two brass balls, diameter 20 mm, suspension length 0.50 m, d<sub>0</sub> = 5 cm. What is the mean collision time?`,a,u:"µs",tol:0.05,e:`Hertz’s formula gives τ ≈ ${qf(a,3)} µs (accepted within 5%; average several launches).`};}},
 {make(){const L=[0.5,1][qr(0,1)],d=qr(2,25),a=VI(d/100,L);return{q:`Calculate: a pendulum of length L = ${L} m is pulled aside horizontally by d<sub>0</sub> = ${d} cm and released. What is its speed at the lowest point? (g = 9.8055 m/s²)`,a,u:"m/s",tol:0.01,e:`sin θ = d<sub>0</sub>/L and v = √(2gL(1 − cos θ)) = ${qf(a)} m/s.`};}},
 {make(){const t1=qr(60,200),v1=qr(1,5)/10,v2=qr(6,15)/10,a=t1*Math.pow(v2/v1,-0.2);return{q:`Calculate: the collision time follows τ = αv<sup>−0.2</sup>. At v<sub>1</sub> = ${qf(v1)} m/s it is ${t1} µs. What is it at v<sub>2</sub> = ${qf(v2)} m/s?`,a,u:"µs",tol:0.01,e:`τ<sub>2</sub> = τ<sub>1</sub>(v<sub>2</sub>/v<sub>1</sub>)<sup>−0.2</sup> = ${qf(a)} µs.`};}}
];
