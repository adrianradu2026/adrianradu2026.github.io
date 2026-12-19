// Quiz questions for the gas thermometer lab (English).
const QUIZ=[
 {q:"At constant volume, the pressure of an ideal gas is proportional to…",o:["the absolute temperature T","the Celsius temperature t","the square of the absolute temperature"],a:0,
  e:"p = (nR/V)·T; in terms of t the dependence is linear but not proportional: p = p₀(1 + βt)."},
 {q:"Why is absolute zero obtained by extrapolation rather than measured directly?",o:["real gases liquefy before reaching it","thermometers have no scales below −200 °C","the gas pressure becomes negative below 0 °C"],a:0,
  e:"The ideal-gas law describes the gas well only far from liquefaction; the zero is the point where the extrapolated pressure would vanish."},
 {q:"Predict, then check: you fill the bulb to 1500 hPa instead of 500 hPa. The temperature t₀ obtained by extrapolation…",o:["stays practically the same","is three times smaller (more negative)","is three times larger"],a:0,
  e:"The slopes grow in proportion to the filling, but all lines pass through the same point p = 0."},
 {q:"Predict, then check: the ratio of the pressures in boiling water and in ice water is about…",o:["1.37","100","2.73"],a:0,
  e:"p₁₀₀/p₀ = 373.15/273.15 ≈ 1.366, whatever the filling."},
 {q:`Measure in the app: what pressure coefficient β do you get (in 10⁻³ K⁻¹)?`,a:3.66,u:"× 10⁻³ K⁻¹",tol:0.03,e:`β ≈ 1/273.15 K⁻¹ = 3.66·10⁻³ K⁻¹; the dead space lowers it by almost one per cent.`},
 {q:`Measure in the app: what temperature t₀ do you get by extrapolating to zero pressure?`,a:-273,u:"°C",abs:6,e:`Absolute zero is −273.15 °C; the extrapolation gives a few degrees lower because of the dead space.`},
 {make(){const p0=qr(800,1200),T=qr(320,370),a=p0*T/273.15;return{q:`Calculate: a constant-volume gas thermometer reads ${p0} hPa in ice water. What does it read at ${qf(T-273.15,5)} °C (ideal gas)?`,a,u:"hPa",tol:0.01,e:`p = p₀·T/T₀ = ${p0}·${T}/273.15 ≈ ${qf(a,4)} hPa.`};}},
 {make(){const p1=qr(900,1100),p2=Math.round(p1*qr(132,137)/100*10)/10,a=-100*p1/(p2-p1);return{q:`Calculate: the pressure of a gas at constant volume is ${p1} hPa at 0 °C and ${qf(p2)} hPa at 100 °C. At what temperature t₀ would the pressure vanish?`,a,u:"°C",tol:0.005,e:`t₀ = −100·p₀/(p₁₀₀ − p₀) = ${qf(a,4)} °C.`};}}
];
