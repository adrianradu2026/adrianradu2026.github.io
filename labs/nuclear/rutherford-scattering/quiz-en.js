// Quiz questions for Rutherford scattering (English).
const QUIZ=[
 {q:"What did the observation of alpha particles scattered at large angles show?",o:["the positive charge of the atom is concentrated in a very small nucleus","the atom is a uniform sphere of positive charge","alpha particles are absorbed by electrons"],a:0,e:"Only a very strong electric field, near a concentrated charge, can turn an alpha particle back."},
 {q:"Why do the points depart from the 1/sin⁴(θ/2) law below about 10°?",o:["multiple small-angle scattering and the beam width dominate","the nucleus is too large","the detector is saturated"],a:0,e:"Many small deflections by different atoms add up statistically and broaden the beam."},
 {q:"Predict, then check: from 15° to 30° the count rate falls by about…",o:["15 times","2 times","4 times"],a:0,e:"[sin(15°)/sin(7.5°)]⁴ ≈ 15.5."},
 {q:"Predict, then check: at the same angle, the 1 µm gold foil gives, compared with the 2 µm one, a count rate…",o:["about half","four times lower","equal"],a:0,e:"The number of nuclei encountered is proportional to the thickness."},
 {q:"Measure in the app: with 2 µm gold and the wide collimator, how many counts per second are recorded 15° from the beam centre? (approximately)",a:0.17,u:"s⁻¹",tol:0.45,e:"About 0.17 s⁻¹: a few hundred counts in half an hour."},
 {q:"Measure in the app: without a foil, what is the full width at half maximum of the wide beam (degrees)? (approximately)",a:6.3,u:"°",tol:0.25,e:"The measured profile (beam and detector aperture) is about 6° wide."},
 {make(){const E=qr(40,80)/10,Z=[79,47,29,13][qr(0,3)],D=2*Z*1.44/E;return{q:`Calculate: the distance of closest approach for a ${qf(E,2)} MeV alpha particle and a nucleus with Z = ${Z} (in fm).`,a:D,u:"fm",tol:0.01,e:`D = 2·Z·1.44/E = ${qf(D,4)} fm.`};}},
 {make(){const a=qr(10,30),b=qr(40,90),r=Math.pow(Math.sin(b*Math.PI/360)/Math.sin(a*Math.PI/360),4);return{q:`Calculate: how many times larger is the count rate at ${a}° than at ${b}°, according to Rutherford’s law?`,a:r,u:"",tol:0.02,e:`[sin(${b}°/2)/sin(${a}°/2)]⁴ = ${qf(r,4)}.`};}}
];
