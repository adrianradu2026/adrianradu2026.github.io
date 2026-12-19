// Quiz questions for thin films (English).
const QUIZ=[
 {q:"Why is the contact line of an air wedge dark when viewed in reflection?",o:["one of the two reflections has a phase jump of π","no light reaches it","the glass absorbs the light"],a:0,e:"At zero thickness the phase difference is just the π jump: destructive interference."},
 {q:"What is the optical thickness of a simple antireflection layer?",o:["a quarter wavelength","one wavelength","half a wavelength"],a:0,e:"nd = λ/4: the reflected waves are in antiphase."},
 {q:"Predict, then check: if you replace the wire with a thinner spacer, the fringes…",o:["move further apart","get closer together","stay the same"],a:0,e:"i = λL/(2nd)."},
 {q:"Predict, then check: if you let water in between the plates, the fringe spacing…",o:["decreases 1.33 times","increases 1.33 times","does not change"],a:0,e:"i is inversely proportional to the index of the medium between the plates."},
 {q:"Measure in the app: what is the reflectance of bare glass (the dotted line for the MgF₂ sample), in per cent? (approximately)",a:4.26,u:"%",abs:0.3,e:"R = ((n − 1)/(n + 1))² with n = 1.52."},
 {make(){const film=window._t.FM.mgf,a=4*film.n*film.d;return{q:"Measure in the app: at what wavelength is the reflection minimum of the MgF₂ layer (nm)? (approximately)",a,u:"nm",abs:7,e:"For this film, λ = 4nd gives "+qf(a,4)+" nm."};}},
 {make(){const l=[589.3,546.1,632.8][qr(0,2)],i=qr(10,60)/100,d=l*1e-6*50/(2*i)*1000;return{q:`Calculate: an air wedge with L = 50.0 mm has a fringe spacing i = ${qf(i,3)} mm in ${qf(l,4)} nm light. What is the thickness of the spacer (µm)?`,a:d,u:"µm",tol:0.01,e:`d = λL/(2i) = ${qf(d,4)} µm.`};}},
 {make(){const n=[1.38,1.46,1.59][qr(0,2)],l1=qr(600,700),l2=qr(480,560),d=1/(2*n*(1/l2-1/l1));return{q:`Calculate: a film with n = ${qf(n,3)} has two neighbouring reflection minima at ${l1} nm and ${l2} nm. What is its thickness (nm)?`,a:d,u:"nm",tol:0.01,e:`d = 1/(2n(1/λ₂ − 1/λ₁)) = ${qf(d,4)} nm.`};}}
];
