// Quiz questions for the photometry lab (English).
const QUIZ=[
 {q:"For a point source, when the distance doubles, the illuminance…",o:["becomes 4 times smaller", "becomes 2 times smaller", "does not change at all"],a:0,
  e:"The same flux spreads over a sphere whose area grows as r²: E = I/r²."},
 {q:"On a log–log plot of E versus r for a point source, the line has slope…",o:["−2", "−1", "+2"],a:0,
  e:"lg E = lg I − 2 lg r; the intercept gives the luminous intensity I."},
 {q:"Predict, then check: with the extended diffusing panel, at short distances the illuminance grows…",o:["more slowly than 1/r²", "faster than 1/r²", "exactly as 1/r²"],a:0,
  e:"For a disc of radius a, E = I/(r² + a²): the 1/r² law holds only for r ≫ a."},
 {q:"Predict, then check: you turn the lux meter by 60° away from the source. The illuminance…",o:["is halved", "drops to zero", "does not change"],a:0,
  e:"Lambert’s law: E = I cos θ/r², and cos 60° = 0.5."},
 {q:`Measure in the app: small bulb (I = 40 cd), dark room, lux meter perpendicular at r = 50 cm from the filament. What illuminance does it show (background subtracted)?`,a:160,u:"lx",tol:0.09,e:`E = I/r² = 40/0.25 = 160 lx (accepted within 9%, since the detector calibration and the filament position are slightly uncertain).`},
 {q:`Measure in the app: small bulb, lux meter at a fixed distance, turned by 60°. What is E(60°)/E(0°) (background subtracted)?`,a:0.5,u:"",abs:0.03,e:`cos 60° = 0.5 (accepted ±0.03).`},
 {make(){const I=qr(20,200),r=qr(20,150),t=qr(0,8)*10,a=I*Math.cos(t*Math.PI/180)/(r/100)**2;return{q:`Calculate: a point source of ${I} cd, a surface at r = ${r} cm, tilted by θ = ${t}° to the rays. What is the illuminance?`,a,u:"lx",tol:0.01,e:`E = I cos θ/r² = ${qf(a,3)} lx.`};}},
 {make(){const A=qr(2,10),r=qr(10,60),a=(1-r*r/(r*r+A*A))*100;return{q:`Calculate: a luminous disc of radius a = ${A} cm, observed on its axis at r = ${r} cm. By how much (in %) is E lower than the point-source value I/r²?`,a,u:"%",tol:0.01,e:`E = I/(r² + a²), so the relative deficit is a²/(r² + a²) = ${qf(a,3)}%.`};}}
];
