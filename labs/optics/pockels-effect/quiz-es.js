// Preguntas del cuestionario para el efecto Pockels (español).
const QUIZ=[
 {q:"¿Cómo depende de la tensión el desfase electroóptico en el efecto Pockels?",o:["linealmente","cuadráticamente","no depende"],a:0,e:"El efecto Pockels es el efecto electroóptico lineal; el cuadrático es el efecto Kerr."},
 {q:"¿Por qué se coloca el polarizador a 45° del eje óptico?",o:["para que la onda ordinaria y la extraordinaria tengan amplitudes iguales","para que la luz no se absorba","para que el haz no se desvíe"],a:0,e:"Solo con amplitudes iguales la interferencia tras el analizador da el máximo contraste."},
 {q:"Predice y luego comprueba: al pasar de analizador cruzado a paralelo, con la misma tensión, un mínimo se convierte en…",o:["un máximo","otro mínimo","la mitad del máximo"],a:0,e:"sen²(Γ/2) y cos²(Γ/2) son complementarios."},
 {q:"Predice y luego comprueba: con la tensión continua en un mínimo de la curva y una modulación pequeña, la señal luminosa tiene…",o:["frecuencia doble","la misma frecuencia y amplitud máxima","amplitud nula y ninguna variación"],a:0,e:"En un extremo la curva es simétrica: ambas semiondas aumentan la intensidad."},
 {make(){const L=qr(20,40),d=qr(1,3),rc=qr(200,240),u=632.8e-9*d*1e-3/(L*1e-3*rc*1e-12);return{q:`Calcula: la tensión de media onda a 632,8 nm para L = ${L} mm, d = ${d} mm y r<sub>c</sub> = ${rc} pm/V (en V).`,a:u,u:"V",tol:0.02,e:`U<sub>π</sub> = λ·d/(L·r<sub>c</sub>) = ${qf(u,3)} V.`};}},
 {make(){const up=qr(200,400),u=qr(20,180),I=100*Math.sin(Math.PI*u/up/2)**2;return{q:`Calcula: la transmisión entre polarizadores cruzados para U = ${u} V, si U<sub>π</sub> = ${up} V y Γ₀ = 0 (en %).`,a:I,u:"%",tol:0.03,e:`I = sen²(π·U/(2·U<sub>π</sub>)) = ${qf(I,3)} %.`};}},
 {q:"Mide en la aplicación: la tensión de media onda para el láser de He–Ne está entre…",o:["170 y 310 V","20 y 60 V","800 y 1000 V"],a:0,e:"U<sub>π</sub> = λ·d/(L·r<sub>c</sub>), con L entre 20 y 30 mm."},
 {q:"Mide en la aplicación: en los mínimos de la curva, el fotodetector marca…",o:["1–4 %","exactamente 0 %","más del 20 %"],a:0,e:"La extinción de los polarizadores no es perfecta."}
];
