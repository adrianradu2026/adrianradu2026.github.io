// Preguntas del cuestionario para el laboratorio de la temperatura de Curie y el retraso térmico (español).
const QUIZ=[
 {q:"Durante una rampa constante de temperatura, la muestra va…",o:["por detrás de la pared del horno en aproximadamente r·τ", "siempre a la temperatura de la pared", "por delante de la pared"],a:0,
  e:"De C·dT<sub>s</sub>/dt = G(T − T<sub>s</sub>): en régimen estacionario T − T<sub>s</sub> = rτ, con τ = C/G."},
 {q:"¿Por qué se toma la temperatura de Curie como la media de las lecturas al calentar y al enfriar?",o:["el retraso térmico tiene signos opuestos en los dos casos y se cancela", "el termómetro no es lineal, y la media corrige su escala", "la transición ocurre dos veces, a dos temperaturas distintas"],a:0,
  e:"Al calentar el termómetro marca T<sub>C</sub> + rτ, al enfriar T<sub>C</sub> − rτ."},
 {q:"Predice y luego comprueba: una rampa más lenta (1 K/min en lugar de 10 K/min). Los dos cruces del 50%…",o:["se acercan", "se alejan", "se quedan donde estaban"],a:0,
  e:"Su separación es 2rτ, proporcional a la rapidez."},
 {q:"Predice y luego comprueba: al enfriar, el cruce del 50% se lee a una temperatura del termómetro…",o:["menor que al calentar", "mayor que al calentar", "igual que al calentar"],a:0,
  e:"Al enfriar la muestra está más caliente que la pared, así que la pared debe bajar por debajo de T<sub>C</sub> para que vuelva la señal."},
 {q:`Mide en la aplicación: muestra F1 con r = 10 K/min. ¿Cuál es la diferencia entre las temperaturas de la señal del 50% al calentar y al enfriar?`,a:18,u:"K",abs:1.5,e:`2rτ, con τ ≈ 0,9 min para F1: unos 18 K (se acepta ±1,5 K).`},
 {q:`Mide en la aplicación: muestra F2. ¿Qué temperatura de Curie obtienes?`,a:132,u:"°C",abs:9,e:`Unos 132 °C; difiere hasta 8 °C de una sesión a otra (se acepta ±9 °C).`},
 {make(){const tc=qr(900,1800)/10,lag=qr(10,150)/10,Th=Math.round((tc+lag)*10)/10,Tc=Math.round((tc-lag)*10)/10,a=(Th+Tc)/2;return{q:`Calcula: la señal del 50% se lee a ${qf(Th,5)} °C al calentar y a ${qf(Tc,5)} °C al enfriar, a la misma rapidez. ¿Cuál es la temperatura de Curie?`,a,u:"°C",abs:0.2,e:`T<sub>C</sub> = (T↑ + T↓)/2 = ${qf(a,5)} °C.`};}},
 {make(){const r=[3,6,10][qr(0,2)],tau=qr(8,18)/10,tc=qr(90,180),Th=Math.round((tc+r*tau)*10)/10,Tc=Math.round((tc-r*tau)*10)/10,a=(Th-Tc)/(2*r);return{q:`Calcula: con r = ${r} K/min la señal del 50% está a ${qf(Th,5)} °C al calentar y a ${qf(Tc,5)} °C al enfriar. ¿Cuál es la constante de tiempo térmica?`,a,u:"min",tol:0.02,e:`τ = (T↑ − T↓)/(2r) = ${qf(a,3)} min.`};}}
];
