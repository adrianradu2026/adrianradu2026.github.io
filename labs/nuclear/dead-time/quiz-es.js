// Preguntas del cuestionario para el laboratorio del tiempo muerto (español).
const QUIZ=[
 {q:"Debido al tiempo muerto, el contador registra…",o:["menos pulsos que las partículas que le llegan, tanto menos cuanto mayor es la tasa", "más pulsos que las partículas que le llegan, tanto más cuanto mayor es la tasa", "exactamente tantos pulsos como partículas, sea cual sea la tasa"],a:0,
  e:"Para un contador no paralizable m = n/(1 + nτ): la fracción perdida, mτ, crece con la tasa."},
 {q:"En el método de las dos fuentes, el tiempo muerto se deduce de que…",o:["la tasa medida con A y B juntas es menor que la suma de las tasas medidas por separado", "las dos fuentes tienen la misma actividad, así que sus tasas deben ser iguales", "el fondo se duplica cuando se colocan dos fuentes bajo el contador"],a:0,
  e:"Las tasas verdaderas se suman, las medidas no: τ ≈ (m<sub>A</sub> + m<sub>B</sub> − m<sub>AB</sub> − m<sub>f</sub>)/(2m<sub>A</sub>m<sub>B</sub>)."},
 {q:"Predice y luego comprueba: añades fuentes patrón idénticas una a una. La tasa medida…",o:["crece más despacio que en proporción al número de fuentes", "crece exactamente en proporción al número de fuentes", "crece más deprisa que en proporción al número de fuentes"],a:0,
  e:"n = kn₀ es proporcional al número de fuentes, pero m = n/(1 + nτ) se curva hacia el límite 1/τ."},
 {q:"Predice y luego comprueba: las mismas fuentes medidas con el tubo C (mayor tiempo muerto) en lugar del tubo A dan…",o:["una tasa medida menor", "una tasa medida mayor", "la misma tasa medida"],a:0,
  e:"Cuanto más largo es el tiempo muerto, más partículas llegan mientras el contador está ciego."},
 {q:`Mide en la aplicación: tubo B, método de las dos fuentes. ¿Qué tiempo muerto obtienes?`,a:250,u:"µs",tol:0.22,e:`τ ≈ 250 µs para el tubo B (se acepta un 22%: difiere hasta un 10% de una sesión a otra, y el método es sensible a la estadística del recuento, así que usa tiempos largos).`},
 {q:`Mide en la aplicación: tubo C. ¿Qué tiempo muerto obtienes?`,a:400,u:"µs",tol:0.2,e:`τ ≈ 400 µs para el tubo C (se acepta un 20%).`},
 {make(){const m=qr(20,200)*10,t=qr(10,40)*10,a=m/(1-m*t*1e-6);return{q:`Calcula: un contador con τ = ${t} µs registra ${m} pulsos por segundo. ¿Cuál es la tasa verdadera?`,a,u:"s⁻¹",tol:0.01,e:`n = m/(1 − mτ) = ${qf(a,4)} s⁻¹.`};}},
 {make(){const n=qr(50,500)*10,t=qr(10,40)*10,a=n/(1+n*t*1e-6);return{q:`Calcula: a un contador no paralizable con τ = ${t} µs llegan ${n} partículas por segundo. ¿Qué tasa registra?`,a,u:"s⁻¹",tol:0.01,e:`m = n/(1 + nτ) = ${qf(a,4)} s⁻¹.`};}}
];
