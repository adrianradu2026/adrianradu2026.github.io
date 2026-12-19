// Preguntas del cuestionario para el laboratorio de la constante de Boltzmann (español).
const QUIZ=[
 {q:"En polarización directa, la corriente de la unión crece con la tensión…",o:["exponencialmente: I ∝ e<sup>eU/(nkT)</sup>", "linealmente", "como el cuadrado de la tensión"],a:0,
  e:"La tensión rebaja la barrera, y el número de portadores capaces de cruzarla crece en un factor de Boltzmann."},
 {q:"¿Cómo se obtiene la constante de Boltzmann a partir de las medidas?",o:["de la pendiente de la recta ln I frente a U, que es e/(nkT)", "de la ordenada en el origen de la recta ln I frente a U, que es ln I<sub>s</sub>", "de la corriente más grande medida a la temperatura más alta"],a:0,
  e:"k = e/(nT·pendiente); la escala desconocida de la corriente solo desplaza la recta."},
 {q:"Predice y luego comprueba: la misma muestra a mayor temperatura. La recta ln I(U)…",o:["queda más arriba y es menos inclinada", "queda más abajo y es más inclinada", "no cambia"],a:0,
  e:"La corriente de saturación crece mucho con la temperatura, mientras que la pendiente e/(nkT) disminuye."},
 {q:"Predice y luego comprueba: muestra con n = 1,1 en lugar de n = 1, misma temperatura. La pendiente de ln I(U)…",o:["es alrededor de un 9% menor", "es alrededor de un 10% mayor", "es la misma"],a:0,
  e:"La pendiente es e/(nkT): con n = 1,1 se hace 1,1 veces menor, es decir, alrededor de un 9,1% menor."},
 {q:`Mide en la aplicación: ¿qué valor de la constante de Boltzmann obtienes de la pendiente de ln I(U)?`,a:1.381,u:"× 10⁻²³ J/K",tol:0.03,e:`k = 1,381 × 10⁻²³ J/K (se acepta un 3%).`},
 {q:`Mide en la aplicación: muestra con n = 1 a 300 K. ¿Cuántos milivoltios debe subir la tensión para que la corriente se multiplique por diez?`,a:Math.LN10*0.08617333*300,u:"mV",tol:0.04,e:`ΔU = ln 10·kT/e = 2,303 × 25,85 mV ≈ 59,5 mV (se acepta un 4%).`},
 {make(){const T=qr(250,400),a=0.08617333*T;return{q:`Calcula: ¿cuál es la tensión térmica kT/e a T = ${T} K? (k/e = 8,617 × 10⁻⁵ V/K)`,a,u:"mV",tol:0.01,e:`kT/e = ${qf(a,4)} mV.`};}},
 {make(){const n=[1,1.05,1.1][qr(0,2)],T=[285,300,315,330][qr(0,3)],dU=qr(20,120),a=Math.exp(dU/(n*0.08617333*T));return{q:`Calcula: unión con n = ${qf(n)} a T = ${T} K. ¿En qué factor crece la corriente cuando la tensión sube ${dU} mV?`,a,u:"",tol:0.02,e:`I₂/I₁ = e<sup>ΔU/(nkT/e)</sup> = ${qf(a,3)}.`};}}
];
