// Preguntas del cuestionario para el laboratorio del módulo de Young (español).
const QUIZ=[
 {q:"¿De qué depende el módulo de Young?",o:["solo del material de la probeta","de la longitud y el diámetro del hilo","de la fuerza aplicada"],a:0,
  e:"Las dimensiones y la fuerza cambian el alargamiento, pero la razón σ/ε es una constante del material."},
 {q:"¿Por qué una palanca óptica con D = 1,5 m y b = 50 mm amplifica el alargamiento 60 veces?",o:["el rayo reflejado gira el doble que el espejo: Δn = 2D·ΔL/b","el espejo es cóncavo y aumenta la imagen","el anteojo aumenta 60 veces"],a:0,
  e:"El espejo gira ΔL/b, el rayo 2ΔL/b, y en la regla el desplazamiento es 2D·ΔL/b."},
 {q:"Predice y luego comprueba: sustituyes el hilo de 0,6 mm por uno de 0,3 mm del mismo material. La pendiente de la recta n(F)…",o:["se multiplica por 4","se duplica","no cambia"],a:0,
  e:"El alargamiento es inversamente proporcional al área, es decir, al cuadrado del diámetro."},
 {q:"Predice y luego comprueba: cargas mucho un hilo fino de cobre y luego lo descargas. ¿Qué muestran las lecturas en la descarga?",o:["no vuelven a los valores de la carga: queda una deformación permanente","vuelven exactamente a la misma recta","bajan por debajo del valor inicial"],a:0,
  e:"Por encima del límite elástico el material fluye plásticamente y parte del alargamiento permanece."},
 {make(){const t=window._t,d=t?t.DIA[0.5]:0.5;return{q:`Mide en la aplicación: ¿cuál es el diámetro del hilo de 0,5 mm tras corregir el error de cero del micrómetro?`,a:d,u:"mm",abs:0.005,e:`${qf(d,3)} mm en esta sesión; sin la corrección de cero puedes equivocarte en unas centésimas, es decir, en un pequeño tanto por ciento del diámetro.`};}},
 {make(){const t=window._t,n=t?60*t.LW*5*9.81/(Math.PI*(t.DIA[0.5]/1000)**2/4*t.MAT.st[0]*1e9):80;return{q:`Mide en la aplicación: para el hilo de acero de 0,5 mm, ¿cuánto se desplaza la lectura de la regla al añadir 5 kg?`,a:n,u:"mm",tol:t?0.03:0.1,e:`Δn = 2D·L·F/(b·A·E) = ${qf(n,3)} mm en esta sesión (unos 80 mm para el acero).`};}},
 {make(){const d=qr(5,8)/10,L=qr(8,15)/10,m=qr(1,4),E=qr(10,21)*10,dL=m*9.81*L/(E*1e9*Math.PI*(d/1000)**2/4)*1000;return{q:`Calcula: un hilo de diámetro ${qf(d)} mm y longitud ${qf(L)} m, con E = ${E} GPa, se estira con una masa de ${m} kg. ¿Cuánto se alarga?`,a:dL,u:"mm",tol:0.01,e:`ΔL = FL/(EA) = ${qf(dL,3)} mm.`};}},
 {make(){const l=qr(6,8)/10,b=qr(20,30),h=qr(5,10),E=qr(7,21)*10,F=qr(5,20),I=b*h**3/12*1e-12,f=F*l**3/(48*E*1e9*I)*1000;return{q:`Calcula: una barra de ${b} mm × ${h} mm (h en vertical), con E = ${E} GPa, se apoya en aristas separadas ${qf(l)} m y se carga en el centro con ${F} N. ¿Cuál es la flecha?`,a:f,u:"mm",tol:0.01,e:`f = Fl³/(48EI), con I = bh³/12: ${qf(f,3)} mm.`};}}
];
