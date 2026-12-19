// Preguntas del cuestionario del laboratorio del termómetro de gas (español).
const QUIZ=[
 {q:"A volumen constante, la presión de un gas ideal es proporcional a…",o:["la temperatura absoluta T","la temperatura Celsius t","el cuadrado de la temperatura absoluta"],a:0,
  e:"p = (nR/V)·T; en función de t la dependencia es lineal pero no proporcional: p = p₀(1 + βt)."},
 {q:"¿Por qué el cero absoluto se obtiene por extrapolación y no midiéndolo directamente?",o:["los gases reales se licúan antes de llegar a él","los termómetros no tienen escala por debajo de −200 °C","la presión del gas se vuelve negativa por debajo de 0 °C"],a:0,
  e:"La ley del gas ideal describe bien el gas solo lejos de la licuefacción; el cero es el punto en que la presión extrapolada se anularía."},
 {q:"Predice y luego comprueba: llenas el bulbo a 1500 hPa en lugar de 500 hPa. La temperatura t₀ obtenida por extrapolación…",o:["queda prácticamente igual","es tres veces menor (más negativa)","es tres veces mayor"],a:0,
  e:"Las pendientes crecen en proporción al llenado, pero todas las rectas pasan por el mismo punto p = 0."},
 {q:"Predice y luego comprueba: el cociente de las presiones en agua hirviendo y en agua con hielo es aproximadamente…",o:["1,37","100","2,73"],a:0,
  e:"p₁₀₀/p₀ = 373,15/273,15 ≈ 1,366, sea cual sea el llenado."},
 {q:`Mide en la aplicación: ¿qué coeficiente de presión β obtienes (en 10⁻³ K⁻¹)?`,a:3.66,u:"× 10⁻³ K⁻¹",tol:0.03,e:`β ≈ 1/273,15 K⁻¹ = 3,66·10⁻³ K⁻¹; el espacio muerto lo reduce casi un uno por ciento.`},
 {q:`Mide en la aplicación: ¿qué temperatura t₀ obtienes extrapolando a presión nula?`,a:-273,u:"°C",abs:6,e:`El cero absoluto es −273,15 °C; la extrapolación da unos grados menos por el espacio muerto.`},
 {make(){const p0=qr(800,1200),T=qr(320,370),a=p0*T/273.15;return{q:`Calcula: un termómetro de gas a volumen constante marca ${p0} hPa en agua con hielo. ¿Qué marca a ${qf(T-273.15,5)} °C (gas ideal)?`,a,u:"hPa",tol:0.01,e:`p = p₀·T/T₀ = ${p0}·${T}/273,15 ≈ ${qf(a,4)} hPa.`};}},
 {make(){const p1=qr(900,1100),p2=Math.round(p1*qr(132,137)/100*10)/10,a=-100*p1/(p2-p1);return{q:`Calcula: la presión de un gas a volumen constante es ${p1} hPa a 0 °C y ${qf(p2)} hPa a 100 °C. ¿A qué temperatura t₀ se anularía la presión?`,a,u:"°C",tol:0.005,e:`t₀ = −100·p₀/(p₁₀₀ − p₀) = ${qf(a,4)} °C.`};}}
];
