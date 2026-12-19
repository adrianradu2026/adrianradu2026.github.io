// Preguntas del cuestionario para el laboratorio de la célula solar (español).
const QUIZ=[
 {q:"Una célula solar entrega su potencia máxima…",o:["en el codo de la característica, para una resistencia de carga determinada", "en cortocircuito, donde la corriente es máxima", "en circuito abierto, donde la tensión es máxima"],a:0,
  e:"P = UI es cero tanto en cortocircuito (U = 0) como en circuito abierto (I = 0); el máximo está entre ambos."},
 {q:"Cuando la irradiancia aumenta, la corriente de cortocircuito y la tensión en circuito abierto…",o:["la corriente crece en proporción, la tensión solo un poco", "tanto la corriente como la tensión crecen en proporción", "la tensión crece en proporción, la corriente no cambia"],a:0,
  e:"I<sub>sc</sub> ∝ G, mientras que U<sub>oc</sub> ≈ n(kT/e)·ln(I<sub>ph</sub>/I₀)."},
 {q:"Predice y luego comprueba: giras la célula 60°. La corriente de cortocircuito…",o:["se reduce a la mitad", "no cambia", "baja a la cuarta parte"],a:0,
  e:"El flujo a través de la célula es proporcional a cos θ, y cos 60° = 0,5."},
 {q:"Predice y luego comprueba: célula de silicio amorfo en lugar de monocristalino, misma irradiancia. Da…",o:["mayor tensión en circuito abierto pero una corriente mucho menor", "mayor tensión en circuito abierto y mayor corriente", "la misma característica: ambas células son de silicio"],a:0,
  e:"Su banda prohibida más ancha eleva la tensión, pero se recogen muchos menos de los portadores creados."},
 {q:`Mide en la aplicación: célula monocristalina, lámpara a 30 cm, 0°. ¿Qué corriente de cortocircuito lees?`,a:35*20*62.5/0.09/1000,u:"mA",tol:0.08,e:`G = 1000 W/m² × (25/30)² ≈ 694 W/m², e I<sub>sc</sub> ≈ 35 mA/cm² × 20 cm² × 0,694 ≈ 486 mA (se acepta un 8%).`},
 {q:`Mide en la aplicación: célula monocristalina, lámpara a 25 cm. ¿Qué tensión en circuito abierto lees?`,a:0.60,u:"V",tol:0.04,e:`U<sub>oc</sub> ≈ 0,60 V (se acepta un 4%).`},
 {make(){const U=qr(55,62)/100,I=qr(30,70)*10,P=Math.round(qr(60,78)/100*U*I),a=P/(U*I);return{q:`Calcula: U<sub>oc</sub> = ${qf(U)} V, I<sub>sc</sub> = ${I} mA y P<sub>máx</sub> = ${P} mW. ¿Cuál es el factor de llenado?`,a,u:"",tol:0.01,e:`FF = P<sub>máx</sub>/(U<sub>oc</sub>I<sub>sc</sub>) = ${qf(a,3)}.`};}},
 {make(){const G=qr(3,10)*100,P=qr(40,300),a=P*1e-3/(G*20e-4)*100;return{q:`Calcula: una célula de 20 cm² entrega P<sub>máx</sub> = ${P} mW con una irradiancia de ${G} W/m². ¿Cuál es su rendimiento?`,a,u:"%",tol:0.01,e:`η = P<sub>máx</sub>/(G·A) = ${qf(a,3)}%.`};}}
];
