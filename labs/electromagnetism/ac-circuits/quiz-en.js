// Quiz questions for the AC circuits lab (English).
const QUIZ=[
 {q:"At the resonance of a series RLC circuit, the voltage across the resistor is…",o:["maximal, and in phase with the generator voltage", "minimal", "zero, since all the voltage is on L and C"],a:0,
  e:"At ω₀ = 1/√(LC) the reactances cancel, Z = R is minimal and the current, hence U<sub>R</sub>, is maximal and in phase."},
 {q:"The reactance of a capacitor, when the frequency doubles…",o:["is halved", "doubles", "does not change"],a:0,
  e:"X<sub>C</sub> = 1/(ωC); a coil does the opposite, X<sub>L</sub> = ωL."},
 {q:"Predict, then check: series RLC at resonance. The reactive voltage across the ideal inductance and the voltage across the capacitor…",o:["are equal, opposite, and can be much larger than the generator voltage", "are both zero, since the reactances cancel each other", "are equal, in phase, and add up to the generator voltage"],a:0,
  e:"U<sub>L,reactive</sub> = U<sub>C</sub> = QU₀ at resonance; they cancel in the sum, so only the resistive voltages remain."},
 {q:"Predict, then check: series RC circuit. As the frequency grows, the voltage across the capacitor…",o:["decreases", "increases", "stays the same"],a:0,
  e:"X<sub>C</sub> falls with frequency, so the capacitor takes a smaller share of the voltage: an RC low-pass filter, with cut-off f = 1/(2πR<sub>tot</sub>C), including the generator resistance."},
 {q:`Measure in the app: series RLC, R = 100 Ω, L = 10 mH, C = 100 nF. At what frequency is U<sub>R</sub> maximal?`,a:1/(2*Math.PI*Math.sqrt(10e-3*100e-9)),u:"Hz",tol:0.05,e:`f₀ = 1/(2π√(LC)) ≈ 5.03 kHz (accepted within 5%: the real inductance differs slightly from the nominal value).`},
 {q:`Measure in the app: series RC, R = 1 kΩ, C = 100 nF. At what frequency are the voltages across R and across C equal?`,a:1/(2*Math.PI*1000*100e-9),u:"Hz",tol:0.05,e:`U<sub>R</sub> = U<sub>C</sub> when R = 1/(ωC): f = 1/(2πRC) ≈ 1.59 kHz (accepted within 5%).`},
 {make(){const R=[100,220,470,1000][qr(0,3)],L=[10,47][qr(0,1)],C=[47,100,470][qr(0,2)],f=qr(2,100)*100,w=2*Math.PI*f,a=Math.hypot(R,w*L*1e-3-1/(w*C*1e-9));return{q:`Calculate: series RLC with R = ${R} Ω, L = ${L} mH, C = ${C} nF, at f = ${f} Hz. What is the impedance?`,a,u:"Ω",tol:0.01,e:`Z = √(R² + (ωL − 1/(ωC))²) = ${qf(a,3)} Ω.`};}},
 {make(){const C=[47,100,470][qr(0,2)],f=qr(10,150)*100,a=1/((2*Math.PI*f)**2*C*1e-9)*1000;return{q:`Calculate: with C = ${C} nF, resonance is observed at f₀ = ${f} Hz. What is the inductance?`,a,u:"mH",tol:0.01,e:`L = 1/(ω₀²C) = ${qf(a,3)} mH.`};}}
];
