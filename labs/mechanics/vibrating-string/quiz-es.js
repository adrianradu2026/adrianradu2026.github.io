// Preguntas del cuestionario para el laboratorio de la cuerda vibrante (español).
const QUIZ=[
 {q:"¿De qué depende la velocidad de las ondas transversales en una cuerda tensa?",o:["de la tensión y de la masa por unidad de longitud: v = √(T/μ)","solo de la longitud de la cuerda","de la frecuencia del generador"],a:0,
  e:"La velocidad es una propiedad de la cuerda tensa; la longitud y la frecuencia solo eligen qué ondas estacionarias se forman."},
 {q:"¿Por qué la cuerda resuena solo a ciertas frecuencias?",o:["los extremos fijos son nodos, así que en la longitud debe caber un número entero de semilongitudes de onda","el generador no puede producir otras frecuencias","el amortiguamiento detiene las demás frecuencias en los puentes"],a:0,
  e:"De L = nλ/2 y λ = v/f se obtiene fₙ = nv/(2L)."},
 {q:"Predice y luego comprueba: llevas el excitador al centro de la cuerda. ¿Qué resonancias ves?",o:["solo las de número impar de vientres","solo las de número par de vientres","todas, como antes"],a:0,
  e:"El centro es un nodo de todos los modos pares, y sin(nπ/2) = 0 para n par."},
 {q:"Predice y luego comprueba: sustituyes la masa de 1 kg por una de 4 kg. La frecuencia fundamental…",o:["se duplica","se multiplica por 4","no cambia"],a:0,
  e:"f₁ = (1/2L)√(T/μ), y la tensión se multiplica por 4."},
 {q:`Mide en la aplicación: con el excitador en el centro, ¿a qué múltiplo de la fundamental aparece la primera resonancia por encima de ella (cuerda fina)?`,a:3,u:"",abs:0.05,e:`Falta el modo 2, así que la siguiente resonancia es el tercer armónico, a 3f₁.`},
 {q:`Mide en la aplicación: la cuerda de acero de 0,80 mm, L = 80 cm, masa 0,5 kg, excitador junto al puente. ¿Cuánto vale la razón f₆/f₁?`,a:7.22,u:"",tol:0.03,e:`Para una cuerda flexible sería 6; la rigidez del hilo grueso la eleva a unos 7,2.`},
 {make(){const L=qr(40,90,5)/100,m=qr(1,8)/2,mu=qr(3,20)/10,n=qr(1,5),f=n/(2*L)*Math.sqrt(m*9.81/(mu/1000));return{q:`Calcula: una cuerda con μ = ${qf(mu)} g/m y longitud vibrante de ${qf(L*100)} cm está tensada por una masa de ${qf(m)} kg. ¿Cuál es la frecuencia del modo con ${n} vientres?`,a:f,u:"Hz",tol:0.01,e:`fₙ = (n/2L)·√(mg/μ) = ${qf(f)} Hz.`};}},
 {make(){const L=qr(40,90,5)/100,m=qr(1,8)/2,f=qr(80,300),mu=m*9.81/(2*L*f)**2*1000;return{q:`Calcula: una cuerda de ${qf(L*100)} cm de longitud, tensada por una masa de ${qf(m)} kg, tiene una frecuencia fundamental de ${f} Hz. ¿Cuál es su masa por unidad de longitud?`,a:mu,u:"g/m",tol:0.01,e:`μ = mg/(2Lf)² = ${qf(mu)} g/m.`};}}
];
