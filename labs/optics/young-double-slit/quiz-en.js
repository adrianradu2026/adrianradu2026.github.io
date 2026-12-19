// Quiz questions for Young's double slit lab (English).
const NF=(d,b)=>{const m=d/b,K=Math.abs(m-Math.round(m))<1e-9?Math.round(m)-1:Math.floor(m);return 2*K+1;};
const QUIZ=[
 {q:"The fringe spacing in Young’s experiment is i = λD/d. If you double the slit separation d…",o:["the fringes become twice as close", "the fringes become twice as far apart", "the spacing does not change"],a:0,
  e:"i ∝ 1/d: sources farther apart give a faster change of the path difference across the screen."},
 {q:"The brightness of the fringes decreases away from the centre because…",o:["the fringes are modulated by the diffraction pattern of each slit", "the laser beam gets weaker towards its edges, like any beam", "the screen is farther from the slits at the edges of the pattern"],a:0,
  e:"I(x) is the product of cos² interference and the single-slit (sin u/u)² envelope, whose first zero is at x = λD/b."},
 {q:"Predict, then check: with the white LED, the fringes…",o:["are coloured, and only a few are visible", "are identical to those of a laser", "disappear completely from the screen"],a:0,
  e:"Each wavelength gives its own spacing; they all coincide only at the centre, and away from it the colours mix and wash out."},
 {q:"Predict, then check: same slits and distance, the blue laser (450 nm) instead of the red one (650 nm). The fringe spacing…",o:["decreases", "increases", "does not change"],a:0,
  e:"i = λD/d decreases with λ."},
 {q:`Measure in the app: He-Ne laser, slit separation d = 0.25 mm, D = 2.0 m. What is the fringe spacing i?`,a:632.8e-9*2/0.25e-3*1000,u:"mm",tol:0.02,e:`i = λD/d = 632.8 nm × 2 m / 0.25 mm ≈ 5.06 mm (accepted within 2%). Measure n spacings at once.`},
 {q:`Measure in the app: red diode laser (650 nm), d = 0.10 mm, D = 1.0 m. What is the fringe spacing?`,a:6.5,u:"mm",tol:0.02,e:`i = λD/d = 6.5 mm (accepted within 2%).`},
 {make(){const d=[0.1,0.15,0.25,0.5][qr(0,3)],D=qr(10,60)/20,i=qr(10,150)/10,a=i*1e-3*d*1e-3/D*1e9;return{q:`Calculate: slits ${qf(d)} mm apart, screen at D = ${qf(D)} m, fringe spacing i = ${qf(i)} mm. What is the wavelength?`,a,u:"nm",tol:0.01,e:`λ = id/D = ${qf(a,4)} nm.`};}},
 {make(){const d=[0.1,0.15,0.25,0.5][qr(0,3)],b=[0.02,0.04,0.08][qr(0,2)],a=NF(d,b);return{q:`Calculate: slit separation d = ${qf(d)} mm, slit width b = ${qf(b)} mm. How many bright fringes lie inside the central diffraction maximum?`,a,u:"",abs:0.1,e:`The diffraction zero at x = λD/b corresponds to the interference order d/b = ${qf(d/b,3)}; the bright fringes with |k| < d/b are inside (a fringe exactly at the zero is missing): ${a} fringes.`};}}
];
