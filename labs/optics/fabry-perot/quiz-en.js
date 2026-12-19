// Quiz questions for the Fabry–Perot interferometer (English).
const QUIZ=[
 {q:"Why are Fabry–Perot rings much narrower than the fringes of a two-beam interferometer?",o:["many successively reflected waves interfere","the light is more intense","the lens has a long focal length"],a:0,e:"The more waves overlap, the stricter the condition for a maximum."},
 {q:"What happens to the finesse if the mirror reflectance increases?",o:["it increases","it decreases","it does not change"],a:0,e:"F = π·√R/(1 − R) grows rapidly as R approaches 1."},
 {q:"Predict, then check: if you double the mirror spacing, the number of rings in the field…",o:["roughly doubles","is halved","does not change"],a:0,e:"The slope of D²(p) is inversely proportional to d."},
 {q:"Predict, then check: at the same spacing the green mercury rings are, compared with the red laser rings…",o:["closer together","farther apart","equally spaced"],a:0,e:"The slope of D²(p) is proportional to λ."},
 {make(){const d=qr(5,30)/10,l=qr(500,650),f=l*l/(2*d*1e6)*1000;return{q:`Calculate: the free spectral range for d = ${qf(d,2)} mm and λ = ${l} nm (in pm).`,a:f,u:"pm",tol:0.02,e:`Δλ = λ²/(2d) = ${qf(f,3)} pm.`};}},
 {make(){const R=qr(80,95)/100,F=Math.PI*Math.sqrt(R)/(1-R);return{q:`Calculate: the finesse of an etalon with reflectance R = ${qf(R,2)}.`,a:F,u:"",tol:0.02,e:`F = π·√R/(1 − R) = ${qf(F,3)}.`};}},
 {q:"Measure in the app: with the sodium lamp the first discordance (rings interleaved at equal distances) appears at a reading s of about…",o:["0.02–0.12 mm","1 mm","3 mm"],a:0,e:"At d = λ²/(4·Δλ) ≈ 0.145 mm, minus the micrometer offset."},
 {q:"Measure in the app: with the laser at s = 1.000 mm the 16 mm field holds about…",o:["10–12 rings","3 rings","50 rings"],a:0,e:"p ≈ d·θ²/λ, with θ = 0.08 rad."}
];
