// Quiz questions for annihilation radiation (English).
const QUIZ=[
 {q:"Why do the two annihilation photons leave in opposite directions?",o:["the total momentum of the electron–positron pair at rest is zero","the photons repel each other electrically","the detectors attract them"],a:0,e:"Conservation of momentum requires the momenta of the two photons to cancel."},
 {q:"Why does each photon carry 511 keV?",o:["it is the rest energy of the electron, m·c²","it is the decay energy of ²²Na","it is the binding energy of the electron"],a:0,e:"The rest energy 2·m·c² is shared equally between the two photons."},
 {q:"Predict, then check: if you move the detectors away from the source, the curve of coincidences against angle becomes…",o:["narrower","wider","unchanged"],a:0,e:"The angular width is proportional to a/r."},
 {q:"Predict, then check: at 90° the coincidences are, compared with those at 180°…",o:["hundreds of times fewer","just as many","half as many"],a:0,e:"Only the coincidences with the 1275 keV photon and the accidental ones remain."},
 {make(){const ra=qr(500,3000,100),rb=qr(500,3000,100),tau=[20,100,1000][qr(0,2)],r=2*tau*1e-9*ra*rb;return{q:`Calculate: the accidental coincidence rate for R<sub>A</sub> = ${ra} s⁻¹, R<sub>B</sub> = ${rb} s⁻¹ and τ = ${tau} ns (in s⁻¹).`,a:r,u:"s⁻¹",tol:0.02,e:`R = 2·τ·R<sub>A</sub>·R<sub>B</sub> = ${qf(r,3)} s⁻¹.`};}},
 {make(){const r=[100,150,200,300][qr(0,3)],f=1.616*19/r*180/Math.PI;return{q:`Calculate: the full width at half maximum of the angular curve for detectors of radius 19 mm placed at ${r/10} cm (in degrees).`,a:f,u:"°",tol:0.02,e:`Δθ = 1.62·a/r = ${qf(f,3)}°.`};}},
 {q:"Measure in the app: the coincidence maximum occurs at an arm reading…",o:["1°–2.5° away from 180°","exactly at 180.0°","at 90°"],a:0,e:"The arm scale has a zero error."},
 {q:"Measure in the app: at the angular maximum, with the 511 keV window, the ratio N<sub>c</sub>/N<sub>A</sub> is about…",o:["0.2–0.3","0.01","0.9"],a:0,e:"It is the detection efficiency of the 511 keV peak in detector B."}
];
