// Quiz questions for the Boltzmann constant lab (English).
const QUIZ=[
 {q:"In forward bias, the current of the junction grows with the voltage…",o:["exponentially: I ∝ e<sup>eU/(nkT)</sup>", "linearly", "as the square of the voltage"],a:0,
  e:"The voltage lowers the barrier, and the number of carriers able to cross it grows by a Boltzmann factor."},
 {q:"How is Boltzmann’s constant obtained from the measurements?",o:["from the slope of the line ln I against U, which is e/(nkT)", "from the intercept of the line ln I against U, which is ln I<sub>s</sub>", "from the largest current measured at the highest temperature"],a:0,
  e:"k = e/(nT·slope); the unknown current scale only shifts the line."},
 {q:"Predict, then check: the same sample at a higher temperature. The line ln I(U)…",o:["lies higher and is less steep", "lies lower and is steeper", "does not change"],a:0,
  e:"The saturation current grows strongly with temperature, while the slope e/(nkT) decreases."},
 {q:"Predict, then check: sample with n = 1.1 instead of n = 1, same temperature. The slope of ln I(U)…",o:["is about 9% smaller", "is about 10% larger", "is the same"],a:0,
  e:"The slope is e/(nkT): with n = 1.1 it becomes 1.1 times smaller, i.e. about 9.1% smaller."},
 {q:`Measure in the app: what value of Boltzmann’s constant do you obtain from the slope of ln I(U)?`,a:1.381,u:"× 10⁻²³ J/K",tol:0.03,e:`k = 1.381 × 10⁻²³ J/K (accepted within 3%).`},
 {q:`Measure in the app: sample with n = 1 at 300 K. By how many millivolts must the voltage rise for the current to grow ten times?`,a:Math.LN10*0.08617333*300,u:"mV",tol:0.04,e:`ΔU = ln 10·kT/e = 2.303 × 25.85 mV ≈ 59.5 mV (accepted within 4%).`},
 {make(){const T=qr(250,400),a=0.08617333*T;return{q:`Calculate: what is the thermal voltage kT/e at T = ${T} K? (k/e = 8.617 × 10⁻⁵ V/K)`,a,u:"mV",tol:0.01,e:`kT/e = ${qf(a,4)} mV.`};}},
 {make(){const n=[1,1.05,1.1][qr(0,2)],T=[285,300,315,330][qr(0,3)],dU=qr(20,120),a=Math.exp(dU/(n*0.08617333*T));return{q:`Calculate: junction with n = ${qf(n)} at T = ${T} K. By what factor does the current grow when the voltage rises by ${dU} mV?`,a,u:"",tol:0.02,e:`I₂/I₁ = e<sup>ΔU/(nkT/e)</sup> = ${qf(a,3)}.`};}}
];
