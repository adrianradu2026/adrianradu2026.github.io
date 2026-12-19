// Preguntas del cuestionario de la aplicación sobre el trompo y el giróscopo (español).
const QUIZ=[
 {q:"¿Por qué un trompo que gira deprisa no cae por la acción del peso?",o:["el momento del peso hace girar el momento angular en lugar de aumentarlo en la dirección de la caída","la fuerza centrífuga lo mantiene derecho","pesa menos cuando gira"],a:0,e:"dL/dt = M es perpendicular a L, así que L solo cambia de dirección: precesión."},
 {q:"¿En torno a qué eje principal es inestable la rotación libre de un cuerpo?",o:["el eje de momento de inercia intermedio","el eje de momento de inercia máximo","el eje de momento de inercia mínimo"],a:0,e:"Las perturbaciones crecen exponencialmente solo para el eje intermedio."},
 {q:"Predice y luego comprueba: si duplicas el giro propio del trompo, la velocidad de precesión…",o:["se reduce a la mitad","se duplica","no cambia"],a:0,e:"Ω = m·g·l/(I₃·ω₃)."},
 {q:"Predice y luego comprueba: para un disco libre (I₃/I₁ = 2), el cono espacial queda…",o:["dentro del cono del cuerpo","fuera del cono del cuerpo","no existe"],a:0,e:"En los cuerpos achatados, el cono del cuerpo envuelve al cono espacial."},
 {q:"Mide en la aplicación: ¿cuál es la precesión del trompo rápido a 20 vueltas/s (en rad/s)?",a:4.337,u:"rad/s",tol:0.02,e:"Ω = m·g·l/(I₃·ω₃) = 0,02453/(4,5·10⁻⁵·125,7)."},
 {q:"Mide en la aplicación: para el cuerpo libre con I₃/I₁ = 2, ángulo de 15° y 1 vuelta/s, ¿cuál es la precesión de ω en el sistema del cuerpo (en rad/s)?",a:6.069,u:"rad/s",tol:0.02,e:"Ω_c = (I₃/I₁ − 1)·ω·cos 15°."},
 {make(){const f=qr(20,100),w=2*Math.PI*f,O=0.1*9.81*0.025/(4.5e-5*w);return{q:`Calcula: la velocidad de precesión de un trompo con m·g·l = 0,02453 N·m e I₃ = 4,5·10⁻⁵ kg·m² que gira a ${f} vueltas/s (en rad/s).`,a:O,u:"rad/s",tol:0.02,e:`Ω = m·g·l/(I₃·ω₃) = ${qf(O,3)} rad/s.`};}},
 {make(){const k=qr(12,20)/10,w3=qr(5,20),O=(k-1)*w3;return{q:`Calcula: la precesión de ω en el sistema del cuerpo para I₃/I₁ = ${qf(k,2)} y ω₃ = ${w3} rad/s (en rad/s).`,a:O,u:"rad/s",tol:0.02,e:`Ω_c = (I₃/I₁ − 1)·ω₃ = ${qf(O,3)} rad/s.`};}}
];
