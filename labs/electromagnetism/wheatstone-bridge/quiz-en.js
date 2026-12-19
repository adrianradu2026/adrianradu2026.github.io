// Quiz questions for the Wheatstone bridge lab (English).
const QUIZ=[
 {q:"Why does the result of a balanced bridge not depend on the source voltage?",o:["at balance only the ratio of resistances matters, and no current flows through the galvanometer","because the source is regulated","because the galvanometer compensates voltage changes"],a:0,
  e:"The balance condition R<sub>x</sub>/R<sub>s</sub> = l/(L − l) does not contain the voltage."},
 {q:"Why is Rₛ chosen so that balance is near the middle of the wire?",o:["the relative error from reading the position is smallest there","the wire is more uniform there","so that the galvanometer does not burn out"],a:0,
  e:"ΔR/R = L·Δl/[l(L − l)], smallest for l = L/2."},
 {q:"Predict, then check: you double the length of the constantan wire (same diameter). Its resistance…",o:["doubles","halves","quadruples"],a:0,
  e:"R = ρL/A ∝ L."},
 {q:"Predict, then check: you go from the 0.3 mm wire to the 0.5 mm one, same length. The resistance drops by a factor of about…",o:["2.8","1.7","5"],a:0,
  e:"R ∝ 1/d²: (0.5/0.3)² ≈ 2.8."},
 {q:`Measure in the app: what resistivity of constantan do you get?`,a:0.49,u:"Ω·mm²/m",tol:0.06,e:`Constantan has ρ ≈ 0.49 Ω·mm²/m = 4.9·10⁻⁷ Ω·m.`},
 {q:`Measure in the app: what temperature coefficient α do you get for copper (referred to 0 °C)?`,a:4.27,u:"× 10⁻³ K⁻¹",tol:0.05,e:`For copper α ≈ 4.3·10⁻³ K⁻¹ referred to 0 °C.`},
 {make(){const Rs=[10,100,1000][qr(0,2)],l=qr(2500,7500)/10,a=Rs*l/(1000-l);return{q:`Calculate: with R<sub>s</sub> = ${Rs} Ω, the bridge balances at l = ${qf(l)} mm on a 1000 mm wire. What is R<sub>x</sub>?`,a,u:"Ω",tol:0.005,e:`R<sub>x</sub> = R<sub>s</sub>·l/(1000 − l) = ${qf(a,4)} Ω.`};}},
 {make(){const R0=qr(80,120)/10,t=qr(40,90),a=R0*(1+0.00427*t);return{q:`Calculate: a copper coil has ${qf(R0)} Ω at 0 °C. What is its resistance at ${t} °C (α = 4.27·10⁻³ K⁻¹)?`,a,u:"Ω",tol:0.005,e:`R = R₀(1 + αt) = ${qf(a,4)} Ω.`};}}
];
