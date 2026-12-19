// Preguntas del cuestionario para el laboratorio de conservación del momento angular (español).
const QUIZ=[
 {q:"¿Por qué se conserva el momento angular cuando el anillo cae sobre la plataforma, aunque el rozamiento entre ellos frene la plataforma?",o:["el rozamiento entre anillo y plataforma es una fuerza interior del sistema","el rozamiento no produce momento","no hay rozamiento entre plataforma y anillo"],a:0,
  e:"Solo los momentos exteriores cambian el momento angular total; el rozamiento interno lo reparte entre anillo y plataforma."},
 {q:"¿Qué ocurre con la energía cinética al acoplarse el anillo?",o:["disminuye: K₂/K₁ = I₁/I₂","se mantiene constante","aumenta, porque el anillo empieza a girar"],a:0,
  e:"Con L constante, K = L²/(2I) disminuye al aumentar I."},
 {q:"Predice y luego comprueba: las masas deslizan de 5 cm a 25 cm. La velocidad angular…",o:["disminuye","aumenta","no cambia"],a:0,e:"El momento de inercia aumenta, mientras Iω se mantiene constante."},
 {q:"Predice y luego comprueba: sobre la misma plataforma caen, por turnos, el anillo de aluminio y el de acero (mismas dimensiones). ¿Tras cuál disminuye más la velocidad angular?",o:["tras el anillo de acero","tras el anillo de aluminio","igual"],a:0,e:"El anillo de acero tiene mayor momento de inercia."},
 {q:"Mide en la aplicación: ¿cuál es, en promedio, la razón L₂/L₁ en las caídas de anillos?",a:1,u:"",tol:0.03,e:"El momento angular se conserva: la razón es 1, con pequeñas desviaciones por el rozamiento."},
 {q:"Mide en la aplicación: determina I₀ con la pesa de 20 g y con la de 100 g (mismo carrete). ¿Cuánto vale la razón de los dos valores?",a:1,u:"",tol:0.04,e:"El momento de inercia de la plataforma no depende de la pesa utilizada."},
 {make(){const I1=qr(15,25)/1000,m=qr(5,15)/10,R1=0.06,R2=0.1,I2=m*(R1*R1+R2*R2)/2,w1=qr(60,120)/10,w2=I1*w1/(I1+I2);return{q:`Calcula: una plataforma con I₁ = ${qf(I1)} kg·m² gira a ${qf(w1)} rad/s; sobre ella cae un anillo de ${qf(m)} kg con radios de 60 y 100 mm. ¿Con qué velocidad angular giran juntos?`,a:w2,u:"rad/s",tol:0.01,e:`I₂ = m(R₁² + R₂²)/2 = ${qf(I2,3)} kg·m²; ω₂ = I₁ω₁/(I₁ + I₂) = ${qf(w2,3)} rad/s.`};}},
 {make(){const m=qr(20,100)/1000,r=qr(10,15)/1000,a=qr(5,30)/10,af=-qr(3,9)/100,I=m*r*(9.81-r*a)/(a-af);return{q:`Calcula: una pesa de ${qf(m*1000)} g, con el hilo en un carrete de radio ${qf(r*1000)} mm, acelera la plataforma con α = ${qf(a)} rad/s²; tras soltarse el hilo α_f = ${qf(af)} rad/s². ¿Cuánto vale I₀ (g = 9,81 m/s²)?`,a:I,u:"kg·m²",tol:0.01,e:`I₀ = m r(g − rα)/(α − α_f) = ${qf(I,3)} kg·m².`};}}
];
