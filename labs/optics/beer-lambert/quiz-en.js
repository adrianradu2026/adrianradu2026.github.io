// Quiz questions for the Beer–Lambert law (English).
const QUIZ=[
 {q:"What does an absorbance A = 2 mean?",o:["1 % of the light gets through","2 % of the light gets through","half the light gets through"],a:0,e:"T = 10^(−A) = 0.01."},
 {q:"Why is the calibration done at the maximum of the absorption band?",o:["the sensitivity is highest and the slit width matters least","the lamp is brightest there","the solution does not absorb there"],a:0,e:"At the maximum the spectrum is flat and ε is largest."},
 {q:"Predict, then check: if you double the cell thickness, a transmittance of 50 % becomes…",o:["25 %","0 %","12.5 %"],a:0,e:"T = 10^(−εcl): the absorbance doubles, the transmittance is squared."},
 {q:"Predict, then check: with the 20 nm slit instead of 2 nm, the absorbance measured at the narrow maximum of methylene blue…",o:["decreases","increases","does not change"],a:0,e:"The wide slit mixes in less strongly absorbed wavelengths."},
 {q:"Measure in the app: at what wavelength is the highest maximum of permanganate (nm)? (approximately)",a:526,u:"nm",abs:5,e:"The permanganate band has its main maximum at about 525 nm."},
 {q:"Measure in the app: what is the absorbance of the 0.20 mmol/L KMnO₄ solution in the 1 cm cell at 525 nm? (approximately)",a:0.5,u:"",tol:0.1,e:"A = ε·c·l ≈ 2500 · 2·10⁻⁴ · 1."},
 {make(){const T=qr(5,90),A=-Math.log10(T/100);return{q:`Calculate: the absorbance of a sample with a transmittance of ${T} %.`,a:A,u:"",tol:0.01,e:`A = −log(T) = ${qf(A,4)}.`};}},
 {make(){const e=qr(10,80)*100,l=[1,2,5][qr(0,2)],A=qr(20,90)/100,c=A/(e*l)*1000;return{q:`Calculate: a solution with ε = ${e} L·mol⁻¹·cm⁻¹ has A = ${qf(A,3)} in a ${l} cm cell. What is its concentration (mmol/L)?`,a:c,u:"mmol/L",tol:0.01,e:`c = A/(ε·l) = ${qf(c,4)} mmol/L.`};}}
];
