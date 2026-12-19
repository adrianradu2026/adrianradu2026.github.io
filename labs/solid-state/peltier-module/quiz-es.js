// Preguntas del cuestionario para el módulo Peltier (español).
const QUIZ=[
 {q:"¿Por qué la diferencia de temperatura de un enfriador Peltier no crece indefinidamente con la corriente?",o:["el calor Joule crece con I², y el efecto Peltier solo con I","el módulo se satura magnéticamente","el agua de refrigeración hierve"],a:0,e:"Por encima de la corriente óptima, el calentamiento Joule supera al enfriamiento Peltier."},
 {q:"¿Con qué carga da el generador la potencia máxima?",o:["resistencia de carga igual a la resistencia interna","resistencia de carga lo menor posible","resistencia de carga lo mayor posible"],a:0,e:"Es la condición de adaptación: R<sub>c</sub> = R."},
 {q:"Predice y luego comprueba: al invertir el sentido de la corriente, el bloque B…",o:["se calienta","se enfría igual","se queda a temperatura ambiente"],a:0,e:"El efecto Peltier cambia de signo con la corriente; el efecto Joule, no."},
 {q:"Predice y luego comprueba: como generador, al conectar una carga, la temperatura del bloque caliente (con la misma potencia de calefacción)…",o:["baja un poco","sube","no cambia"],a:0,e:"La corriente entregada transporta calor adicional desde la cara caliente (efecto Peltier)."},
 {make(){const a=qr(45,55),dt=qr(20,60),u=a*dt/1000;return{q:`Calcula: la tensión en vacío de un módulo con α = ${a} mV/K para ΔT = ${dt} K (en V).`,a:u,u:"V",tol:0.02,e:`U₀ = α·ΔT = ${qf(u,3)} V.`};}},
 {make(){const u0=qr(10,30)/10,r=qr(18,24)/10,p=u0*u0/(4*r);return{q:`Calcula: la potencia máxima en la carga para U₀ = ${qf(u0,2)} V y R = ${qf(r,2)} Ω (en W).`,a:p,u:"W",tol:0.02,e:`P<sub>m</sub>áx = U₀²/(4R) = ${qf(p,3)} W.`};}},
 {q:"Mide en la aplicación: como enfriador, sin calefactor, a 3 A el bloque B alcanza el equilibrio aproximadamente…",o:["35–65 K por debajo de T<sub>A</sub>","5 K por debajo de T<sub>A</sub>","100 K por debajo de T<sub>A</sub>"],a:0,e:"La diferencia máxima de un módulo de una etapa es de 60–70 K."},
 {q:"Mide en la aplicación: como generador, en circuito abierto, con 10 W, la diferencia de temperatura en equilibrio es aproximadamente…",o:["16–21 K","2 K","80 K"],a:0,e:"ΔT = P<sub>h</sub>/K, con K entre 0,48 y 0,63 W/K."}
];
