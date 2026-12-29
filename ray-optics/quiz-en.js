// Quiz questions for the geometrical-optics app (English).
const QUIZ=[
 {q:"Where must the object be placed relative to a converging lens for it to act as a magnifier?",o:["between the focus and the lens","beyond twice the focal length","exactly at twice the focal length"],a:0,e:"For p < f the image is virtual, upright and enlarged."},
 {q:"Why can chromatic aberration not be removed by stopping down?",o:["the distance between the foci of the colours does not depend on the aperture","the stop absorbs the blue","the refractive index grows with the aperture"],a:0,e:"f<sub>C</sub> − f<sub>F</sub> ≈ f/V depends only on the glass and on the focal length."},
 {q:"Predict, then check: a plano-convex lens focuses a parallel beam better if it has towards the light…",o:["its curved side","its flat side","it does not matter"],a:0,e:"With the curved side forward the deviation is shared between the two surfaces and the spherical aberration is about four times smaller."},
 {q:"Predict, then check: in a Keplerian telescope with f₁ = 40 cm and f₂ = 10 cm, a beam tilted by 1° emerges tilted by…",o:["4°, on the other side of the axis","4°, on the same side","0.25°"],a:0,e:"M = −f₁/f₂ = −4: the image is magnified 4 times and inverted."},
 {q:"Measure in the app: where does the image of an object 40 cm from a converging lens with f = 15 cm form (cm)?",a:24,u:"cm",tol:0.02,e:"1/p′ = 1/15 − 1/40, so p′ = 24 cm."},
 {q:"Measure in the app: what is the minimum deviation for yellow in a 60° flint prism (degrees)? (approximately)",a:59.6,u:"°",tol:0.02,e:"D<sub>min</sub> = 2·arcsin(n·sin 30°) − 60°, with n = 1.728."},
 {make(){const f=qr(8,25),p=qr(30,60),q=1/(1/f-1/p);return{q:`Calculate: the image distance for a converging lens with f = ${f} cm and an object at ${p} cm (in cm).`,a:q,u:"cm",tol:0.01,e:`p′ = f·p/(p − f) = ${qf(q,4)} cm.`};}},
 {make(){const A=[45,60][qr(0,1)],n=qr(150,175)/100,D=(2*Math.asin(n*Math.sin(A*Math.PI/360))-A*Math.PI/180)*180/Math.PI;return{q:`Calculate: the minimum deviation in a prism with A = ${A}° and n = ${qf(n,3)} (in degrees).`,a:D,u:"°",tol:0.01,e:`D<sub>min</sub> = 2·arcsin(n·sin(A/2)) − A = ${qf(D,4)}°.`};}}
];
