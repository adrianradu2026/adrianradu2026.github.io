// Quiz questions for the three-halves power law lab (English).
const GP=(ra,l)=>8*Math.PI*8.8541878e-12*l/(9*ra)*Math.sqrt(2*1.75882e11)*1000;   // perveance (mA/V^1.5), ra and l in m
const QUIZ=[
 {q:"At low anode voltages the current of a vacuum diode is limited by…",o:["the space charge: the cloud of electrons near the cathode", "the resistance of the anode and of the connecting wires", "the temperature of the anode, which is too low"],a:0,
  e:"The cloud lowers the field at the cathode until only part of the emitted electrons pass: I ∝ U<sup>3/2</sup>, whatever the cathode temperature."},
 {q:"At saturation, the anode current…",o:["is the whole emission current of the cathode and depends on its temperature", "keeps growing as U<sup>3/2</sup> and does not depend on the cathode temperature", "is zero, because the space charge stops all the electrons"],a:0,
  e:"When the anode collects all the emitted electrons, raising the voltage further hardly changes the current."},
 {q:"Predict, then check: you switch to a higher heating step. In the space-charge region (low voltages) the current…",o:["hardly changes; only the saturation current rises", "rises in proportion to the heating, like the saturation current", "drops, because more electrons crowd near the cathode"],a:0,
  e:"The three-halves law contains only the geometry and universal constants; the cathode temperature sets only the saturation level."},
 {q:"Predict, then check: on a log–log plot, the points of the space-charge region lie on a straight line of slope…",o:["3/2", "1", "2"],a:0,
  e:"ln I = ln G + (3/2) ln U."},
 {make(){const a=window.diodeCurrent(25,4,'a');return{q:`Select the diode with r<sub>a</sub> = 5 mm and l = 20 mm. Set heating step 4, U = 25 V and the 10 mA range. What anode current does the meter show?`,a,u:"mA",abs:0.25,e:`The model gives ${qf(a,3)} mA. On the 10 mA range, the reading tolerance is ±0.25 mA (2.5% of full scale).`};}},
 {q:`An ideal vacuum diode obeys the Child–Langmuir law at both 10 V and 40 V. What ratio I(40 V)/I(10 V) does the law predict?`,a:8,u:"",abs:0,e:`I ∝ U<sup>3/2</sup>, so I(40 V)/I(10 V) = (40/10)<sup>3/2</sup> = 8. The voltage offset in the simulation and the uncertainty in reading the meter can change the measured ratio.`},
 {make(){const U1=qr(5,20),I1=qr(10,60)/10,U2=U1*[2,3,4,5][qr(0,3)],a=I1*Math.pow(U2/U1,1.5);return{q:`Calculate: in the space-charge region the current is ${qf(I1)} mA at ${U1} V. What is it at ${U2} V?`,a,u:"mA",tol:0.01,e:`I₂ = I₁(U₂/U₁)<sup>3/2</sup> = ${qf(a,3)} mA.`};}},
 {make(){const ra=[4,5,6,8,10][qr(0,4)],l=[15,20,25,30][qr(0,3)],U=qr(10,60),a=GP(ra/1000,l/1000)*Math.pow(U,1.5);return{q:`Calculate: cylindrical diode with r<sub>a</sub> = ${ra} mm and l = ${l} mm, thin cathode. What is the space-charge limited current at U = ${U} V? (ε₀ = 8.854 × 10⁻¹² F/m, e/m = 1.759 × 10¹¹ C/kg)`,a,u:"mA",tol:0.01,e:`I = (8πε₀l/(9r<sub>a</sub>))·√(2e/m)·U<sup>3/2</sup> = ${qf(a,3)} mA.`};}}
];
