// Quiz questions for the straight conductor lab (English).
const MU=4e-7*Math.PI;
const QUIZ=[
 {q:"The field of a long straight conductor at distance r is proportional to…",o:["1/r", "1/r²", "r"],a:0,
  e:"B = μ₀I/(2πr): the field lines are circles, and the circulation 2πrB equals μ₀I for every circle."},
 {q:"Two parallel conductors with currents in the same direction: midway between them, the field is…",o:["zero", "twice the field of one conductor", "the same as for one conductor"],a:0,
  e:"At the midpoint the two fields are equal and opposite."},
 {q:"Predict, then check: you double the distance of the probe from a single conductor. The field…",o:["is halved", "becomes four times smaller", "stays the same"],a:0,
  e:"B ∝ 1/r."},
 {q:"Predict, then check: two conductors with opposite currents. Between them, compared with one conductor, the field is…",o:["stronger, since the two fields add", "weaker, since the two fields partly cancel", "zero, since the two fields cancel exactly"],a:0,
  e:"Between conductors carrying opposite currents the two circular fields point the same way and add; outside they partly cancel."},
 {q:`Measure in the app: one conductor, I = 100 A, probe at r = 2.0 cm from the conductor. What is B (zero offset subtracted)?`,a:1.0,u:"mT",tol:0.04,e:`B = μ₀I/(2πr) = 2 × 10⁻⁷ × 100/0.02 T = 1.0 mT (accepted within 4%).`},
 {q:`Measure in the app: two conductors 4 cm apart, opposite currents of 100 A, probe midway. What is B?`,a:2.0,u:"mT",tol:0.04,e:`Each conductor gives 1.0 mT at 2 cm and the fields add: 2.0 mT (accepted within 4%).`},
 {make(){const I=qr(10,120),r=qr(10,100)/10,a=MU*I/(2*Math.PI*r/100)*1000;return{q:`Calculate: what is the field at r = ${qf(r)} cm from a long straight conductor carrying I = ${I} A?`,a,u:"mT",tol:0.01,e:`B = μ₀I/(2πr) = ${qf(a,3)} mT.`};}},
 {make(){const I=qr(20,120),s=I*2e-7*(1+qr(-5,5)/100)*1e5,a=2*Math.PI*s*1e-5/I*1e7;return{q:`Calculate: for I = ${I} A, the graph of B against 1/r is a straight line with slope ${qf(s,4)} × 10⁻⁵ T·m. What value of μ₀ follows?`,a,u:"× 10⁻⁷ T·m/A",tol:0.01,e:`μ₀ = 2π·slope/I = ${qf(a,4)} × 10⁻⁷ T·m/A (the accepted value is 4π × 10⁻⁷ ≈ 12.57 × 10⁻⁷).`};}}
];
