// Quiz questions for the magnetic focusing lab (English).
const QIF=(U,L)=>2*Math.PI/L*Math.sqrt(2*U/1.75882e11)/(4e-7*Math.PI*5000);   // focusing current (A), first focus
const QUIZ=[
 {q:"In a magnetic field parallel to the beam, all electrons return to the same field line after one turn because…",o:["the period of rotation T = 2πm/(eB) does not depend on their transverse speed", "they all have the same transverse speed, given by the deflection plates", "the magnetic field stops their transverse motion after one turn"],a:0,
  e:"A faster electron describes a larger circle in the same time; all of them close their circles simultaneously."},
 {q:"The line on the screen shrinks to a point when…",o:["the time of flight from the plates to the screen is a whole number of periods of rotation", "the solenoid current is zero and the electrons travel in straight lines", "the accelerating voltage equals the voltage on the deflection plates"],a:0,
  e:"L/v = nT gives e/m = 8π²n²U/(B²L²)."},
 {q:"Predict, then check: you raise the solenoid current from zero. The luminous line…",o:["rotates and shortens until it becomes a point", "lengthens steadily without rotating", "moves sideways without changing its length"],a:0,
  e:"Each electron has turned through the same angle (2φ) on arrival; the line rotates by half that angle (φ) and its length varies as |sin φ|/φ."},
 {q:"Predict, then check: you raise the accelerating voltage. The focusing current…",o:["increases, as √U", "decreases", "does not change"],a:0,
  e:"Faster electrons reach the screen sooner, so a shorter period, hence a stronger field, is needed."},
 {make(){const a=QIF(1000,0.150);return{q:`Measure in the app: Y plates (L = 150 mm), U = 1000 V. At what solenoid current does the line first shrink to a point?`,a,u:"A",tol:0.05,e:`B = (2π/L)√(2U/(e/m)) ≈ 4.47 mT and I = B/(μ₀N) ≈ ${qf(a,3)} A (accepted within 5%).`};}},
 {make(){const a=QIF(1000,0.120);return{q:`Measure in the app: X plates (L = 120 mm), U = 1000 V. What is the first focusing current?`,a,u:"A",tol:0.05,e:`The shorter path requires a stronger field: I ≈ ${qf(a,3)} A (accepted within 5%).`};}},
 {make(){const I=qr(30,200)/100,a=4e-7*Math.PI*5000*I*1000;return{q:`Calculate: the solenoid has N = 5000 turns per metre. What is the field at I = ${qf(I)} A?`,a,u:"mT",tol:0.01,e:`B = μ₀NI = ${qf(a,3)} mT.`};}},
 {make(){const U=qr(10,30)*50,L=[120,150][qr(0,1)],B=Math.round(2e5*Math.PI/(L/1000)*Math.sqrt(2*U/1.75882e11)*(1+qr(-30,30)/1000))/100,a=8*Math.PI**2*U/((B*1e-3)**2*(L/1000)**2)/1e11;return{q:`Calculate: first focus at U = ${U} V, L = ${L} mm and B = ${qf(B)} mT. What value of e/m follows?`,a,u:"× 10¹¹ C/kg",tol:0.01,e:`e/m = 8π²U/(B²L²) = ${qf(a,3)} × 10¹¹ C/kg.`};}}
];
