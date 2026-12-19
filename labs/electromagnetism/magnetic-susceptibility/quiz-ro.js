// Întrebările quizului pentru balanța Gouy (română).
const QUIZ=[
 {q:"Ce se întâmplă cu o probă diamagnetică într-un câmp neuniform?",o:["este împinsă spre câmp mai slab","este trasă spre câmp mai intens","nu simte nicio forță"],a:0,e:"χ < 0: energia scade când proba iese din câmp."},
 {q:"Cum depinde de temperatură susceptibilitatea unei sări paramagnetice?",o:["invers proporțional cu T (legea lui Curie)","nu depinde","crește liniar cu T"],a:0,e:"Agitația termică se opune orientării momentelor de către câmp."},
 {q:"Anticipează, apoi verifică: dacă dublezi inducția, variația aparentă a masei bismutului…",o:["crește de patru ori","se dublează","rămâne aceeași"],a:0,e:"F ∝ B²."},
 {q:"Anticipează, apoi verifică: masa aparentă a barei de aluminiu, când pornești electromagnetul…",o:["crește puțin","scade puțin","nu se schimbă"],a:0,e:"Aluminiul este paramagnetic: este tras spre câmp, în jos."},
 {q:"Măsoară în aplicație: cu cât scade masa aparentă a barei de bismut la B ≈ 1 T? (mg, aproximativ)",a:132,u:"mg",tol:0.12,e:"Δm = |χ|AB²/(2μ₀g) ≈ 1,66·10⁻⁴·1,96·10⁻⁵/(2·1,257·10⁻⁶·9,81) kg ≈ 0,13 g."},
 {q:"Măsoară în aplicație: ce semn are Δm pentru apă?",o:["negativ","pozitiv","zero"],a:0,e:"Apa este diamagnetică (χ ≈ −9·10⁻⁶)."},
 {make(){const s=qr(5,150)*(Math.random()<0.5?-1:1),A=1.963e-5,x=2*4e-7*Math.PI*9.81*s*1e-6/A*1e6+0.37;return{q:`Calculează: panta Δm(B²) pentru o bară cu A = 1,963·10⁻⁵ m² este ${s} mg/T². Cât este χ (în 10⁻⁶), știind χ_aer = 0,37·10⁻⁶?`,a:x,u:"·10⁻⁶",tol:0.02,e:`χ = χ_aer + 2μ₀g·s/A = ${qf(x,3)}·10⁻⁶.`};}},
 {make(){const x=qr(20,200)/1e10,T=qr(280,350),mu=797.7*Math.sqrt(x*T);return{q:`Calculează: o sare are χ_mol = ${qf(x*1e8,3)}·10⁻⁸ m³/mol la T = ${T} K. Cât este μ_eff (în μ_B)?`,a:mu,u:"μ_B",tol:0.02,e:`μ_eff = 797,7·√(χ_mol·T) = ${qf(mu,3)} μ_B.`};}}
];
