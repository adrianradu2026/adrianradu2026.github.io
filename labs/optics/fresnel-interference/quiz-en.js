// Quiz questions for the Fresnel biprism and mirrors lab (English).
const AB=(d1,A)=>2*d1*0.517*A*Math.PI/180;   // biprism, virtual source separation (m)
const QUIZ=[
 {q:"Why are the two virtual sources produced by the biprism coherent?",o:["they are images of the same real source", "the biprism makes the light monochromatic", "they are two separate lamps tuned together"],a:0,
  e:"Both beams come from the same wavefront, split by the two halves of the biprism; their phase difference is fixed, so they can interfere."},
 {q:"The separation a of the virtual sources is measured with a lens at its two conjugate positions as a = √(a₁a₂). The advantage is that…",o:["neither the focal length nor the magnification needs to be known", "the lens removes the aberrations of the biprism from the image", "the distance a becomes larger and is easier to measure"],a:0,
  e:"The two image separations are a₁ = ma and a₂ = a/m; their product is a², independent of m and f."},
 {q:"Predict, then check: you increase the biprism angle A. The fringe spacing…",o:["decreases", "increases", "stays the same"],a:0,
  e:"a = 2d₁(n − 1)A grows with A, and i = λL/a decreases; the fringes become finer and the overlap region wider."},
 {q:"Predict, then check: you move the screen farther away (larger L). The fringe spacing…",o:["increases in proportion to L", "decreases in proportion to L", "stays the same, whatever L"],a:0,
  e:"i = λL/a: the angular spacing λ/a is fixed, so the fringes on the screen spread out linearly with distance."},
 {make(){const a=589.3e-9*1/AB(0.1,0.5)*1000;return{q:`Measure in the app: Fresnel biprism, A = 0.5°, sodium lamp, d₁ = 10 cm, L = 1 m. What is the fringe spacing i?`,a,u:"mm",tol:0.02,e:`a = 2d₁(n − 1)A ≈ 0.902 mm (n = 1.517), i = λL/a ≈ ${qf(a,3)} mm (accepted within 2%). Count as many spacings as possible between the cursors.`};}},
 {make(){const a=AB(0.1,0.5)*1000;return{q:`Measure in the app: the same setup (biprism, A = 0.5°, d₁ = 10 cm). What separation of the virtual sources a = √(a₁a₂) do you obtain with the lens?`,a,u:"mm",tol:0.03,e:`a = 2d₁(n − 1)A ≈ ${qf(a,3)} mm (accepted within 3%).`};}},
 {make(){const l=[532,589.3,632.8][qr(0,2)],L=qr(5,20)/10,s=qr(5,20)/10,a=l*1e-9*L/(s*1e-3)*1000;return{q:`Calculate: wavelength ${qf(l)} nm, sources a = ${qf(s)} mm apart, screen at L = ${qf(L)} m. What is the fringe spacing?`,a,u:"mm",tol:0.01,e:`i = λL/a = ${qf(a,3)} mm.`};}},
 {make(){const a1=qr(20,90)/10,a2=qr(5,30)/100,a=Math.sqrt(a1*a2);return{q:`Calculate: with the lens, the images of the two virtual sources are a₁ = ${qf(a1)} mm apart in one position and a₂ = ${qf(a2)} mm in the other. What is the separation of the sources?`,a,u:"mm",tol:0.01,e:`a = √(a₁a₂) = ${qf(a,3)} mm.`};}}
];
