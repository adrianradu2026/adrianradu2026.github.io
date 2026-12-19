// Quiz questions for the solar cell lab (English).
const QUIZ=[
 {q:"A solar cell delivers its maximum power…",o:["at the knee of the characteristic, for one particular load resistance", "in short circuit, where the current is the largest", "in open circuit, where the voltage is the largest"],a:0,
  e:"P = UI is zero both in short circuit (U = 0) and in open circuit (I = 0); the maximum lies between them."},
 {q:"When the irradiance increases, the short-circuit current and the open-circuit voltage…",o:["the current grows in proportion, the voltage only slightly", "both the current and the voltage grow in proportion", "the voltage grows in proportion, the current stays the same"],a:0,
  e:"I<sub>sc</sub> ∝ G, while U<sub>oc</sub> ≈ n(kT/e)·ln(I<sub>ph</sub>/I₀)."},
 {q:"Predict, then check: you rotate the cell by 60°. The short-circuit current…",o:["is halved", "does not change", "drops to a quarter"],a:0,
  e:"The flux through the cell is proportional to cos θ, and cos 60° = 0.5."},
 {q:"Predict, then check: amorphous silicon cell instead of monocrystalline, same irradiance. It gives…",o:["a higher open-circuit voltage but a much smaller current", "a higher open-circuit voltage and a higher current", "the same characteristic: both cells are made of silicon"],a:0,
  e:"Its larger band gap raises the voltage, but far fewer of the carriers created are collected."},
 {q:`Measure in the app: monocrystalline cell, lamp at 30 cm, 0°. What short-circuit current do you read?`,a:35*20*62.5/0.09/1000,u:"mA",tol:0.08,e:`G = 1000 W/m² × (25/30)² ≈ 694 W/m², and I<sub>sc</sub> ≈ 35 mA/cm² × 20 cm² × 0.694 ≈ 486 mA (accepted within 8%).`},
 {q:`Measure in the app: monocrystalline cell, lamp at 25 cm. What open-circuit voltage do you read?`,a:0.60,u:"V",tol:0.04,e:`U<sub>oc</sub> ≈ 0.60 V (accepted within 4%).`},
 {make(){const U=qr(55,62)/100,I=qr(30,70)*10,P=Math.round(qr(60,78)/100*U*I),a=P/(U*I);return{q:`Calculate: U<sub>oc</sub> = ${qf(U)} V, I<sub>sc</sub> = ${I} mA and P<sub>max</sub> = ${P} mW. What is the fill factor?`,a,u:"",tol:0.01,e:`FF = P<sub>max</sub>/(U<sub>oc</sub>I<sub>sc</sub>) = ${qf(a,3)}.`};}},
 {make(){const G=qr(3,10)*100,P=qr(40,300),a=P*1e-3/(G*20e-4)*100;return{q:`Calculate: a cell of area 20 cm² delivers P<sub>max</sub> = ${P} mW at an irradiance of ${G} W/m². What is its efficiency?`,a,u:"%",tol:0.01,e:`η = P<sub>max</sub>/(G·A) = ${qf(a,3)}%.`};}}
];
