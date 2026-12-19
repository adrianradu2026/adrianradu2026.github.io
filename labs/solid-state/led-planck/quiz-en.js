// Quiz questions for Planck's constant with LEDs (English).
const QUIZ=[
 {q:"Why is h found from the slope of the line U<sub>p</sub>(f) and not from a single LED?",o:["the threshold contains a constant that depends on the convention; the slope does not","a single LED emits no photons","the frequency of an LED cannot be measured"],a:0,e:"U<sub>p</sub> = h·f/e + constant: the constant shifts the line but does not change its slope."},
 {q:"Why is the first-order maximum measured on both sides of the central image?",o:["the zero error of the graduated circle cancels","the light is brighter","the wavelength doubles"],a:0,e:"θ = (θ<sub>right</sub> − θ<sub>left</sub>)/2 does not depend on the position of the zero."},
 {q:"Predict, then check: which LED has the larger threshold voltage?",o:["the blue one","the red one","the infrared one"],a:0,e:"Blue photons have the highest energy of the three, so they need the highest voltage."},
 {q:"Predict, then check: on a logarithmic scale, the I(U) characteristic of an LED at small currents is…",o:["a straight line","a parabola","horizontal"],a:0,e:"I ∝ exp(e·U/(n·k<sub>B</sub>T)), so log I rises linearly with U."},
 {q:"Measure in the app: what is the voltage across the red LED at 10 mA (V)? (approximately)",a:1.90,u:"V",tol:0.04,e:"Red AlInGaP LEDs have about 1.9 V at 10 mA."},
 {q:"Measure in the app: at what angle from the central image does the maximum of the blue LED appear (degrees)? (approximately)",a:16.2,u:"°",abs:0.6,e:"sin θ = λ/d = 465/1666.7, so θ ≈ 16.2°."},
 {make(){const l=qr(400,950,10),E=1239.84/l;return{q:`Calculate: the energy of a photon with λ = ${l} nm (in eV).`,a:E,u:"eV",tol:0.01,e:`E = h·c/λ = 1239.84/${l} = ${qf(E,4)} eV.`};}},
 {make(){const th=qr(140,330)/10,l=1e6/600*Math.sin(th*Math.PI/180);return{q:`Calculate: a grating with 600 lines/mm gives the first-order maximum at θ = ${qf(th,3)}°. What is λ (nm)?`,a:l,u:"nm",tol:0.01,e:`λ = d·sin θ = 1666.7·sin ${qf(th,3)}° = ${qf(l,4)} nm.`};}}
];
