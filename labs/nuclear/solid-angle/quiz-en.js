// Quiz questions for the solid-angle method lab (English).
const QG=(r,d)=>(1-d/Math.sqrt(d*d+r*r))/2;   // geometry factor Ω/4π of a circular aperture
const QUIZ=[
 {q:"The geometry factor G = Ω/4π is…",o:["the fraction of the emitted particles that travel towards the aperture", "the detection efficiency of the counter for particles entering the window", "the correction for the pulses lost during the dead time of the counter"],a:0,
  e:"A point source emits isotropically, so the fraction entering the aperture equals the solid angle it subtends divided by 4π."},
 {q:"Far from the aperture (d much larger than its radius r), the geometry factor is approximately…",o:["r²/(4d²)", "r/(2d)", "r²/d²"],a:0,
  e:"Ω ≈ πr²/d², and G = Ω/4π; the exact expression is G = ½[1 − d/√(d² + r²)]."},
 {q:"Predict, then check: aperture of 10 mm radius instead of 5 mm, same distance. The net count rate…",o:["becomes about four times larger", "becomes about two times larger", "stays practically the same"],a:0,
  e:"G is nearly proportional to the area of the aperture."},
 {q:"Predict, then check: the activity computed from measurements at different distances and apertures…",o:["comes out the same within the errors, once all the corrections are applied", "grows with the distance, because fewer particles are lost on the way", "depends on the aperture, because a larger one collects more particles"],a:0,
  e:"A = n/(εG), with n the true net rate: the activity belongs to the source, not to the geometry."},
 {make(){const a=QG(10,50)/QG(10,100);return{q:`Measure in the app: aperture of 10 mm radius. What is the ratio between the net count rates at 50 mm and at 100 mm?`,a,u:"",tol:0.08,e:`G(50 mm)/G(100 mm) ≈ ${qf(a,3)}, slightly less than 4 because at 50 mm the aperture is no longer small compared with the distance (accepted within 8%; correct for the dead time).`};}},
 {q:`Measure in the app: source S1. What activity do you obtain?`,a:4,u:"kBq",tol:0.28,e:`In the app the activity of S1 is between 3 and 5 kBq, different in each session (accepted 4 kBq ± 28%). Check that different geometries give the same value.`},
 {make(){const r=[5,10,15][qr(0,2)],d=qr(4,24)*5,a=QG(r,d);return{q:`Calculate: aperture of radius ${r} mm at ${d} mm from a point source. What is the geometry factor G = Ω/4π?`,a,u:"",tol:0.01,e:`G = ½[1 − d/√(d² + r²)] = ${qf(a,3)}.`};}},
 {make(){const r=[5,10,15][qr(0,2)],d=qr(6,20)*5,n=qr(20,300)/10,a=n/(0.90*QG(r,d))/1000;return{q:`Calculate: aperture of radius ${r} mm at ${d} mm; the true net rate is ${qf(n)} s⁻¹ and the efficiency ε = 0.90. What is the activity of the source?`,a,u:"kBq",tol:0.01,e:`A = n/(εG) = ${qf(a,3)} kBq.`};}}
];
