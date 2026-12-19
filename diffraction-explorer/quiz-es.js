// Preguntas del cuestionario del explorador de difracción (español).
const QUIZ=[
 {q:"¿Qué es la figura de difracción de Fraunhofer de una pantalla?",o:["el cuadrado del módulo de la transformada de Fourier de la transmisión de la pantalla","la sombra geométrica de la pantalla","una imagen reducida de la pantalla"],a:0,e:"Lejos, la amplitud es la transformada de Fourier de la abertura."},
 {q:"¿Qué se ve en el centro de la sombra de un pequeño disco opaco iluminado de forma coherente?",o:["una mancha brillante (la mancha de Poisson)","oscuridad total","una mancha dos veces más oscura que el resto de la sombra"],a:0,e:"Todas las zonas de Fresnel restantes contribuyen en fase sobre el eje."},
 {q:"Predice y luego comprueba: si estrechas la rendija de 200 µm a 100 µm, la figura a 1 m…",o:["se hace dos veces más ancha","se hace dos veces más estrecha","no cambia"],a:0,e:"El primer mínimo está en λ·z/a."},
 {q:"Predice y luego comprueba: si acercas las dos rendijas entre sí, las franjas…",o:["se separan","se juntan","quedan igual"],a:0,e:"El paso de las franjas es λ·z/d."},
 {q:"Mide en la aplicación con el cursor: ¿dónde está el primer mínimo para la rendija de 200 µm, a 550 nm y 1 m (en mm)?",a:2.75,u:"mm",tol:0.08,e:"x = λ·z/a = 550 nm · 1 m / 200 µm = 2,75 mm."},
 {q:"Mide en la aplicación: ¿cuál es el número de Fresnel para el orificio circular de 400 µm, a 550 nm y 100 mm?",a:0.727,u:"",tol:0.03,e:"N_F = a²/(λ·z) = (200 µm)²/(550 nm · 0,1 m)."},
 {make(){const a=qr(50,300,10),l=qr(450,650,10),z=qr(5,20)/10,x=l*1e-9*z/(a*1e-6)*1000;return{q:`Calcula: la posición del primer mínimo para una rendija de ${a} µm, con λ = ${l} nm y a ${qf(z,2)} m de distancia (en mm).`,a:x,u:"mm",tol:0.03,e:`x = λ·z/a = ${qf(x,3)} mm.`};}},
 {make(){const D=qr(100,500,20),l=qr(450,650,10),z=qr(5,20)/10,x=1.22*l*1e-9*z/(D*1e-6)*1000;return{q:`Calcula: el radio del primer anillo oscuro del disco de Airy para un orificio de ${D} µm de diámetro, con λ = ${l} nm y a ${qf(z,2)} m (en mm).`,a:x,u:"mm",tol:0.03,e:`r = 1,22·λ·z/D = ${qf(x,3)} mm.`};}}
];
