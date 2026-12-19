// Quiz questions for the Hall effect lab (English).
const QUIZ=[
 {q:"The Hall voltage appears because…",o:["the magnetic force pushes the carriers towards one edge until the transverse electric field balances it", "the magnetic field increases the resistance of the sample, and with it the voltage drop along it", "the sample heats up unevenly, and a thermoelectric voltage appears between its edges"],a:0,
  e:"In equilibrium eE<sub>H</sub> = evB, which gives U<sub>H</sub> = R<sub>H</sub>IB/d with R<sub>H</sub> = 1/(nq), q = ±e."},
 {q:"The sign of the Hall voltage shows…",o:["whether the current is carried by electrons or by holes", "only the direction of the current through the sample", "whether the sample is warmer or colder than the room"],a:0,
  e:"For the same current and field, electrons and holes are pushed towards the same edge, but they carry opposite charges."},
 {q:"Predict, then check: you reverse the magnetic field. The transverse voltage…",o:["has a Hall component that reverses sign and a contact offset that stays the same", "stays the same: it does not depend on the field direction", "becomes zero, whatever the sample current"],a:0,
  e:"The side contacts are not exactly opposite each other; taking half the difference of the readings for the two field directions removes this voltage."},
 {q:"Predict, then check: p-type germanium instead of n-type, same current and field. The Hall voltage…",o:["has the opposite sign and is somewhat smaller", "is identical, in sign and in magnitude", "has the same sign and is much larger"],a:0,
  e:"U<sub>H</sub> ∝ 1/n, and the sign follows the sign of the carriers."},
 {q:`Measure in the app: n-type germanium. What carrier density do you obtain from the Hall coefficient?`,a:1.0,u:"× 10²¹ m⁻³",tol:0.15,e:`n = 1/(e|R<sub>H</sub>|) ≈ 1.0 × 10²¹ m⁻³ (accepted within 15%: the density of the sample differs by up to 10% from one session to another).`},
 {q:`Measure in the app: n-type germanium. What mobility do you obtain from R<sub>H</sub> and the conductivity?`,a:0.36,u:"m²/(V·s)",tol:0.12,e:`μ = |R<sub>H</sub>|σ, with σ = Il/(Ubd): about 0.36 m²/(V·s) (accepted within 12%).`},
 {make(){const n=qr(5,30)/10,I=qr(5,30),B=qr(10,28)/100,a=I*1e-3*B/(n*1e21*1.602177e-19*1e-3)*1000;return{q:`Calculate: sample 1.00 mm thick, n = ${qf(n)} × 10²¹ m⁻³, I = ${I} mA, B = ${qf(B)} T. What is the magnitude of the Hall voltage?`,a,u:"mV",tol:0.01,e:`|U<sub>H</sub>| = IB/(ned) = ${qf(a,3)} mV.`};}},
 {make(){const R=qr(20,120)/10,a=1/(R*1e-3*1.602177e-19)/1e21;return{q:`Calculate: the Hall coefficient is R<sub>H</sub> = ${qf(R)} × 10⁻³ m³/C. What is the carrier density?`,a,u:"× 10²¹ m⁻³",tol:0.01,e:`n = 1/(e|R<sub>H</sub>|) = ${qf(a,3)} × 10²¹ m⁻³.`};}}
];
