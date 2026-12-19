// Quiz questions for the electron velocity distribution lab (English).
const QKQ=1.319e5;   // m·α²/(2k_B), K/A²
const QUIZ=[
 {q:"With no anode voltage, a small anode current still flows because…",o:["the electrons leave the hot cathode with thermal speeds of their own", "the anode attracts them even when no voltage is applied to it", "the magnetic field of the coil pushes them towards the anode"],a:0,
  e:"The emitted electrons form a gas with a Maxwell distribution at the cathode temperature."},
 {q:"The magnetic field of the coil lets through to the anode only the electrons…",o:["with transverse speed above the threshold v₀ proportional to the coil current", "slower than a threshold speed v₀ proportional to the coil current", "emitted exactly along the axis, whatever their speed"],a:0,
  e:"The slower electrons move on circles too small to reach the anode; v₀ = α·I<sub>B</sub>."},
 {q:"Predict, then check: the plot of ln I<sub>A</sub> against I<sub>B</sub>² is…",o:["a straight line with negative slope", "a straight line with positive slope", "a parabola"],a:0,
  e:"I<sub>A</sub> = I₀·e<sup>−mv₀²/(2kT)</sup>, with v₀ ∝ I<sub>B</sub>: the slope is −mα²/(2kT)."},
 {q:"Predict, then check: you raise the filament voltage from 5 V to 7 V. The line ln I<sub>A</sub>(I<sub>B</sub>²)…",o:["starts higher and falls less steeply", "starts higher and falls more steeply", "starts lower and falls less steeply"],a:0,
  e:"A hotter cathode emits more electrons, and a larger fraction of them are fast."},
 {q:`Measure in the app: filament voltage 6 V. What temperature of the electron gas do you obtain from the slope?`,a:1300,u:"K",tol:0.07,e:`T = −(mα²/2k)/slope, with mα²/(2k) = 1.319 × 10⁵ K/A²: about 1300 K (accepted within 7%).`},
 {make(){const a=Math.exp(-QKQ*0.01/1300);return{q:`Measure in the app: filament voltage 6 V. What is the ratio I<sub>A</sub>(I<sub>B</sub> = 100 mA)/I<sub>A</sub>(0)?`,a,u:"",tol:0.08,e:`e<sup>−1.319 × 10⁵ × 0.01/1300</sup> ≈ ${qf(a,3)} (accepted within 8%).`};}},
 {make(){const T=qr(100,180)*10,a=Math.sqrt(2*1.380649e-23*T/9.1093837e-31)/1e5;return{q:`Calculate: what is the most probable speed v<sub>p</sub> = √(2kT/m) of the electrons at T = ${T} K?`,a,u:"× 10⁵ m/s",tol:0.01,e:`v<sub>p</sub> = ${qf(a,4)} × 10⁵ m/s.`};}},
 {make(){const s=-qr(80,130),a=QKQ/(-s);return{q:`Calculate: the line ln I<sub>A</sub> against I<sub>B</sub>² has slope ${s} A⁻². What is the temperature? (mα²/(2k) = 1.319 × 10⁵ K/A²)`,a,u:"K",tol:0.01,e:`T = 1.319 × 10⁵/|slope| = ${qf(a,4)} K.`};}}
];
