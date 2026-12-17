// Preguntas del cuestionario para el laboratorio del fotodiodo (español).
const QUIZ=[
 {q:"En un fotodiodo polarizado en inversa, la corriente es…",o:["proporcional a la iluminancia y casi independiente de la tensión", "proporcional a la tensión y casi independiente de la iluminancia", "independiente tanto de la iluminancia como de la tensión"],a:0,
  e:"Cada fotón absorbido crea un par electrón–hueco, que el campo de la unión separa: I = S·E."},
 {q:"La tensión en circuito abierto de un fotodiodo iluminado crece…",o:["con el logaritmo de la iluminancia", "en proporción a la iluminancia", "con el cuadrado de la iluminancia"],a:0,
  e:"U = n(kT/e)·ln(1 + I<sub>ph</sub>/I<sub>s</sub>): la fotocorriente se equilibra con la corriente directa de la propia unión."},
 {q:"Predice y luego comprueba: polarización inversa, reduces a la mitad la distancia a la lámpara. La fotocorriente…",o:["se hace cuatro veces mayor", "se hace dos veces mayor", "queda prácticamente igual"],a:0,
  e:"E = I<sub>v</sub>/r² para una fuente puntual, e I ∝ E."},
 {q:"Predice y luego comprueba: lámpara apagada. La corriente de oscuridad del fotodiodo de germanio, comparada con la del de silicio, es…",o:["mucho mayor", "mucho menor", "igual"],a:0,
  e:"El germanio tiene una banda prohibida más estrecha, así que se generan térmicamente muchos más portadores."},
 {q:`Mide en la aplicación: fotodiodo de silicio, polarización inversa, a 50 cm de la lámpara. ¿Qué corriente lees?`,a:4.8,u:"µA",tol:0.12,e:`E = 60 cd/(0,5 m)² = 240 lx e I = S·E ≈ 0,02 µA/lx × 240 lx ≈ 4,8 µA (se acepta un 12%: la sensibilidad difiere unos pocos por ciento de una sesión a otra).`},
 {q:`Mide en la aplicación: silicio, polarización inversa. ¿Cuál es el cociente entre las corrientes a 25 cm y a 50 cm?`,a:4,u:"",tol:0.07,e:`I ∝ 1/r²: el cociente es 4 (se acepta un 7%).`},
 {make(){const r=qr(15,100),a=60/(r/100)**2;return{q:`Calcula: ¿cuál es la iluminancia producida por una fuente puntual de 60 cd a ${r} cm?`,a,u:"lx",tol:0.01,e:`E = I<sub>v</sub>/r² = ${qf(a,4)} lx.`};}},
 {make(){const n=qr(10,20)/10,k=[2,3,4,5,10][qr(0,4)],a=n*25.26*Math.log(k);return{q:`Calcula: un fotodiodo con factor de idealidad n = ${qf(n)} está muy iluminado (I<sub>ph</sub> ≫ I<sub>s</sub>). ¿Cuánto aumenta su tensión en circuito abierto cuando la iluminancia se multiplica por ${k}? (kT/e = 25,26 mV)`,a,u:"mV",tol:0.01,e:`ΔU = n(kT/e)·ln ${k} = ${qf(a,3)} mV.`};}}
];
