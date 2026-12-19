// Quiz questions for the diffraction grating lab (English).
const TH=(l,N,k)=>Math.asin(k*l*1e-9*N*1e3)*180/Math.PI;   // l in nm, N lines/mm
const QUIZ=[
 {q:"Why is each line measured on both sides of the central maximum, θ = (φ<sub>R</sub> − φ<sub>L</sub>)/2?",o:["so that the result does not depend on the unknown zero position of the telescope", "so that the measured wavelength is doubled and easier to read", "because the lines on the right-hand side are always brighter"],a:0,
  e:"The circle reading has an arbitrary origin; the difference of the two symmetric readings is 2θ, whatever the zero."},
 {q:"With N slits, between two neighbouring principal maxima there are…",o:["N − 2 weak secondary maxima", "N weak secondary maxima", "no secondary maxima at all"],a:0,
  e:"The intensity vanishes N − 1 times between two principal maxima, so N − 2 secondary maxima appear; the principal maxima narrow as 1/N."},
 {q:"Predict, then check: in the first order of the mercury spectrum, which line is deviated the most?",o:["the yellow line (≈ 578 nm)", "the violet line (404.7 nm)", "all are deviated equally"],a:0,
  e:"sin θ = kλ/d grows with λ: longer wavelengths are diffracted more, the opposite of a prism."},
 {q:"Predict, then check: in the diffraction pattern of N = 5 slits, how many secondary maxima lie between two principal maxima?",o:["3", "5", "4"],a:0,
  e:"N − 2 = 3 secondary maxima, separated by N − 1 = 4 zeros."},
 {make(){const a=TH(546.1,600,1);return{q:`Measure in the app: mercury lamp, grating with 600 lines/mm, green line (546.1 nm), order 1. What is the diffraction angle θ?`,a,u:"°",abs:0.1,e:`sin θ = λ/d = 546.1 nm × 600 mm⁻¹ = 0.3277, θ ≈ ${qf(a,4)}° (accepted ±0.1°).`};}},
 {make(){const a=TH(577.0,300,2);return{q:`Measure in the app: mercury lamp, grating with 300 lines/mm, yellow line 577.0 nm, order 2. What is θ?`,a,u:"°",abs:0.1,e:`sin θ = 2λ/d = 0.3462, θ ≈ ${qf(a,4)}° (accepted ±0.1°). The two yellow lines are clearly separated in the second order.`};}},
 {make(){const N=[100,300,600][qr(0,2)],k=qr(1,2),t=qr(30,400)/10,a=Math.sin(t*Math.PI/180)/(N*1e3)/k*1e9;return{q:`Calculate: a grating with ${N} lines/mm shows a line in order k = ${k} at θ = ${qf(t,3)}°. What is its wavelength?`,a,u:"nm",tol:0.005,e:`λ = d sin θ/k = ${qf(a,4)} nm.`};}},
 {make(){const k=qr(1,3),a=589.3/(0.6*k);return{q:`Calculate: the sodium doublet (589.0 and 589.6 nm) is to be resolved in order k = ${k}. What is the minimum number of illuminated slits N?`,a,u:"",tol:0.02,e:`λ/Δλ ≤ kN gives N ≥ λ/(kΔλ) ≈ 589.3/(0.6k) = ${qf(a,3)}.`};}}
];
