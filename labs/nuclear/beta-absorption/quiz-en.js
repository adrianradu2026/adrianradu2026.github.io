// Quiz questions for the absorption of beta radiation (English).
const QUIZ=[
 {q:"Why do beta electrons have a continuous energy spectrum?",o:["the energy is shared between the electron and the antineutrino","the electrons lose energy in the source","the nucleus emits several electrons at once"],a:0,e:"Beta decay has three products; the electron receives a variable share of the energy."},
 {q:"What is the plateau that remains beyond the maximum range?",o:["bremsstrahlung photons and X-rays, plus background","very fast electrons","alpha particles"],a:0,e:"Photons are far more penetrating than electrons and pass through all the absorbers."},
 {q:"Predict, then check: which source needs more aluminium to be stopped?",o:["Sr-90/Y-90","Tl-204","both the same"],a:0,e:"Y-90 has E<sub>max</sub> = 2.28 MeV, three times that of Tl-204."},
 {q:"Predict, then check: moving the source from shelf 1 to shelf 2, the slope of the line ln n(x)…",o:["stays practically the same","doubles","halves"],a:0,e:"The solid angle changes, hence n₀, but not the attenuation coefficient."},
 {q:"Measure in the app: with the Tl-204 source on shelf 1, by what factor does the count rate fall when you insert the 54 mg/cm² absorber? (approximately)",a:3.35,u:"",tol:0.15,e:"exp(μ·x) with μ ≈ 23 cm²/g and x = 0.054 g/cm² gives about 3.4, including the departure from the exponential."},
 {q:"Measure in the app: what aluminium thickness (mm) does the 270 mg/cm² absorber have?",a:1,u:"mm",tol:0.03,e:"270 mg/cm² divided by 2.70 g/cm³ is 1 mm."},
 {make(){const E=qr(9,25)/10,R=(0.542*E-0.133)*1000;return{q:`Calculate: the maximum range in aluminium of beta radiation with E<sub>max</sub> = ${qf(E,2)} MeV (in mg/cm²).`,a:R,u:"mg/cm²",tol:0.01,e:`R (mg/cm²) = 1000 × (0.542·E − 0.133) = ${qf(R,4)} mg/cm².`};}},
 {make(){const m=qr(5,30),x=qr(20,200,10),T=Math.exp(-m*x/1000);return{q:`Calculate: what fraction of the electrons passes through a ${x} mg/cm² absorber if μ = ${m} cm²/g?`,a:T,u:"",tol:0.02,e:`exp(−μ·x) = exp(−${qf(m*x/1000,3)}) = ${qf(T,3)}.`};}}
];
