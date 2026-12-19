// Quiz questions for the Boyle's law lab (English).
const QUIZ=[
 {q:"Boyle's law, pV = const., holds for a fixed amount of gas…",o:["at constant temperature","at constant pressure","in any process, as long as the gas is ideal"],a:0,
  e:"From pV = nRT, the product pV is constant only if n and T are constant."},
 {q:"Why is V plotted against 1/p rather than p against V?",o:["because it gives a straight line from which nRT and the dead volume are easily read","because the reading errors then vanish","because the pressure cannot go on the horizontal axis"],a:0,
  e:"V = nRT·(1/p) − V₀: the slope is nRT, the intercept −V₀."},
 {q:"Predict, then check: you suddenly compress the gas from 60 mL to 30 mL. Right after the compression the pressure is…",o:["more than twice the initial pressure, then falls","exactly twice the initial pressure","less than twice, then rises"],a:0,
  e:"Sudden compression is nearly adiabatic: the gas warms up, and the pressure then falls as it cools to the bath temperature."},
 {q:"Predict, then check: same amount of air, the bath goes from 20 °C to 60 °C. At the same volume the pressure rises by about…",o:["14%","200%","nothing, Boyle's law says pV = const."],a:0,
  e:"p ∝ absolute T: 333/293 ≈ 1.14."},
 {q:`Measure in the app: at 20 °C you close the valve at 75 mL and compress slowly until the scale reads 37.5 mL. What does the gauge show? (Notice that it is not exactly twice the atmospheric pressure.)`,a:1965,u:"hPa",tol:0.025,e:`p = p<sub>atm</sub>(75 + V₀)/(37.5 + V₀) ≈ 1.95·p<sub>atm</sub>: the dead volume keeps the pressure from exactly doubling.`},
 {q:`Measure in the app: you close the valve at 75 mL and 20 °C. What amount of air n do you get (in mmol)?`,a:3.2,u:"mmol",tol:0.06,e:`n = p<sub>atm</sub>(V + V₀)/(RT) ≈ 101 kPa × 77·10⁻⁶ m³/(8.314 × 293 K) ≈ 3.2 mmol.`},
 {make(){const V1=qr(60,100,5),p1=qr(1000,1020),V2=qr(25,50,5),a=p1*V1/V2;return{q:`Calculate: a gas at ${p1} hPa occupies ${V1} mL. Compressed isothermally to ${V2} mL, what is its pressure?`,a,u:"hPa",tol:0.01,e:`p₂ = p₁V₁/V₂ = ${qf(a,4)} hPa.`};}},
 {make(){const V0=qr(10,30)/10,b=qr(70,90)*1000,p1=qr(1000,1400),p2=qr(2000,3200),V1=Math.round((b/p1-V0)*10)/10,V2=Math.round((b/p2-V0)*10)/10,s=(V1-V2)/(1/p1-1/p2),a=s/p1-V1;
   return{q:`Calculate: at p₁ = ${p1} hPa the scale reads V₁ = ${qf(V1)} mL, and at p₂ = ${p2} hPa it reads V₂ = ${qf(V2)} mL (constant temperature). What is the dead volume V₀?`,a,u:"mL",abs:0.15,e:`From p(V + V₀) = const.: V₀ = (p₂V₂ − p₁V₁)/(p₁ − p₂) = ${qf(a,3)} mL.`};}}
];
