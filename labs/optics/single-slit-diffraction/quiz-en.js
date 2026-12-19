// Quiz questions for the single-slit diffraction lab (English).
const XK=(l,a,D,k)=>D*Math.tan(Math.asin(k*l/a));
const QUIZ=[
 {q:"The minima of the single-slit pattern occur at…",o:["a sin θ = kλ, k = ±1, ±2, …", "a sin θ = (k + 1/2)λ", "the same angles for any slit width"],a:0,
  e:"When the edge-to-edge path difference is kλ, the slit splits into pairs of strips whose waves cancel."},
 {q:"A thin wire of diameter d gives (Babinet’s principle)…",o:["the same minima as a slit of width d, plus the direct beam", "no diffraction at all, only a shadow of width d", "minima at twice the angles of a slit of width d"],a:0,
  e:"Slit and wire are complementary screens: away from the direct beam their diffracted fields are equal and opposite, so the intensity patterns coincide."},
 {q:"Predict, then check: you narrow the slit from 100 µm to 40 µm. The central maximum…",o:["becomes wider", "becomes narrower", "does not change"],a:0,
  e:"sin θ₁ = λ/a: a narrower slit spreads the light more, as the uncertainty relation Δx·Δp<sub>x</sub> ≈ h also suggests."},
 {q:"Predict, then check: same slit and distance, the green laser instead of the red one. The minima move…",o:["closer to the centre", "farther from the centre", "they do not move"],a:0,
  e:"x<sub>k</sub> ≈ kλD/a decreases with λ."},
 {make(){const a=XK(632.8e-9,100e-6,1,1)*1000;return{q:`Measure in the app: He-Ne laser, slit 100 µm, D = 1.0 m. At what distance x₁ from the centre is the first minimum?`,a,u:"mm",tol:0.02,e:`sin θ₁ = λ/a = 0.006328, x₁ = D tan θ₁ ≈ ${qf(a,3)} mm (accepted within 2%). Measure the distance between the two first minima and halve it.`};}},
 {make(){const a=2*XK(532e-9,60e-6,2,1)*1000;return{q:`Measure in the app: green laser, slit 60 µm, D = 2.0 m. What is the width of the central maximum (distance between the two first minima)?`,a,u:"mm",tol:0.02,e:`2x₁ ≈ 2λD/a ≈ ${qf(a,3)} mm (accepted within 2%).`};}},
 {make(){const l=[532,632.8,650][qr(0,2)],D=qr(5,30)/10,k=qr(1,3),x=qr(30,400)/10,a=k*l*1e-9*D/(x/1000)*1e6;return{q:`Calculate: with λ = ${qf(l)} nm, the minimum of order k = ${k} is at x = ${qf(x)} mm from the centre, on a screen at D = ${qf(D)} m. What is the slit width?`,a,u:"µm",tol:0.01,e:`a ≈ kλD/x = ${qf(a,3)} µm.`};}},
 {make(){const l=[532,632.8,650][qr(0,2)],w=qr(4,15)*10,a=l*1e-9/(w*1e-6)*1000;return{q:`Calculate: what is the angular half-width of the central maximum (angle of the first minimum) for a ${w} µm slit and λ = ${qf(l)} nm, in mrad?`,a,u:"mrad",tol:0.01,e:`θ₁ ≈ λ/a = ${qf(a,3)} mrad.`};}}
];
