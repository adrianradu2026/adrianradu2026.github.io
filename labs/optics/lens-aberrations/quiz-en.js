// Quiz questions for lens aberrations (English).
const QUIZ=[
 {q:"Where do rays from the edge of a converging lens cross the axis, compared with those near the axis?",o:["closer to the lens","farther from the lens","at the same point"],a:0,e:"The spherical surface deviates the marginal rays more than a single focus would require."},
 {q:"Why is the blue focus closer to the lens than the red one?",o:["the refractive index is larger in blue","blue light travels faster in glass","the blue filter is thicker"],a:0,e:"f = R/(n − 1), and n increases towards short wavelengths."},
 {q:"Predict, then check: turning the lens with its convex side towards the source, the distance between the foci of the 5 and 20 mm zones…",o:["drops almost 4 times","grows 4 times","does not change"],a:0,e:"The deviation is shared between the two faces and spherical aberration decreases."},
 {q:"Predict, then check: going from the 40 mm iris to the 10 mm one, the smallest patch of light…",o:["becomes much smaller","becomes larger","stays the same"],a:0,e:"Only rays near the axis remain, with foci very close together."},
 {make(){const R=qr(60,100),n=qr(150,170)/100,f=R/(n-1);return{q:`Calculate: the paraxial focal length of a plano-convex lens with R = ${R} mm and n = ${qf(n,3)} (in mm).`,a:f,u:"mm",tol:0.01,e:`f = R/(n − 1) = ${qf(f,4)} mm.`};}},
 {make(){const f=qr(120,180),v=qr(30,65),d=f/v;return{q:`Calculate: the difference f<sub>red</sub> − f<sub>blue</sub> for a lens with f = ${f} mm made of glass with Abbe number ${v} (in mm).`,a:d,u:"mm",tol:0.02,e:`Δf = f/ν = ${qf(d,3)} mm.`};}},
 {q:"Measure in the app: for lens A with the plane side facing the source, in green, the focus of the h = 20 mm zone is, compared with that of the h = 5 mm zone…",o:["9–13 mm closer to the lens","1 mm closer","10 mm farther"],a:0,e:"The longitudinal spherical aberration is of the order of 10 mm."},
 {q:"Measure in the app: with the 40 mm iris and white light, before the smallest patch the edge of the patch is…",o:["reddish","bluish","white"],a:0,e:"Before the focus the red rays, deviated less, lie on the outside."}
];
