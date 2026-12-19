// Quiz questions for the Stefan–Boltzmann law lab (English).
const QUIZ=[
 {q:"According to the Stefan–Boltzmann law, the power radiated by a hot body is proportional to…",o:["the fourth power of its absolute temperature", "its absolute temperature", "the square of its absolute temperature"],a:0,
  e:"P = εσST⁴."},
 {q:"How is the temperature of the filament found in this experiment?",o:["from its resistance, which grows with temperature in a known way", "with a thermometer touching the glass of the bulb", "from the colour of the light, compared with a colour chart"],a:0,
  e:"R(t) = R₀(1 + αt + βt²) for tungsten; this is why the resistance of the cold filament must be measured carefully first."},
 {q:"Predict, then check: you move the thermopile from 10 cm to 20 cm. Its signal…",o:["drops to a quarter", "drops to a half", "stays the same"],a:0,
  e:"The flux received from a small source decreases as 1/d²."},
 {q:"Predict, then check: on a log–log plot of the thermopile signal against T, the points lie on a straight line of slope…",o:["about 4", "about 1", "about 2"],a:0,
  e:"ln U = const + 4 ln T; small deviations come from the emissivity of tungsten, which changes slightly with temperature."},
 {q:`Measure in the app: what exponent n do you obtain from the line ln U<sub>th</sub> against ln T?`,a:4,u:"",tol:0.12,e:`n ≈ 4 (accepted between about 3.5 and 4.5).`},
 {q:`Measure in the app: 6 V bulb at its rated voltage (6 V). What filament temperature do you obtain from its resistance?`,a:2700,u:"K",tol:0.07,e:`About 2700 K (accepted within 7%).`},
 {make(){const k=qr(40,150)/10,t=(-4.82e-3+Math.sqrt(4.82e-3**2+4*6.76e-7*(k-1)))/(2*6.76e-7),a=t+273.15;return{q:`Calculate: the resistance of a tungsten filament is ${qf(k)} times its resistance at 0 °C. What is its temperature? (R = R₀(1 + αt + βt²), α = 4.82 × 10⁻³ °C⁻¹, β = 6.76 × 10⁻⁷ °C⁻²)`,a,u:"K",tol:0.01,e:`t = [−α + √(α² + 4β(R/R₀ − 1))]/(2β) and T = t + 273.15 = ${qf(a,4)} K.`};}},
 {make(){const S=qr(10,40),T=qr(15,27)*100,a=0.3*5.6704e-8*S*1e-6*T**4;return{q:`Calculate: a filament with a surface of ${S} mm² and emissivity 0.30 is at ${T} K. What power does it radiate? (σ = 5.670 × 10⁻⁸ W·m⁻²·K⁻⁴)`,a,u:"W",tol:0.01,e:`P = εσST⁴ = ${qf(a,3)} W.`};}}
];
