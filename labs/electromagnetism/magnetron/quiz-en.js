// Quiz questions for the magnetron method lab (English).
const EM=1.7588e11,MU=4e-7*Math.PI,RA=5e-3,BC=U=>Math.sqrt(8*U/EM)/RA;
const QUIZ=[
 {q:"Above the critical magnetic field, the anode current drops because…",o:["the electron paths are bent so strongly that they no longer reach the anode", "the cathode stops emitting electrons when the field is too strong", "the electrons lose their kinetic energy in the magnetic field"],a:0,
  e:"At B = B<sub>c</sub> the path just grazes the anode; for larger B the electrons return to the cathode region."},
 {q:"The magnetic field does not change the speed of the electrons because…",o:["the magnetic force is always perpendicular to the velocity and does no work", "the magnetic field of the solenoid is too weak to act on them", "the electrons behave as if they had no charge in vacuum"],a:0,
  e:"Only the electric field does work: the speed at a given radius is fixed by the potential there, with or without B."},
 {q:"Predict, then check: you raise the anode voltage. The critical solenoid current…",o:["increases, as √U", "decreases", "does not change"],a:0,
  e:"B<sub>c</sub> = √(8mU/e)/R: faster electrons need a stronger field to be turned back."},
 {q:"Predict, then check: the drop of the anode current at the critical field is…",o:["steep but not abrupt, rounded by the spread of initial velocities", "perfectly abrupt, from the plateau value straight to zero", "linear, starting from zero field and ending at the critical one"],a:0,
  e:"Ideally the current would fall to zero at B<sub>c</sub>; that is why I<sub>c</sub> is taken where the current falls to half the plateau."},
 {make(){const a=BC(30)/(MU*6000);return{q:`Measure in the app: U = 30 V. At what solenoid current does the anode current fall to half its plateau value?`,a,u:"A",tol:0.07,e:`B<sub>c</sub> = √(8mU/e)/R ≈ 7.39 mT, and I<sub>c</sub> = B<sub>c</sub>/(μ₀n) ≈ ${qf(a,3)} A (accepted within 7%: the solenoid constant differs by a few per cent from the nominal one).`};}},
 {q:`Measure in the app: what is the ratio between the critical currents at 50 V and at 20 V?`,a:Math.sqrt(2.5),u:"",tol:0.04,e:`I<sub>c</sub> ∝ √U: the ratio is √2.5 ≈ 1.58 (accepted within 4%).`},
 {make(){const U=qr(10,60),a=BC(U)*1000;return{q:`Calculate: anode radius R = 5 mm, e/m = 1.759 × 10¹¹ C/kg. What is the critical field at U = ${U} V?`,a,u:"mT",tol:0.01,e:`B<sub>c</sub> = √(8U/(e/m))/R = ${qf(a,3)} mT.`};}},
 {make(){const U=qr(15,50),B=qr(60,110)/10,a=8*U/((B*1e-3)**2*RA*RA)/1e11;return{q:`Calculate: R = 5 mm; at U = ${U} V the critical field is ${qf(B)} mT. What value of e/m follows?`,a,u:"× 10¹¹ C/kg",tol:0.01,e:`e/m = 8U/(B<sub>c</sub>²R²) = ${qf(a,3)} × 10¹¹ C/kg.`};}}
];
