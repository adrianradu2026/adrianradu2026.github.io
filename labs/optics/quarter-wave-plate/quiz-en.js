// Quiz questions for the quarter-wave plate lab (English).
const QUIZ=[
 {q:"A quarter-wave plate turns linear polarisation at 45° to its axes into…",o:["circular polarisation", "linear polarisation at 90°", "unpolarised light"],a:0,
  e:"The two components along the axes are equal and 90° out of phase: the tip of the field traces a circle."},
 {q:"After a quarter-wave plate, the axes of the polarisation ellipse lie…",o:["along the axes of the plate", "along the polariser axis", "at 45° to the plate axes"],a:0,
  e:"The two components, E₀cos α and E₀sin α, are in quadrature along the plate axes, so these are the axes of the ellipse, with b/a = tan α."},
 {q:"Predict, then check: λ/4 plate at α = 45°. As the analyser turns, the photocurrent…",o:["stays practically constant", "varies between a maximum and zero", "has four maxima"],a:0,
  e:"Circularly polarised light has the same component along every direction: I<sub>min</sub>/I<sub>max</sub> = 1."},
 {q:"Predict, then check: half-wave plate at angle α to the polariser. The light leaving it is…",o:["linearly polarised, rotated by 2α", "circularly polarised, whatever α", "elliptically polarised, with axis ratio tan α"],a:0,
  e:"A phase delay of π reverses one component: the polarisation stays linear, mirrored about the plate axis, i.e. rotated by 2α."},
 {q:`Measure in the app: λ/4 plate at α = 30°. What is I<sub>min</sub>/I<sub>max</sub> when you rotate the analyser (background subtracted)?`,a:1/3,u:"",abs:0.02,e:`b/a = tan 30°, so I<sub>min</sub>/I<sub>max</sub> = tan²30° = 1/3 (accepted ±0.02).`},
 {q:`Measure in the app: λ/2 plate at α = 20°. At what analyser angle θ<sub>max</sub> (from the polariser direction) is the intensity maximal? Give the solution between 0° and 180°.`,a:40,u:"°",abs:1,e:`The polarisation is rotated by 2α = 40° (accepted ±1°).`},
 {make(){const al=qr(5,45),a=Math.tan(al*Math.PI/180)**2;return{q:`Calculate: linearly polarised light enters a λ/4 plate at α = ${al}° to its fast axis. What is the ratio I<sub>min</sub>/I<sub>max</sub> measured with an analyser?`,a,u:"",abs:0.005,e:`b/a = tan α, so I<sub>min</sub>/I<sub>max</sub> = tan²α = ${qf(a,3)}.`};}},
 {make(){const dn=[0.0042,0.0091,0.005][qr(0,2)],l=[532,632.8][qr(0,1)],a=l*1e-9/(4*dn)*1e6;return{q:`Calculate: a crystal with birefringence Δn = ${qf(dn)}; what thickness gives a quarter-wave plate for λ = ${qf(l)} nm (zero order)?`,a,u:"µm",tol:0.01,e:`δ = 2πΔn d/λ = π/2 gives d = λ/(4Δn) = ${qf(a,3)} µm.`};}}
];
