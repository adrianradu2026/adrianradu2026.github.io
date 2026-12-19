// Quiz questions for the ring tensiometer lab (English).
const QUIZ=[
 {q:"The maximum force on a thin ring of radius R pulled out of a liquid is F = 4πRσ, not 2πRσ, because…",o:["the liquid film pulls along both the inner and the outer edge of the ring", "the ring is weighed twice, once in the liquid and once in air", "the surface tension of the liquid doubles just before the rupture"],a:0,
  e:"The film has two surfaces, each of length 2πR."},
 {q:"Surface tension is…",o:["the force per unit length acting along the surface of a liquid", "the pressure inside the liquid, just below its free surface", "the weight of the liquid lifted by the ring, per unit area"],a:0,
  e:"σ is measured in N/m = J/m²."},
 {q:"Predict, then check: the same liquid at 40 °C instead of 15 °C. The maximum force…",o:["decreases slightly", "increases slightly", "does not change"],a:0,
  e:"For water σ falls by about 0.15 mN/m per kelvin."},
 {q:"Predict, then check: ring of radius 12 mm instead of 6 mm, same liquid. The maximum force…",o:["doubles", "becomes four times larger", "stays the same"],a:0,
  e:"F<sub>max</sub> = 4πRσ is proportional to the radius; the slope of F<sub>max</sub>(R) gives σ."},
 {q:`Measure in the app: water at 20 °C, ring of radius 9 mm. What is the maximum force just before the film breaks?`,a:4*Math.PI*9*72.8/1000,u:"mN",tol:0.04,e:`F<sub>max</sub> = 4πRσ = 4π × 9 mm × 72.8 mN/m ≈ 8.23 mN (accepted within 4%).`},
 {q:`Measure in the app: ethanol at 20 °C. What surface tension do you obtain from the slope of F<sub>max</sub>(R)?`,a:22.3,u:"mN/m",tol:0.05,e:`σ (mN/m) = 1000·slope (mN/mm)/(4π) ≈ 22.3 mN/m for ethanol (accepted within 5%).`},
 {make(){const s=qr(200,750)/10,R=[6,9,12,15][qr(0,3)],a=4*Math.PI*R*s/1000;return{q:`Calculate: σ = ${qf(s)} mN/m, ring of radius ${R} mm. What is the maximum force?`,a,u:"mN",tol:0.01,e:`F<sub>max</sub> = 4πRσ = ${qf(a,3)} mN.`};}},
 {make(){const s0=qr(200,750)/10,k=Math.round(4*Math.PI*s0)/1000,a=k*1000/(4*Math.PI);return{q:`Calculate: the line F<sub>max</sub>(R) has slope ${qf(k,4)} mN/mm. What is the surface tension?`,a,u:"mN/m",tol:0.01,e:`σ (mN/m) = 1000·slope (mN/mm)/(4π) = ${qf(a,3)} mN/m.`};}}
];
