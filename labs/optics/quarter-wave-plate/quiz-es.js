// Preguntas del cuestionario para el laboratorio de la lámina de cuarto de onda (español).
const QUIZ=[
 {q:"Una lámina de cuarto de onda transforma la polarización lineal a 45° de sus ejes en…",o:["polarización circular", "polarización lineal a 90°", "luz no polarizada"],a:0,
  e:"Las dos componentes según los ejes son iguales y están desfasadas 90°: el extremo del campo describe una circunferencia."},
 {q:"Tras una lámina de cuarto de onda, los ejes de la elipse de polarización están…",o:["según los ejes de la lámina", "según el eje del polarizador", "a 45° de los ejes de la lámina"],a:0,
  e:"Las dos componentes, E₀cos α y E₀sen α, están en cuadratura según los ejes de la lámina, así que estos son los ejes de la elipse, con b/a = tg α."},
 {q:"Predice y luego comprueba: lámina λ/4 a α = 45°. Al girar el analizador, la fotocorriente…",o:["permanece prácticamente constante", "varía entre un máximo y cero", "tiene cuatro máximos"],a:0,
  e:"La luz con polarización circular tiene la misma componente en cualquier dirección: I<sub>min</sub>/I<sub>max</sub> = 1."},
 {q:"Predice y luego comprueba: lámina de media onda a un ángulo α del polarizador. La luz que sale está…",o:["polarizada linealmente, girada 2α", "circularmente polarizada, sea cual sea α", "elípticamente polarizada, con cociente de ejes tg α"],a:0,
  e:"Un desfase de π invierte una componente: la polarización sigue siendo lineal, simétrica respecto al eje de la lámina, es decir, girada 2α."},
 {q:`Mide en la aplicación: lámina λ/4 a α = 30°. ¿Cuánto vale I<sub>min</sub>/I<sub>max</sub> al girar el analizador (fondo restado)?`,a:1/3,u:"",abs:0.02,e:`b/a = tg 30°, así que I<sub>min</sub>/I<sub>max</sub> = tg²30° = 1/3 (se acepta ±0,02).`},
 {q:`Mide en la aplicación: lámina λ/2 a α = 20°. ¿En qué ángulo del analizador θ<sub>max</sub> (desde la dirección del polarizador) es máxima la intensidad? Indique la solución entre 0° y 180°.`,a:40,u:"°",abs:1,e:`La polarización gira 2α = 40° (se acepta ±1°).`},
 {make(){const al=qr(5,45),a=Math.tan(al*Math.PI/180)**2;return{q:`Calcula: luz polarizada linealmente entra en una lámina λ/4 a α = ${al}° de su eje rápido. ¿Cuál es el cociente I<sub>min</sub>/I<sub>max</sub> medido con un analizador?`,a,u:"",abs:0.005,e:`b/a = tg α, así que I<sub>min</sub>/I<sub>max</sub> = tg²α = ${qf(a,3)}.`};}},
 {make(){const dn=[0.0042,0.0091,0.005][qr(0,2)],l=[532,632.8][qr(0,1)],a=l*1e-9/(4*dn)*1e6;return{q:`Calcula: un cristal con birrefringencia Δn = ${qf(dn)}; ¿qué espesor da una lámina de cuarto de onda para λ = ${qf(l)} nm (orden cero)?`,a,u:"µm",tol:0.01,e:`δ = 2πΔn d/λ = π/2 da d = λ/(4Δn) = ${qf(a,3)} µm.`};}}
];
