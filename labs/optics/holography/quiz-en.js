// Quiz questions for holography (English).
const QUIZ=[
 {q:"What does a hologram record that a photograph does not?",o:["the phase of the object wave","the colour of the object","the exposure time"],a:0,e:"The phase is encoded in the position of the interference fringes with the reference wave."},
 {q:"Why is laser light needed to record a hologram?",o:["the two beams must be coherent","the laser is more powerful","the laser has a single direction"],a:0,e:"Stable interference fringes require a constant phase difference between the beams."},
 {q:"Predict, then check: reconstructing with the green laser instead of the red one, at normal incidence, order 1 appears at an angle that is…",o:["smaller","larger","the same"],a:0,e:"sin β = λ′/Λ, and λ′ is smaller."},
 {q:"Predict, then check: if you expose the plate three times longer than the optimum, the intensity of order 1…",o:["decreases","triples","stays at its maximum"],a:0,e:"The efficiency J₁²(φ) falls after the maximum at φ = 1.84 rad."},
 {make(){const a=qr(15,35),b=qr(8,25),L=0.6328/(Math.sin(a*Math.PI/180)+Math.sin(b*Math.PI/180));return{q:`Calculate: the fringe period for two 632.8 nm beams falling at ${a}° and ${b}° on either side of the normal (in µm).`,a:L,u:"µm",tol:0.02,e:`Λ = λ/(sin θ₁ + sin θ₂) = ${qf(L,3)} µm.`};}},
 {make(){const N=qr(20,90)/10,w=N*0.6328/2;return{q:`Calculate: the displacement of a point where N = ${qf(N,2)} fringes are counted, for λ = 632.8 nm (in µm).`,a:w,u:"µm",tol:0.02,e:`w = N·λ/2 = ${qf(w,3)} µm.`};}},
 {q:"Measure in the app: with θ<sub>R</sub> = 25°, ratio 1 : 1 and 15 s, order 1 holds about…",o:["30–34 % of the light","5 %","80 %"],a:0,e:"It is close to the 33.9 % maximum of a thin phase hologram."},
 {q:"Measure in the app: in interferometry the fringes on the bar are closer together…",o:["towards the free end","towards the clamp","the same everywhere"],a:0,e:"The slope of the deflection w(x) increases towards the free end."}
];
