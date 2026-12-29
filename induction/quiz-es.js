// Preguntas del cuestionario para la aplicación de inducción electromagnética (español).
const QUIZ=[
 {q:"¿Cuándo aparece una tensión inducida en una bobina?",o:["cuando cambia el flujo magnético que la atraviesa","siempre que haya un imán cerca","solo cuando circula corriente por la bobina"],a:0,
  e:"ε = −N dΦ/dt: importa la variación del flujo, no su valor."},
 {q:"¿Qué dice la regla de Lenz?",o:["la corriente inducida se opone a la variación de flujo que la produjo","la corriente inducida siempre aumenta el flujo","la corriente inducida tiene el sentido del campo magnético"],a:0,
  e:"Es consecuencia de la conservación de la energía."},
 {q:"Predice y luego comprueba: el imán está quieto en el centro de la bobina. La tensión inducida es…",o:["nula","máxima","igual a NΦ"],a:0,
  e:"El flujo es máximo, pero no cambia."},
 {q:"Predice y luego comprueba: alimentas el primario del transformador con una tensión continua que se conecta y desconecta. En el secundario aparecen…",o:["impulsos al conectar y al desconectar","una tensión continua proporcional a N₂/N₁","nada, nunca"],a:0,
  e:"u₂ solo existe mientras cambia la corriente del primario."},
 {q:`Lee en la aplicación: la tensión máxima del generador con N = 100, B = 0,5 T, f = 50 Hz.`,a:31.42,u:"V",tol:0.01,e:`NBAω = 100·0,5·0,002·2π·50 = 31,4 V.`},
 {q:`Lee en la aplicación: la tensión inducida en la varilla sobre raíles para B = 0,5 T y v = 1 m/s.`,a:100,u:"mV",tol:0.01,e:`ε = BLv = 0,5·0,2·1 = 0,1 V.`},
 {make(){const B=qr(1,10)/10,L=qr(10,50),v=qr(1,20),e=B*L/100*v;return{q:`Calcula: una varilla de ${L} cm se mueve a ${v} m/s en un campo de ${qf(B)} T; la varilla, la velocidad y el campo son perpendiculares entre sí. ¿Qué tensión se induce?`,a:e,u:"V",tol:0.01,e:`ε = BLv = ${qf(e)} V.`};}},
 {make(){const n1=qr(2,10)*100,n2=qr(1,20)*50,u=qr(1,23)*10,u2=u*n2/n1;return{q:`Calcula: un transformador ideal tiene ${n1} espiras en el primario y ${n2} en el secundario. ¿Qué tensión da el secundario con ${u} V en el primario?`,a:u2,u:"V",tol:0.01,e:`U₂ = U₁·N₂/N₁ = ${qf(u2)} V.`};}}
];
