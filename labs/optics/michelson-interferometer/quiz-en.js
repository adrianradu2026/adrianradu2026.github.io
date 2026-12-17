// Quiz questions for the Michelson interferometer lab (English).
const QUIZ=[
 {q:"When the movable mirror moves by λ/2, at the center of the pattern…",o:["one ring appears or vanishes", "the pattern does not change", "half a ring appears"],a:0,
  e:"The path difference 2d changes by λ, so the interference order at the center changes by one."},
 {q:"The fringes seen on the screen are rings because…",o:["points at the same inclination θ to the axis have the same path difference", "the two mirrors are slightly curved, like the surfaces of a lens", "the laser beam has a circular cross-section, reproduced on the screen"],a:0,
  e:"These are fringes of equal inclination: Δ = 2d cos θ depends only on θ, which is constant on circles around the axis."},
 {q:"Predict, then check: same screw displacement, but the green laser (532 nm) instead of He-Ne (632.8 nm). The number of rings counted…",o:["increases", "decreases", "stays the same"],a:0,
  e:"N = 2Δd/λ: the shorter wavelength gives about 19% more rings for the same displacement."},
 {q:"Predict, then check: you pump the air out of the cell. The number of fringes that pass…",o:["is proportional to the pressure change", "does not depend on the pressure change", "is always exactly one"],a:0,
  e:"For a gas n − 1 ∝ p, so the optical path 2L(n − 1) and the fringe count N change linearly with Δp."},
 {q:`Measure in the app: He-Ne laser, moving mirror; you turn the screw by Δs = 0.50 mm (lever ratio 10). How many rings does the counter show?`,a:2*0.5e-3/(10*632.8e-9),u:"",abs:2,e:`N = 2Δs/(Kλ) = 2 × 0.50 mm / (10 × 632.8 nm) ≈ 158 (accepted ±2).`},
 {q:`Measure in the app: He-Ne laser, air cell 5 cm long, pumped from atmospheric pressure to vacuum. How many fringes pass the center?`,a:2*0.05*2.72e-4/632.8e-9,u:"",abs:1.5,e:`N = 2L(n − 1)/λ with n − 1 ≈ 2.72 × 10⁻⁴: N ≈ 43 (accepted ±1.5; the air index varies slightly).`},
 {make(){const s=qr(20,100)/100,N=qr(150,400),a=2*s*1e-3/(10*N)*1e9;return{q:`Calculate: the screw moves by Δs = ${qf(s)} mm (lever ratio K = 10) and N = ${N} rings are counted. What is the wavelength?`,a,u:"nm",tol:0.01,e:`λ = 2Δs/(KN) = ${qf(a,4)} nm.`};}},
 {make(){const L=qr(3,10),N=qr(20,80),a=N*632.8e-9/(2*L/100)*1e4;return{q:`Calculate: emptying a cell of length L = ${L} cm (He-Ne, 632.8 nm) makes N = ${N} fringes pass. What is n − 1 of the gas, in units of 10⁻⁴?`,a,u:"× 10⁻⁴",tol:0.01,e:`n − 1 = Nλ/(2L) = ${qf(a,3)} × 10⁻⁴.`};}}
];
