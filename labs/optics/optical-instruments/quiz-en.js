// Quiz questions for the microscope and the telescope (English).
const QUIZ=[
 {q:"What sets the smallest detail a microscope objective can reproduce?",o:["the numerical aperture and the wavelength","the eyepiece magnification","the camera zoom"],a:0,e:"d<sub>min</sub> = λ/(2·NA)."},
 {q:"What does the resolving power of a telescope depend on?",o:["the diameter of the objective","the focal length of the eyepiece","the length of the tube"],a:0,e:"The minimum angle is of the order of λ/D."},
 {q:"Predict, then check: if you switch from the red filter to the blue one, the finest resolved period…",o:["decreases","increases","does not change"],a:0,e:"d<sub>min</sub> is proportional to λ."},
 {q:"Predict, then check: if you halve the telescope aperture, the exit pupil…",o:["is halved","doubles","does not change"],a:0,e:"d′ = D/M."},
 {q:"Measure in the app: with the 10× objective, how many micrometres does one eyepiece-micrometer division represent? (approximately)",a:100/window._t.OB[10].M,u:"µm",tol:0.03,e:"k = 100 µm/M<sub>ob</sub> ≈ "+qf(100/window._t.OB[10].M,3)+" µm."},
 {q:"Measure in the app: what is the magnification of the telescope with f₁ = 500 mm and f₂ = 25 mm? (approximately)",a:window._t.F1[500]/window._t.F2[25],u:"",tol:0.05,e:"M = f₁/f₂ ≈ "+qf(window._t.F1[500]/window._t.F2[25],3)+"."},
 {make(){const l=[450,550,650][qr(0,2)],NA=[0.1,0.25,0.4,0.65,0.95,1.25][qr(0,5)],d=l/1000/(2*NA);return{q:`Calculate: the minimum period reproduced by an objective with NA = ${qf(NA,3)} in ${l} nm light (in µm).`,a:d,u:"µm",tol:0.01,e:`d<sub>min</sub> = λ/(2·NA) = ${qf(d,3)} µm.`};}},
 {make(){const D=qr(4,20)*5,l=550,th=1.22*l*1e-9/(D/1000)*206265;return{q:`Calculate: the minimum angle between two stars separated (Rayleigh criterion) by an objective with D = ${D} mm, at λ = 550 nm (in arcseconds).`,a:th,u:"″",tol:0.01,e:`θ = 1.22λ/D = ${qf(th,3)}″.`};}}
];
