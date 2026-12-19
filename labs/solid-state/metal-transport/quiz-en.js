// Quiz questions for the electrical and thermal conductivity of metals lab (English).
const QUIZ=[
 {q:"In the four-probe method, the voltage is measured with separate probes because…",o:["the contact and lead resistances then do not enter the result", "the current through the sample then becomes larger", "the sample then heats up less during the measurement"],a:0,
  e:"Almost no current flows through the voltage probes, so there is no voltage drop on their contacts."},
 {q:"The Wiedemann–Franz law states that, for metals,…",o:["the ratio of the thermal to the electrical conductivity is proportional to the temperature", "the thermal and the electrical conductivity are equal at any temperature", "the thermal conductivity is the same for all metals at a given temperature"],a:0,
  e:"The same free electrons carry both charge and heat; L₀ = 2.44 × 10⁻⁸ W·Ω/K²."},
 {q:"Predict, then check: you reverse the current. The voltage reading…",o:["changes sign, except for a small constant offset", "stays the same, in sign and in magnitude", "becomes zero, whatever the current"],a:0,
  e:"The thermoelectric and instrument offsets do not reverse with the current; the slope of U(I), or the half-difference of the two readings, removes them."},
 {q:"Predict, then check: the same metal at 350 K instead of 280 K, same current and length. The voltage…",o:["increases: the resistivity of a metal grows with temperature", "decreases: the resistivity of a metal falls with temperature", "does not change: the resistivity depends only on the metal"],a:0,
  e:"ρ = ρ₂₀[1 + α(T − 293 K)], with α ≈ 0.004 K⁻¹."},
 {q:`Measure in the app: copper at 300 K. What resistivity do you obtain from the slope of U(I)? (the cross-section of the rod is 1 mm²)`,a:1.68*(1+0.0039*(300-293.15)),u:"× 10⁻⁸ Ω·m",tol:0.04,e:`ρ = slope·S/L ≈ 1.72 × 10⁻⁸ Ω·m for copper at 300 K (accepted within 4%).`},
 {q:`Measure in the app: aluminium at 300 K. What thermal conductivity follows from the Wiedemann–Franz law?`,a:2.44e-8*300/(2.82e-8*(1+0.004*(300-293.15))),u:"W/(m·K)",tol:0.04,e:`κ = L₀T/ρ = 2.44 × 10⁻⁸ × 300/(2.90 × 10⁻⁸) ≈ 253 W/(m·K) (accepted within 4%).`},
 {make(){const r=qr(15,100)/10,T=[280,300,320,350][qr(0,3)],a=2.44e-8*T/(r*1e-8);return{q:`Calculate: a metal has ρ = ${qf(r)} × 10⁻⁸ Ω·m at T = ${T} K. What thermal conductivity does the Wiedemann–Franz law give? (L₀ = 2.44 × 10⁻⁸ W·Ω/K²)`,a,u:"W/(m·K)",tol:0.01,e:`κ = L₀T/ρ = ${qf(a,3)} W/(m·K).`};}},
 {make(){const r=qr(15,100)/10,L=[10,20,30,40][qr(0,3)],I=qr(5,30)/10,a=r*1e-8*L/100/1e-6*I*1000;return{q:`Calculate: a rod with ρ = ${qf(r)} × 10⁻⁸ Ω·m and cross-section 1 mm² carries I = ${qf(I)} A. What is the voltage between two probes ${L} cm apart?`,a,u:"mV",tol:0.01,e:`U = ρLI/S = ${qf(a,3)} mV.`};}}
];
