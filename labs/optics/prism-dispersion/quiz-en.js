// Quiz questions for the prism dispersion lab (English).
const QUIZ=[
 {q:"Why does a prism separate the colours of white light?",o:["the refractive index of glass depends on wavelength","the faces of the prism reflect each colour differently","the colours travel at the same speed but along different paths"],a:0,
  e:"Violet has the largest index, so it is deviated the most (normal dispersion)."},
 {q:"Why is the index measured at minimum deviation?",o:["the ray passes symmetrically and n = sin((A+δ)/2)/sin(A/2); around the minimum δ hardly changes with the orientation of the prism","at minimum deviation the line is brightest","only then does the light leave through the second face"],a:0,
  e:"Being an extremum, δ does not depend to first order on small errors in the orientation of the table."},
 {q:"Predict, then check: you replace the crown prism with a flint one. The angular distance between the violet and the yellow mercury lines…",o:["grows several times","stays about the same","decreases"],a:0,
  e:"Flint has a dispersion several times larger than crown."},
 {q:"Predict, then check: you read only vernier A, then only vernier B (minus 180°), for the same position. What do you find?",o:["they differ by a few minutes, and their mean is the correct position","they are always identical","they differ by exactly 1°"],a:0,
  e:"The graduated circle is slightly eccentric; the errors of the two verniers are equal and opposite."},
 {q:`Measure in the app: with the prism apex towards the collimator, what is the angle between the two reflected images?`,a:120,u:"°",tol:0.005,e:`About 2A = 120°, whatever the exact orientation of the prism.`},
 {q:`Measure in the app: what is the minimum deviation of the green mercury line (546.1 nm) in the crown prism?`,a:38.8,u:"°",tol:0.012,e:`For crown, n ≈ 1.519 at 546 nm, so δmin ≈ 38.8°.`},
 {make(){const A=qr(55,65),d=qr(350,550)/10,n=Math.sin((A+d)/2*Math.PI/180)/Math.sin(A/2*Math.PI/180);return{q:`Calculate: a prism with angle A = ${A}° gives, for one line, a minimum deviation of ${qf(d)}°. What is the refractive index?`,a:n,u:"",tol:0.0005,e:`n = sin((A+δ)/2)/sin(A/2) = ${qf(n,5)}.`};}},
 {make(){const a=qr(1500,1700)/1000,b=qr(40,120)/10000,l=qr(420,680),n=a+b/(l/1000)**2;return{q:`Calculate: for a glass, n = ${qf(a)} + ${qf(b)}/λ² (λ in µm). A line has n = ${qf(n,6)}. What is its wavelength?`,a:l,u:"nm",tol:0.005,e:`λ = √(b/(n − a)) = ${qf(l)} nm.`};}}
];
