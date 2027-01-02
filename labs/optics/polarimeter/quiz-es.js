// Preguntas del cuestionario para el laboratorio del polarímetro (español).
const SP={su:[66.5,78.4],gl:[52.7,62.0]};
const QUIZ=[
 {q:"La rotación del plano de polarización producida por una solución de azúcar es proporcional…",o:["a la concentración y a la longitud del tubo", "al cuadrado de la concentración", "a la intensidad de la luz"],a:0,
  e:"α = [α]·L·c: cada capa de solución gira el plano la misma pequeña cantidad, así que el efecto se suma a lo largo del tubo."},
 {q:"¿Por qué el polarímetro usa un dispositivo de penumbra en lugar de buscar la máxima oscuridad?",o:["el ojo compara dos mitades adyacentes con mucha más precisión que la que tiene para hallar un mínimo", "el dispositivo de penumbra duplica el ángulo de rotación, así que se lee con más facilidad", "el dispositivo de penumbra hace monocromática la luz de la lámpara"],a:0,
  e:"Cerca de la extinción el brillo varía muy lentamente con el ángulo; igualar dos mitades con poco brillo es un método de cero sensible."},
 {q:"Predice y luego comprueba: la misma solución de sacarosa, con la línea verde del mercurio (546 nm) en lugar de la luz del sodio (589 nm). La rotación…",o:["es mayor", "es menor", "es la misma"],a:0,
  e:"La rotación óptica aumenta hacia longitudes de onda más cortas (dispersión rotatoria): [α] de la sacarosa es 78,4 en lugar de 66,5 °·ml/(g·dm)."},
 {q:"Predice y luego comprueba: duplicas la longitud del tubo con la misma concentración. La rotación…",o:["se duplica", "no cambia", "se reduce a la mitad"],a:0,
  e:"α ∝ L."},
 {q:`Mide en la aplicación: luz de sodio, tubo de 2 dm, sacarosa 10 g/100 ml. ¿Qué rotación α obtienes (restando la lectura de cero con agua)?`,a:66.5*2*0.1,u:"°",abs:0.2,e:`α = [α]Lc = 66,5 × 2 × 0,10 = 13,30° (se acepta ±0,2°).`},
 {q:`Mide en la aplicación: línea verde del mercurio, tubo de 1 dm, glucosa 20 g/100 ml. ¿Qué rotación α obtienes (restando la lectura cero)?`,a:62.0*1*0.2,u:"°",abs:0.2,e:`α = 62,0 × 1 × 0,20 = 12,40° (se acepta ±0,2°).`},
 {make(){const al=qr(20,300)/20,L=qr(1,2),a=al/(66.5*L)*100;return{q:`Calcula: una solución de sacarosa en un tubo de ${L} dm gira la luz de sodio ${qf(al)}°; [α] = 66,5 °·ml/(g·dm). ¿Cuál es su concentración?`,a,u:"g/100 ml",tol:0.01,e:`c = α/([α]L) = ${qf(a,3)} g/100 ml.`};}},
 {make(){const i=qr(0,1),N=["sacarosa", "glucosa"][i],k=["su","gl"][i],c=qr(2,25),L=qr(1,2),a=SP[k][0]*L*c/100;return{q:`Calcula: ¿qué rotación produce una solución de ${N} de ${c} g/100 ml en un tubo de ${L} dm, con luz de sodio ([α] = ${qf(SP[k][0])} °·ml/(g·dm))?`,a,u:"°",tol:0.01,e:`α = [α]Lc = ${qf(a,3)}°.`};}}
];
