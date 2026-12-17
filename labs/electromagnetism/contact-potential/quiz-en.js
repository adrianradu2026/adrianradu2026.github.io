// Quiz questions for the metal–semiconductor contact potential lab (English).
const KB=8.617e-5;
const QUIZ=[
 {q:"At the contact between a metal and a semiconductor, a potential barrier forms because…",o:["electrons flow until the Fermi levels are equal, leaving a depleted layer", "the metal oxidizes, and the oxide layer is an insulator for the electrons", "the semiconductor melts at the contact and changes its structure there"],a:0,
  e:"The charge transfer bends the bands of the semiconductor and creates the barrier eU<sub>D</sub>."},
 {q:"At a small constant voltage, the current through the contact, when the temperature rises…",o:["grows rapidly, almost exponentially", "decreases slowly, almost linearly", "stays practically the same"],a:0,
  e:"Carriers cross the barrier by thermal emission, ∝ e<sup>−e(U<sub>D</sub> − U₀)/(kT)</sup>."},
 {q:"Predict, then check: if you do not bring U₀ back to the chosen value at each reading, the points ln[R<sub>d</sub>/(kT)<sup>½</sup>] versus 1000/T…",o:["stray from the straight line", "stay exactly on the line", "all move to the origin"],a:0,
  e:"The slope e(U<sub>D</sub> − U₀)/k assumes a constant U₀; as the diode warms, the series resistor makes U₀ drop."},
 {q:"Predict, then check: heating and cooling give slightly different U<sub>D</sub>, because…",o:["the diode lags behind the thermometer temperature", "the barrier is changed permanently by the first heating", "the current changes direction when the diode cools"],a:0,
  e:"On heating the diode is slightly colder than the thermometer, on cooling slightly warmer; the mean of the two is the best estimate."},
 {q:`Measure in the app: germanium with tungsten contact, U₀ = 30 mV kept constant, heating to about 70 °C. What barrier height U<sub>D</sub> do you obtain?`,a:0.30,u:"V",abs:0.03,e:`For the tungsten–germanium contact U<sub>D</sub> ≈ 0.30 V (accepted ±0.03 V).`},
 {make(){const a=Math.sqrt(298.15/333.15)*Math.exp(0.27/KB*(1/298.15-1/333.15));return{q:`Measure in the app: Ge–W contact, U₀ = 30 mV. What is the ratio between the currents at 60 °C and at 25 °C?`,a,u:"",tol:0.12,e:`I ∝ (kT)<sup>½</sup>e<sup>−e(U<sub>D</sub> − U₀)/(kT)</sup>: the ratio is about ${qf(a,2)} (accepted within 12%).`};}},
 {make(){const U0=qr(20,40),s=qr(20,40)*100,a=U0/1000+KB*s;return{q:`Calculate: with U₀ = ${U0} mV, the line ln[R<sub>d</sub>/(kT)<sup>½</sup>] versus 1/T has slope ${s} K. What is U<sub>D</sub>?`,a,u:"V",tol:0.01,e:`U<sub>D</sub> = U₀ + (k<sub>B</sub>/e)·slope = ${qf(a,3)} V.`};}},
 {make(){const U0=qr(20,40),I=qr(5,90),a=U0/I*1000;return{q:`Calculate: at U₀ = ${U0} mV the current is ${I} µA. What is the differential resistance R<sub>d</sub> = U₀/I?`,a,u:"Ω",tol:0.01,e:`R<sub>d</sub> = ${qf(a,3)} Ω.`};}}
];
