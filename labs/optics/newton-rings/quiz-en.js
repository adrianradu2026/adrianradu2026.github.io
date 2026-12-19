// Quiz questions for the Newton's rings lab (English).
const QUIZ=[
 {q:"In reflected light, the centre of the pattern (where lens and plate touch) is…",o:["dark", "bright", "coloured"],a:0,
  e:"The layer thickness is zero, but the reflection at the plate (denser medium) adds half a wavelength: the two waves are in antiphase."},
 {q:"Why is the slope of D<sub>k</sub>² versus k used instead of a single ring?",o:["a small gap at the centre (dust) shifts the numbering, but not the slope", "the rings are slightly elliptical, and the slope averages their two diameters", "the microscope has a zero error that affects only the first ring"],a:0,
  e:"With a gap e₀, D<sub>k</sub>² = 4λR(k + k₀)/n; the constant k₀ only shifts the line, while its slope 4λR/n is unaffected."},
 {q:"Predict, then check: you put water between lens and plate. The rings…",o:["shrink: their diameters decrease by √1.333", "grow: their diameters increase by √1.333", "do not change: only their contrast decreases"],a:0,
  e:"D<sub>k</sub>² = 4kλR/n: the optical thickness of the layer is n times larger, so each ring appears at a smaller radius."},
 {q:"Predict, then check: going outward, the rings…",o:["crowd closer together", "are equally spaced", "move farther apart"],a:0,
  e:"The thickness grows as r², so r<sub>k</sub> ∝ √k: the spacing between successive rings decreases."},
 {q:`Measure in the app: sodium lamp, R = 1 m, air. What is D₁₀² − D₅², in mm²?`,a:5*4*589.3e-9*1e6,u:"mm²",tol:0.02,e:`D<sub>k+m</sub>² − D<sub>k</sub>² = 4mλR/n = 5 × 4 × 589.3 nm × 1 m ≈ 11.79 mm² (accepted within 2%).`},
 {q:`Measure in the app: sodium lamp, R = 1 m, water between lens and plate. What is the slope of the line D<sub>k</sub>² versus k, in mm² per order?`,a:4*589.3e-9/1.333*1e6,u:"mm²",tol:0.02,e:`slope = 4λR/n = 2.357 mm²/1.333 ≈ 1.768 mm² (accepted within 2%).`},
 {make(){const l=[546.1,589.3,632.8][qr(0,2)],R=[0.5,1,2][qr(0,2)],k=qr(1,20),a=2*Math.sqrt(k*l*1e-9*R)*1000;return{q:`Calculate: light of ${qf(l)} nm, a lens with R = ${qf(R)} m, air layer. What is the diameter of dark ring k = ${k} (perfect contact)?`,a,u:"mm",tol:0.01,e:`D<sub>k</sub> = 2√(kλR) = ${qf(a,3)} mm.`};}},
 {make(){const l=[546.1,589.3,632.8][qr(0,2)],s=qr(100,900)/100,a=s*1e-6/(4*l*1e-9);return{q:`Calculate: with light of ${qf(l)} nm in air, the line D<sub>k</sub>² versus k has slope ${qf(s,3)} mm². What is the radius of curvature of the lens?`,a,u:"m",tol:0.01,e:`R = slope/(4λ) = ${qf(a,3)} m.`};}}
];
