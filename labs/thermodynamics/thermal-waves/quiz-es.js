// Preguntas del cuestionario para el laboratorio de las ondas térmicas (español).
const QUIZ=[
 {q:"Un calentamiento periódico aplicado en un extremo de una barra metálica se propaga a lo largo de ella como…",o:["una onda de temperatura muy amortiguada, cada vez más retrasada con la distancia", "una onda no amortiguada que viaja a la velocidad del sonido en el metal", "un cambio instantáneo de temperatura en toda la barra"],a:0,
  e:"La solución de la ecuación del calor es T ∝ e<sup>−x/δ</sup>·sen(2πt/P − x/δ), con δ = √(DP/π)."},
 {q:"La difusividad térmica se obtiene de…",o:["la pendiente del retardo frente a la distancia", "la amplitud medida en el primer sensor", "la temperatura media de toda la barra"],a:0,
  e:"El retardo en una distancia L es Δt = L√(P/(4πD))."},
 {q:"Predice y luego comprueba: hierro en lugar de cobre, misma distancia y mismo periodo. El retardo entre las dos crestas…",o:["es mayor", "es menor", "es el mismo"],a:0,
  e:"Δt ∝ 1/√D: unos 23 mm²/s para el hierro frente a unos 111 mm²/s para el cobre."},
 {q:"Predice y luego comprueba: un periodo más largo (180 s en lugar de 60 s). La onda es…",o:["más lenta, pero menos amortiguada en la misma distancia", "más rápida, pero más amortiguada en la misma distancia", "la misma: solo difiere la amplitud en la fuente"],a:0,
  e:"La velocidad de fase es √(4πD/P), y la longitud de amortiguamiento √(DP/π) crece con el periodo."},
 {q:`Mide en la aplicación: cobre, L = 25 mm, P = 120 s. ¿Cuál es el retardo entre las crestas de los dos sensores?`,a:25*Math.sqrt(120/(4*Math.PI*111)),u:"s",tol:0.07,e:`Δt = L√(P/(4πD)) con D ≈ 111 mm²/s: unos 7,3 s (se acepta un 7%).`},
 {q:`Mide en la aplicación: hierro. ¿Qué difusividad obtienes de la pendiente del retardo frente a L?`,a:23,u:"mm²/s",tol:0.07,e:`D ≈ 23 mm²/s para el hierro (se acepta un 7%).`},
 {make(){const D=[111,92,23,165,12.5,44][qr(0,5)],P=[60,90,120,180][qr(0,3)],a=Math.sqrt(4*Math.PI*D/P);return{q:`Calcula: D = ${qf(D)} mm²/s y P = ${P} s. ¿Cuál es la velocidad de fase de la onda térmica?`,a,u:"mm/s",tol:0.01,e:`v = √(4πD/P) = ${qf(a,3)} mm/s.`};}},
 {make(){const P=[60,90,120,180][qr(0,3)],D0=[111,92,23,165,34,68][qr(0,5)],k=Math.round(Math.sqrt(P/(4*Math.PI*D0))*1000)/1000,a=P/(4*Math.PI*k*k);return{q:`Calcula: con P = ${P} s el retardo crece con la distancia con pendiente ${qf(k,4)} s/mm. ¿Cuál es la difusividad?`,a,u:"mm²/s",tol:0.01,e:`D = P/(4π·pendiente²) = ${qf(a,3)} mm²/s.`};}}
];
