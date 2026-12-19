// Quiz questions for the Gouy balance (English).
const QUIZ=[
 {q:"What happens to a diamagnetic sample in a non-uniform field?",o:["it is pushed towards weaker field","it is pulled towards stronger field","it feels no force"],a:0,e:"χ < 0: the energy decreases as the sample leaves the field."},
 {q:"How does the susceptibility of a paramagnetic salt depend on temperature?",o:["inversely proportional to T (Curie’s law)","it does not depend on it","it grows linearly with T"],a:0,e:"Thermal agitation opposes the alignment of the moments by the field."},
 {q:"Predict, then check: if you double the field, the apparent change of mass of bismuth…",o:["grows four times","doubles","stays the same"],a:0,e:"F ∝ B²."},
 {q:"Predict, then check: the apparent mass of the aluminium rod, when you switch on the electromagnet…",o:["increases slightly","decreases slightly","does not change"],a:0,e:"Aluminium is paramagnetic: it is pulled into the field, downwards."},
 {q:"Measure in the app: by how much does the apparent mass of the bismuth rod decrease at B ≈ 1 T? (mg, approximately)",a:132,u:"mg",tol:0.12,e:"Δm = |χ|AB²/(2μ₀g) ≈ 1.66·10⁻⁴·1.96·10⁻⁵/(2·1.257·10⁻⁶·9.81) kg ≈ 0.13 g."},
 {q:"Measure in the app: what is the sign of Δm for water?",o:["negative","positive","zero"],a:0,e:"Water is diamagnetic (χ ≈ −9·10⁻⁶)."},
 {make(){const s=qr(5,150)*(Math.random()<0.5?-1:1),A=1.963e-5,x=2*4e-7*Math.PI*9.81*s*1e-6/A*1e6+0.37;return{q:`Calculate: the slope of Δm(B²) for a rod with A = 1.963·10⁻⁵ m² is ${s} mg/T². What is χ (in 10⁻⁶), given χ_air = 0.37·10⁻⁶?`,a:x,u:"·10⁻⁶",tol:0.02,e:`χ = χ_air + 2μ₀g·s/A = ${qf(x,3)}·10⁻⁶.`};}},
 {make(){const x=qr(20,200)/1e10,T=qr(280,350),mu=797.7*Math.sqrt(x*T);return{q:`Calculate: a salt has χ_mol = ${qf(x*1e8,3)}·10⁻⁸ m³/mol at T = ${T} K. What is μ_eff (in μ_B)?`,a:mu,u:"μ_B",tol:0.02,e:`μ_eff = 797.7·√(χ_mol·T) = ${qf(mu,3)} μ_B.`};}}
];
