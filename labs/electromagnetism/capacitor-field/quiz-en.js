// Quiz questions for the parallel-plate capacitor field lab (English).
const QUIZ=[
 {q:"Between the plates of a parallel-plate capacitor (spacing much smaller than the plates), the field is…",o:["uniform, E = U/d", "largest near the positive plate", "largest in the middle"],a:0,
  e:"Far from the edges the field lines are parallel and equally spaced, and E = −dV/dx is constant."},
 {q:"The potential measured with the flame probe between the plates…",o:["rises linearly from one plate to the other", "is constant in the whole space between the plates", "rises as x², fastest near the charged plate"],a:0,
  e:"V(x) = Ux/d: the slope of V(x) is the field."},
 {q:"Predict, then check: same voltage, the spacing doubled from 4 cm to 8 cm. The field…",o:["is halved", "doubles", "stays the same"],a:0,
  e:"E = U/d."},
 {q:"Predict, then check: fixed spacing, the voltage tripled. The field…",o:["triples", "stays the same", "becomes nine times larger"],a:0,
  e:"E ∝ U."},
 {q:`Measure in the app: d = 8 cm, U = 200 V. What does the field meter show?`,a:2.5,u:"kV/m",tol:0.04,e:`E = U/d = 200 V/0.08 m = 2.5 kV/m (accepted within 4%, the calibration error of the meter).`},
 {q:`Measure in the app: d = 4 cm, U = 100 V, flame probe in the middle between the plates. What potential does it read?`,a:50,u:"V",abs:3,e:`V = U/2 = 50 V (accepted ±3 V).`},
 {make(){const U=qr(20,250),d=qr(4,12),a=U/(d/100)/1000;return{q:`Calculate: what is the field between plates ${d} cm apart at U = ${U} V?`,a,u:"kV/m",tol:0.01,e:`E = U/d = ${qf(a,3)} kV/m.`};}},
 {make(){const U=qr(20,250),d=qr(4,12),x=qr(5,d*10-5)/10,a=U*x/d;return{q:`Calculate: plates ${d} cm apart, one grounded, the other at ${U} V. What is the potential at ${qf(x)} cm from the grounded plate?`,a,u:"V",tol:0.01,e:`V = Ux/d = ${qf(a,3)} V.`};}}
];
