// Quiz questions for the Millikan experiment lab (English).
const QMK=18*Math.PI*5e-3*Math.pow(1e-3,1.5)*Math.sqrt(Math.pow(1.81e-5,3)/(2*873.8*9.81));   // K = 5.26e-15 C·V·s^1.5
const QUIZ=[
 {q:"Millikan’s experiment shows that electric charge is quantised because…",o:["the charges of all the drops are integer multiples of the same value", "all the drops carry exactly the same charge, whatever their size", "all the drops fall at the same speed when there is no voltage"],a:0,
  e:"q = ne, with n = 1, 2, 3…; no drop carries a fraction of e."},
 {q:"Why does a drop fall at constant speed almost immediately?",o:["air friction, proportional to the speed, balances its weight reduced by buoyancy", "it is so small that its weight is practically zero", "the electric field between the plates holds it back"],a:0,
  e:"Stokes: 6πηrv = (4/3)πr³(ρ − ρ<sub>a</sub>)g, so the fall speed gives the radius of the drop."},
 {q:"Predict, then check: same drop, same polarity, voltage doubled. The rising speed…",o:["more than doubles", "exactly doubles", "less than doubles"],a:0,
  e:"v↑ ∝ |q|U/d − (ρ − ρ<sub>a</sub>)Vg: the apparent weight is subtracted from an electric force that has doubled."},
 {q:"Predict, then check: you change the charge of the drop with the ionising source. Its fall time with no voltage…",o:["does not change when the charge changes", "doubles when the charge doubles", "is halved when the charge doubles"],a:0,
  e:"Without a field only weight, buoyancy and friction act; only the rise time changes, in steps corresponding to whole elementary charges."},
 {q:`Measure in the app: from the charges of several drops, what elementary charge do you obtain?`,a:1.602,u:"× 10⁻¹⁹ C",tol:0.06,e:`e ≈ 1.60 × 10⁻¹⁹ C (accepted within 6%).`},
 {q:`Measure in the app: measure the charge q of one drop and divide it by 1.602 × 10⁻¹⁹ C. How far is the ratio from the nearest integer? (enter the absolute difference)`,a:0,u:"",abs:0.3,e:`Ideally zero: q = ne. Differences up to about 0.3 are accepted, since Brownian motion disturbs the timing.`},
 {make(){const td=qr(150,400)/10,tu=qr(80,400)/10,unitVoltage=QMK*(1/td+1/tu)/(1.602176634e-19*Math.sqrt(td));
  const n=qr(Math.max(1,Math.ceil(unitVoltage/600)),Math.min(5,Math.floor(unitVoltage/100)));
  const U=Math.round(unitVoltage/n),a=QMK*(1/td+1/tu)/(U*Math.sqrt(td))/1e-19;return{q:`Calculate: a drop falls 1 mm in ${qf(td)} s with no voltage and rises 1 mm in ${qf(tu)} s at U = ${U} V. What is its charge? Use q = K(1/t↓ + 1/t↑)/(U√t↓), with K = 5.26 × 10⁻¹⁵ C·V·s<sup>3/2</sup>.`,a,u:"× 10⁻¹⁹ C",tol:0.015,e:`q = ${qf(a,3)} × 10⁻¹⁹ C, that is about ${Math.round(a/1.602)} elementary charge(s).`};}},
 {make(){const td=qr(150,400)/10,a=Math.sqrt(9*1.81e-5*(1e-3/td)/(2*873.8*9.81))*1e6;return{q:`Calculate: a drop falls 1.00 mm in ${qf(td)} s. What is its radius? (η = 1.81 × 10⁻⁵ Pa·s, ρ = 873.8 kg/m³ after the buoyancy correction, g = 9.81 m/s²)`,a,u:"µm",tol:0.01,e:`r = √(9ηv/(2ρg)) = ${qf(a,3)} µm.`};}}
];
