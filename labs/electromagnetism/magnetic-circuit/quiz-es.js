// Preguntas del cuestionario para el laboratorio de la ley circuital (español).
const QUIZ=[
 {q:"La ley circuital afirma que la circulación de H a lo largo de un contorno cerrado es igual a…",o:["la corriente total que atraviesa una superficie limitada por el contorno", "el flujo magnético a través de una superficie limitada por el contorno", "cero para cualquier contorno cerrado, rodee lo que rodee"],a:0,
  e:"∮H·dl = I<sub>tot</sub>, contando con signos opuestos las corrientes de sentidos opuestos."},
 {q:"Cuando la aguja dentro de la pequeña bobina de medida queda perpendicular al segmento, significa que…",o:["el campo de la bobina de medida cancela la componente tangencial del campo", "el campo de la bobina grande es nulo en el centro de ese segmento", "la bobina de medida ha anulado el campo magnético terrestre"],a:0,
  e:"Dentro de la bobina de medida solo queda la componente normal, así que la aguja se coloca atravesada al segmento; es un método de cero."},
 {q:"Predice y luego comprueba: para la elipse que rodea ambos lados de la bobina, la suma Σ H<sub>t</sub>Δl es…",o:["aproximadamente cero", "aproximadamente 2NI", "aproximadamente NI"],a:0,
  e:"La corriente total enlazada es NI − NI = 0, aunque el campo no es nulo en ningún segmento."},
 {q:"Predice y luego comprueba: un contorno irregular alrededor de un lado, comparado con el círculo alrededor del mismo lado, da una suma…",o:["igual, aunque los términos se reparten de otro modo", "menor, porque el contorno es más largo", "mayor, porque el contorno es más largo"],a:0,
  e:"La circulación depende solo de la corriente enlazada, no de la forma del contorno."},
 {q:`Mide en la aplicación: círculo alrededor de un lado de la bobina, N = 100, I = 1 A. ¿Qué suma Σ H<sub>t</sub>Δl obtienes en los 12 segmentos?`,a:100,u:"A",tol:0.08,e:`NI = 100 A (se acepta un 8%: la suma con 12 segmentos y la constante de la bobina de medida aportan cada una unos pocos por ciento).`},
 {q:`Mide en la aplicación: círculo que no enlaza nada, N = 100, I = 1 A. ¿Qué suma obtienes?`,a:0,u:"A",abs:6,e:`Cero, dentro de los errores de medida (se acepta ±6 A); los términos positivos y negativos se cancelan.`},
 {make(){const N=[50,100,200][qr(0,2)],I=qr(2,30)/10,a=N*I;return{q:`Calcula: una bobina de N = ${N} espiras lleva I = ${qf(I)} A. ¿Cuánto vale la circulación de H a lo largo de un contorno que rodea una vez uno de sus lados?`,a,u:"A",tol:0.01,e:`∮H·dl = NI = ${qf(a,3)} A.`};}},
 {make(){const i=qr(20,450),a=2000*i/1000;return{q:`Calcula: la bobina de medida tiene 2000 espiras por metro. La aguja queda perpendicular al segmento con i = ${i} mA. ¿Cuánto vale H<sub>t</sub>?`,a,u:"A/m",tol:0.01,e:`H<sub>t</sub> = n·i = ${qf(a,3)} A/m.`};}}
];
