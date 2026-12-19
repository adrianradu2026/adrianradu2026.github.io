// Quiz questions for the diffraction explorer (English).
const QUIZ=[
 {q:"What is the Fraunhofer diffraction pattern of a screen?",o:["the squared modulus of the Fourier transform of the screen transmission","the geometric shadow of the screen","a reduced image of the screen"],a:0,e:"Far away the amplitude is the Fourier transform of the opening."},
 {q:"What is seen at the centre of the shadow of a small opaque disc lit coherently?",o:["a bright spot (the Poisson spot)","complete darkness","a spot twice as dark as the rest of the shadow"],a:0,e:"All the remaining Fresnel zones contribute in phase on the axis."},
 {q:"Predict, then check: if you narrow the slit from 200 µm to 100 µm, the pattern at 1 m…",o:["becomes twice as wide","becomes twice as narrow","does not change"],a:0,e:"The first minimum is at λ·z/a."},
 {q:"Predict, then check: if you bring the two slits closer together, the fringes…",o:["move further apart","move closer together","stay the same"],a:0,e:"The fringe spacing is λ·z/d."},
 {q:"Measure in the app with the cursor: where is the first minimum for the 200 µm slit at 550 nm and 1 m (in mm)?",a:2.75,u:"mm",tol:0.08,e:"x = λ·z/a = 550 nm · 1 m / 200 µm = 2.75 mm."},
 {q:"Measure in the app: what is the Fresnel number for the 400 µm circular hole at 550 nm and 100 mm?",a:0.727,u:"",tol:0.03,e:"N_F = a²/(λ·z) = (200 µm)²/(550 nm · 0.1 m)."},
 {make(){const a=qr(50,300,10),l=qr(450,650,10),z=qr(5,20)/10,x=l*1e-9*z/(a*1e-6)*1000;return{q:`Calculate: the position of the first minimum for a ${a} µm slit at λ = ${l} nm and a distance of ${qf(z,2)} m (in mm).`,a:x,u:"mm",tol:0.03,e:`x = λ·z/a = ${qf(x,3)} mm.`};}},
 {make(){const D=qr(100,500,20),l=qr(450,650,10),z=qr(5,20)/10,x=1.22*l*1e-9*z/(D*1e-6)*1000;return{q:`Calculate: the radius of the first dark ring of the Airy disc for a hole of diameter ${D} µm at λ = ${l} nm and ${qf(z,2)} m (in mm).`,a:x,u:"mm",tol:0.03,e:`r = 1.22·λ·z/D = ${qf(x,3)} mm.`};}}
];
