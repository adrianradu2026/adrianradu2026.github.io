// Quiz questions for the ferroelectric hysteresis lab (English).
const SH=t=>{const q=(t+18)*(24-t);return q>0?Math.sqrt(q)/21:0;};
const QUIZ=[
 {q:"The spontaneous polarisation P<sub>s</sub> of a ferroelectric is…",o:["the field-independent part of the polarisation at saturation", "the polarisation induced by a weak field in the linear region", "the charge stored on the compensating capacitor"],a:0,
  e:"Within each domain the dipoles are aligned spontaneously; a strong field only aligns the domains with each other."},
 {q:"Why must the linear capacitance and the conduction of the sample be compensated?",o:["they add a tilt and a widening to the loop that are not ferroelectric", "they heat the crystal and take it out of the ferroelectric range", "they change the two Curie temperatures of the Rochelle salt"],a:0,
  e:"The charge on C₀ also contains C<sub>x</sub>U (which tilts the loop) and ∫U dt/R<sub>x</sub> (which fattens it); the second branch with C<sub>V</sub> and R₁ subtracts them."},
 {q:"Predict, then check: you set the temperature to 30 °C. The hysteresis loop…",o:["disappears: above 24 °C Rochelle salt is paraelectric", "becomes larger: the polarisation grows with temperature", "does not change: it depends only on the applied voltage"],a:0,
  e:"Rochelle salt is ferroelectric only between −18 °C and 24 °C; outside this range the compensated trace is a horizontal line."},
 {q:"Predict, then check: inside the ferroelectric range, P<sub>s</sub> is largest…",o:["near the middle of the range, around 0–5 °C", "at the upper end of the range, just below 24 °C", "at the lower end of the range, just above −18 °C"],a:0,
  e:"P<sub>s</sub> vanishes at both Curie points and has its maximum between them."},
 {make(){const a=2.5*SH(0);return{q:`Measure in the app: 0 °C, amplitude 100 V, after compensation. What spontaneous polarisation P<sub>s</sub> do you read?`,a,u:"mC/m²",tol:0.1,e:`Near the middle of the range P<sub>s</sub> ≈ ${qf(a,3)} mC/m² (accepted within 10%). Convert the vertical deflection with P = C₀U<sub>y</sub>/A.`};}},
 {make(){const a=20*Math.pow(SH(0),1.3);return{q:`Measure in the app: 0 °C, amplitude 100 V, after compensation. What is the coercive field E<sub>c</sub>?`,a,u:"kV/m",tol:0.13,e:`E<sub>c</sub> ≈ ${qf(a,3)} kV/m (accepted within 13%). The horizontal axis shows U/100, and E = U/d with d = 1 mm.`};}},
 {make(){const U=qr(5,60)/100,a=1e-6*U/1e-4*1000;return{q:`Calculate: C₀ = 1 µF, electrode area A = 1 cm². The compensated loop saturates at a voltage of ${qf(U)} V across C₀. What is the polarisation?`,a,u:"mC/m²",tol:0.01,e:`P = C₀U/A = ${qf(a,3)} mC/m².`};}},
 {make(){const U=qr(5,100),a=U/1e-3/1000;return{q:`Calculate: the sample is d = 1 mm thick. What field corresponds to a voltage of ${U} V across it?`,a,u:"kV/m",tol:0.01,e:`E = U/d = ${qf(a,3)} kV/m.`};}}
];
