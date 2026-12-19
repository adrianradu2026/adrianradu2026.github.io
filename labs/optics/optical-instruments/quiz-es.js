// Preguntas del cuestionario para el microscopio y el anteojo (español).
const QUIZ=[
 {q:"¿Qué fija el detalle más pequeño que puede reproducir un objetivo de microscopio?",o:["la apertura numérica y la longitud de onda","el aumento del ocular","el zoom de la cámara"],a:0,e:"d<sub>mín</sub> = λ/(2·NA)."},
 {q:"¿De qué depende el poder separador de un anteojo?",o:["del diámetro del objetivo","de la distancia focal del ocular","de la longitud del tubo"],a:0,e:"El ángulo mínimo es del orden de λ/D."},
 {q:"Predice y luego comprueba: si pasas del filtro rojo al azul, el periodo más fino resuelto…",o:["disminuye","aumenta","no cambia"],a:0,e:"d<sub>mín</sub> es proporcional a λ."},
 {q:"Predice y luego comprueba: si cierras el diafragma del anteojo a la mitad, la pupila de salida…",o:["se reduce a la mitad","se duplica","no cambia"],a:0,e:"d′ = D/M."},
 {q:"Mide en la aplicación: con el objetivo de 10×, ¿cuántos micrómetros representa una división del micrómetro ocular? (aproximadamente)",a:100/window._t.OB[10].M,u:"µm",tol:0.03,e:"k = 100 µm/M<sub>ob</sub> ≈ "+qf(100/window._t.OB[10].M,3)+" µm."},
 {q:"Mide en la aplicación: ¿cuál es el aumento del anteojo con f₁ = 500 mm y f₂ = 25 mm? (aproximadamente)",a:window._t.F1[500]/window._t.F2[25],u:"",tol:0.05,e:"M = f₁/f₂ ≈ "+qf(window._t.F1[500]/window._t.F2[25],3)+"."},
 {make(){const l=[450,550,650][qr(0,2)],NA=[0.1,0.25,0.4,0.65,0.95,1.25][qr(0,5)],d=l/1000/(2*NA);return{q:`Calcula: el periodo mínimo reproducido por un objetivo con NA = ${qf(NA,3)} con luz de ${l} nm (en µm).`,a:d,u:"µm",tol:0.01,e:`d<sub>mín</sub> = λ/(2·NA) = ${qf(d,3)} µm.`};}},
 {make(){const D=qr(4,20)*5,l=550,th=1.22*l*1e-9/(D/1000)*206265;return{q:`Calcula: el ángulo mínimo entre dos estrellas separadas (criterio de Rayleigh) por un objetivo con D = ${D} mm, a λ = 550 nm (en segundos de arco).`,a:th,u:"″",tol:0.01,e:`θ = 1,22λ/D = ${qf(th,3)}″.`};}}
];
