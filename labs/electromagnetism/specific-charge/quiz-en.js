// Quiz questions for the specific charge of the electron lab (English).
const EM=1.7588e11,KN=0.716*4e-7*Math.PI*130/0.15*1e3;   // C/kg; Helmholtz constant (mT/A)
const QUIZ=[
 {q:"Why is the path of the electrons in the uniform magnetic field a circle?",o:["the Lorentz force is perpendicular to the velocity and has constant magnitude", "the electrons are attracted back by the anode of the electron gun", "the gas in the bulb slows them down and curves their path"],a:0,
  e:"evB = mv²/r, so r = mv/(eB); the force does no work and the speed stays constant."},
 {q:"From eU = mv²/2 and evB = mv²/r, the specific charge is…",o:["e/m = 2U/(B²r²)", "e/m = 2U/(Br)", "e/m = U/(2B²r²)"],a:0,
  e:"Eliminating the speed v between the two relations."},
 {q:"Predict, then check: fixed voltage, the coil current doubled. The diameter of the circle…",o:["is halved", "doubles", "stays the same"],a:0,
  e:"r = mv/(eB) ∝ 1/B ∝ 1/I."},
 {q:"Predict, then check: fixed coil current, voltage raised from 100 V to 300 V. The diameter…",o:["increases about 1.7 times (√3)", "increases three times", "decreases about 1.7 times (√3)"],a:0,
  e:"v ∝ √U, so r ∝ √U."},
 {make(){const a=Math.sqrt(2*200/EM)/0.04/(KN*1e-3);return{q:`Measure in the app: U = 200 V. What coil current gives a circle 8 cm in diameter?`,a,u:"A",tol:0.06,e:`B = √(2U/(e/m))/r ≈ 1.19 mT and I = B/(0.780 mT/A) ≈ ${qf(a,3)} A (accepted within 6%: the real coil constant and a small stray field shift it by a few per cent).`};}},
 {q:`Measure in the app: fixed voltage. What is the ratio between the currents that give diameters of 6 cm and of 10 cm?`,a:10/6,u:"",tol:0.04,e:`I ∝ 1/r: the ratio is 10/6 ≈ 1.67 (accepted within 4%).`},
 {make(){const U=qr(4,12)*25,I=qr(100,250)/100,B=KN*I*1e-3,a=Math.sqrt(2*U/EM)/B*100;return{q:`Calculate: U = ${U} V, I = ${qf(I)} A, coil constant 0.780 mT/A, e/m = 1.759 × 10¹¹ C/kg. What is the radius of the orbit?`,a,u:"cm",tol:0.01,e:`B = ${qf(B*1000,3)} mT, r = √(2U/(e/m))/B = ${qf(a,3)} cm.`};}},
 {make(){const U=qr(4,12)*25,d=qr(6,10),B=qr(90,180)/100,a=2*U/((B*1e-3)**2*(d/200)**2)/1e11;return{q:`Calculate: U = ${U} V, B = ${qf(B)} mT and a circle ${d} cm in diameter. What value of e/m follows?`,a,u:"× 10¹¹ C/kg",tol:0.01,e:`e/m = 2U/(B²r²) = ${qf(a,3)} × 10¹¹ C/kg, with r = d/2.`};}}
];
