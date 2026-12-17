// Quiz questions for the electron diffraction lab (English).
const LAM=u=>1226.43/Math.sqrt(u*1000)/Math.sqrt(1+u*1000/1.022e6),DIA=(d,u)=>2*13.5*Math.tan(2*Math.asin(LAM(u)/(2*d)));   // λ (pm) for U in kV; ring diameter (cm)
const QUIZ=[
 {q:"The rings on the screen show that the electrons…",o:["behave like a wave, with the de Broglie wavelength λ = h/p", "are deflected by the electric field of the anode", "lose energy in the foil"],a:0,
  e:"Classical particles would give a single spot; the rings are diffraction maxima, like those of X-rays."},
 {q:"Why do rings appear, and not isolated spots?",o:["the foil is polycrystalline: its small crystals are oriented at random", "the electron beam rotates rapidly around the axis of the tube", "the fluorescent screen is curved and spreads each spot into a circle"],a:0,
  e:"For each family of planes, the crystallites that satisfy Bragg’s law send electrons on a cone of half-angle 2θ, which cuts the screen in a circle."},
 {q:"Predict, then check: you raise the accelerating voltage. The rings…",o:["shrink: the wavelength decreases as 1/√U", "grow", "keep their diameter and only become brighter"],a:0,
  e:"λ = h/√(2meU), and the diameter is nearly proportional to λ."},
 {q:"Predict, then check: graphite. The inner ring corresponds to…",o:["the larger plane spacing (213 pm)", "the smaller plane spacing (123 pm)", "the thickness of the foil"],a:0,
  e:"sin θ = λ/(2d): a larger spacing gives a smaller angle."},
 {make(){const a=DIA(213,4);return{q:`Measure in the app: graphite, U = 4.0 kV. What is the diameter of the inner ring?`,a,u:"cm",tol:0.04,e:`λ ≈ 19.4 pm, sin θ = λ/(2d) with d = 213 pm, D = 2L tan 2θ ≈ ${qf(a,3)} cm (accepted within 4%).`};}},
 {q:`Measure in the app: graphite, from the line of the inner ring. What plane spacing d₁ do you obtain?`,a:213,u:"pm",tol:0.04,e:`d₁ ≈ 213 pm (accepted within 4%).`},
 {make(){const U=qr(20,100)*100,a=1226.43/Math.sqrt(U);return{q:`Calculate: what is the de Broglie wavelength of electrons accelerated through ${U} V? (non-relativistic: λ = 1226.43 pm/√U)`,a,u:"pm",tol:0.01,e:`λ = ${qf(a,4)} pm.`};}},
 {make(){const U=qr(25,50)*100,d=[213,123,233.8,202.5,143.2][qr(0,4)],l=1226.43/Math.sqrt(U),a=2*13.5*l/d;return{q:`Calculate: electrons accelerated through ${U} V, plane spacing d = ${qf(d,4)} pm, foil-to-screen distance L = 13.5 cm. What is the ring diameter in the small-angle approximation?`,a,u:"cm",tol:0.01,e:`λ = ${qf(l,4)} pm and D ≈ 2Lλ/d = ${qf(a,3)} cm.`};}}
];
