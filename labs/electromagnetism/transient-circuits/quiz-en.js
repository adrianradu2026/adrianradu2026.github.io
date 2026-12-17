// Quiz questions for the transient response lab (English).
const QUIZ=[
 {q:"A capacitor charges through a resistor from a constant source. After a time τ = RC, its voltage has reached…",o:["about 63% of the final value", "exactly 50% of the final value", "about 99% of the final value"],a:0,
  e:"u = E(1 − e<sup>−t/τ</sup>), and 1 − 1/e ≈ 0.63; after 5τ it is above 99%."},
 {q:"A series RLC circuit responds to a step without oscillating (aperiodic regime) when…",o:["R > 2√(L/C)", "R < 2√(L/C)", "L = C"],a:0,
  e:"Oscillations require 1/(LC) > (R/2L)²; at R = 2√(L/C) the damping is critical."},
 {q:"Predict, then check: RC circuit, the resistance changed from 1 kΩ to 2.2 kΩ. The time constant…",o:["roughly doubles", "is halved", "stays the same"],a:0,
  e:"τ = (R + R<sub>g</sub>)C: 2250 Ω/1050 Ω ≈ 2.1."},
 {q:"Predict, then check: series RLC, you increase the resistance step by step. The oscillations…",o:["die out faster and faster, then disappear", "grow in amplitude", "keep their amplitude but change frequency"],a:0,
  e:"The amplitude decays as e<sup>−Rt/(2L)</sup>; above the critical resistance the response is aperiodic."},
 {q:`Measure in the app: RC, R = 1 kΩ, C = 100 nF, switch-on. What time constant do you obtain?`,a:105,u:"µs",tol:0.08,e:`τ = (R + R<sub>g</sub>)C = 1050 Ω × 100 nF = 105 µs, including the 50 Ω of the generator (accepted within 8%: the real capacitance differs by a few per cent).`},
 {q:`Measure in the app: RL, R = 100 Ω, L = 10 mH. What time constant do you obtain?`,a:10e-3/158*1e6,u:"µs",tol:0.08,e:`τ = L/R<sub>tot</sub>, with R<sub>tot</sub> = 100 Ω + 50 Ω (generator) + 8 Ω (coil) = 158 Ω: τ ≈ 63 µs (accepted within 8%).`},
 {make(){const R=[1,2.2,4.7,10,22,47][qr(0,5)],C=[10,22,47,100,220,470][qr(0,5)],a=R*C/1000;return{q:`Calculate: what is the time constant of a circuit with R = ${qf(R)} kΩ and C = ${C} nF?`,a,u:"ms",tol:0.01,e:`τ = RC = ${qf(a,3)} ms.`};}},
 {make(){const L=[10,22,47,100][qr(0,3)],C=[10,22,47,100,220,470][qr(0,5)],a=2*Math.PI*Math.sqrt(L*1e-3*C*1e-9)*1e6;return{q:`Calculate: L = ${L} mH and C = ${C} nF, negligible resistance. What is the period of the oscillations?`,a,u:"µs",tol:0.01,e:`T = 2π√(LC) = ${qf(a,3)} µs.`};}}
];
