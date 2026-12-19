// Quiz questions for X-ray spectrum and absorption (English).
const QUIZ=[
 {q:"Why does the continuous spectrum have a minimum wavelength?",o:["a photon cannot have more energy than the electron producing it","the crystal does not reflect short wavelengths","the counter does not see energetic photons"],a:0,e:"h·c/λ<sub>min</sub> = e·U."},
 {q:"Why does absorption jump at the K edge as the wavelength decreases?",o:["photons can also ionise the K-shell electrons","the foil gets thicker","free electrons start to absorb"],a:0,e:"A new photoelectric absorption channel opens."},
 {q:"Predict, then check: if you raise the tube voltage, the short limit of the spectrum moves towards angles that are…",o:["smaller","larger","it does not move"],a:0,e:"λ<sub>min</sub> falls as 1/U."},
 {q:"Predict, then check: below 20 kV the Kα and Kβ lines of molybdenum…",o:["disappear","become stronger","move to other angles"],a:0,e:"The electrons no longer have the 20.0 keV needed to ionise the K shell of molybdenum."},
 {make(){const U=qr(20,40),l=1239.84/U;return{q:`Calculate: the minimum wavelength of the spectrum at U = ${U} kV (in pm).`,a:l,u:"pm",tol:0.01,e:`λ<sub>min</sub> = 1239.8/U = ${qf(l,4)} pm.`};}},
 {make(){const l=qr(400,1500)/10,t=Math.asin(l/564.02)*180/Math.PI;return{q:`Calculate: the first-order Bragg angle for λ = ${qf(l,4)} pm on NaCl (d = 282.01 pm), in degrees.`,a:t,u:"°",tol:0.01,e:`sin θ = λ/(2d); θ = ${qf(t,4)}°.`};}},
 {q:"Measure in the app: at 35 kV the molybdenum Kα line appears in first order at a reading of about…",o:["6.9°–7.6°","3.5°","14.6°"],a:0,e:"The Bragg angle is 7.24°, plus the zero error."},
 {q:"At 35 kV and 1.0 mA, measure the first-order molybdenum Kβ and Kα peak count rates. Compared with the spectrum without an absorber, the Kβ/Kα ratio with the zirconium foil…",o:["drops sharply","rises","does not change"],a:0,e:"The K edge of zirconium (68.9 pm) lies between the two lines and strongly absorbs Kβ."}
];
