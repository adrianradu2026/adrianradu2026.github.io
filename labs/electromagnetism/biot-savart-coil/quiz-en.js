// Quiz questions for the loops and coils lab (English).
const MU=4e-7*Math.PI;
const QUIZ=[
 {q:"On the axis of a circular loop, far from it (z ≫ R), the field decreases as…",o:["1/z³", "1/z", "1/z²"],a:0,
  e:"B = μ₀NIR²/[2(R² + z²)<sup>3/2</sup>] → μ₀NIR²/(2z³): far away the loop behaves as a magnetic dipole."},
 {q:"At the ends of a long solenoid, the field on the axis is…",o:["about half of the field at the center", "practically zero", "the same as the field at the center"],a:0,
  e:"B = (μ₀NI/2L)(cos α₁ + cos α₂); at an end one angle is 90°, the other close to 0°, so B ≈ μ₀NI/(2L)."},
 {q:"Predict, then check: same N and I, loop radius 3 cm instead of 6 cm. The field at the center…",o:["doubles", "is halved", "stays the same"],a:0,
  e:"B = μ₀NI/(2R): a smaller loop has its wire closer to the center."},
 {q:"Predict, then check: a solenoid with twice as many turns (same length), same current. The field at the center…",o:["doubles", "stays the same", "becomes four times larger"],a:0,
  e:"B ∝ N/L: the field is proportional to the number of turns per unit length."},
 {q:`Measure in the app: loops R = 6 cm, N = 3, I = 4.00 A, probe at the center. What is B (zero offset subtracted)?`,a:MU*3*4/(2*0.06)*1000,u:"mT",tol:0.03,e:`B = μ₀NI/(2R) ≈ ${qf(MU*12/0.12*1000,3)} mT (accepted within 3%).`},
 {q:`Measure in the app: solenoid with 300 turns (length 16 cm, diameter 2.6 cm), I = 2.00 A, probe at the center. What is B?`,a:MU*300*2/Math.sqrt(0.16**2+4*0.013**2)*1000,u:"mT",tol:0.03,e:`B = μ₀NI/√(L² + 4R²) ≈ ${qf(MU*600/Math.sqrt(0.0256+0.000676)*1000,3)} mT (accepted within 3%).`},
 {make(){const N=qr(1,10),R=qr(2,10),I=qr(1,5),z=qr(0,10),a=MU*N*I*(R/100)**2/(2*((R/100)**2+(z/100)**2)**1.5)*1000;return{q:`Calculate: a flat coil with N = ${N} turns of radius R = ${R} cm carries I = ${I} A. What is B on its axis at z = ${z} cm from the center?`,a,u:"mT",tol:0.01,e:`B = μ₀NIR²/[2(R² + z²)<sup>3/2</sup>] = ${qf(a,3)} mT.`};}},
 {make(){const N=qr(1,10)*100,L=qr(20,60),I=qr(1,5),a=MU*N*I/(L/100)*1000;return{q:`Calculate: a long solenoid with ${N} turns and length ${L} cm carries I = ${I} A. What is the field inside, far from the ends?`,a,u:"mT",tol:0.01,e:`B = μ₀NI/L = ${qf(a,3)} mT.`};}}
];
