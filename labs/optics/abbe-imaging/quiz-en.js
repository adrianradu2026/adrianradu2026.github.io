// Quiz questions for Abbe imaging (English).
const QUIZ=[
 {q:"What is seen in the focal plane of the lens when the object is a grating?",o:["the diffraction maxima of the grating","a reduced image of the grating","a uniform patch"],a:0,e:"The focal plane holds the Fourier transform of the object."},
 {"q": "Which pair of orders reproduces the fundamental period of grating A in the image?", "o": ["0 and +1", "−1 and +1", "0 and +2"], "a": 0, "e": "Divide the magnified grating period by the absolute difference between the two order numbers."},
 {q:"Predict, then check: with mesh B and a narrow horizontal slit (only the central row of points passes), the screen shows…",o:["only vertical lines","only horizontal lines","the same mesh"],a:0,e:"The horizontal row of points carries only the periodicity along x, that is vertical lines."},
 {q:"Predict, then check: with grating A and the ring set so that only the ±1 orders pass, the period of the image…",o:["is halved","doubles","does not change"],a:0,e:"The +1 and −1 orders differ by two units, so their interference has the period p/2."},
 {make(){const p=qr(30,90),d=632.8e-6*100/(p*1e-3);return{q:`Calculate: the distance between neighbouring maxima in the focal plane (f = 100 mm, λ = 632.8 nm) for a grating with p = ${p} µm (in mm).`,a:d,u:"mm",tol:0.02,e:`Δ = λ·f/p = ${qf(d,3)} mm.`};}},
 {make(){const d=qr(80,200)/100,p=632.8e-6*100/d*1000;return{q:`Calculate: the period of a grating whose neighbouring maxima are ${qf(d,3)} mm apart (f = 100 mm, λ = 632.8 nm), in µm.`,a:p,u:"µm",tol:0.02,e:`p = λ·f/Δ = ${qf(p,3)} µm.`};}},
 {q:"Measure in the app: for mesh B the maxima are closer together along…",o:["y (vertical)","x (horizontal)","the same in both"],a:0,e:"The vertical period is larger, so the step λ·f/p is smaller."},
 {q:"Measure in the app: with grating A and the circular aperture, the lines vanish from the image when the radius falls below…",o:["the distance Δ between neighbouring maxima","half of Δ","twice Δ"],a:0,e:"The aperture then cuts the ±1 orders and only the zero order remains."}
];
