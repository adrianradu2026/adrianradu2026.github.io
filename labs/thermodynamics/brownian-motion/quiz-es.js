// Preguntas del cuestionario para el movimiento browniano (español).
const QUIZ=[
 {q:"¿Cómo crece con el tiempo el desplazamiento cuadrático medio de una partícula browniana?",o:["linealmente","con el cuadrado del tiempo","exponencialmente"],a:0,e:"MSD = 4Dτ en el plano."},
 {q:"¿Por qué la recta MSD(τ) no pasa exactamente por el origen?",o:["por los errores al localizar la partícula en la imagen","por la gravedad","porque la partícula tiene una velocidad inicial"],a:0,e:"Los errores añaden una constante 4σ²."},
 {q:"Predice y luego comprueba: con bolas de 2 µm en lugar de 1 µm, en el mismo líquido, la pendiente de MSD(τ)…",o:["se reduce a la mitad","se duplica","no cambia"],a:0,e:"D ∝ 1/r."},
 {q:"Predice y luego comprueba: al calentar el agua de 15 °C a 35 °C, el coeficiente de difusión…",o:["crece mucho más que el cociente de las temperaturas absolutas","crece exactamente en el cociente de las temperaturas absolutas","disminuye"],a:0,e:"También disminuye la viscosidad, de 1,14 a 0,72 mPa·s."},
 {q:"Mide en la aplicación: ¿cuántos µm representa un píxel con el objetivo 40×? (aproximadamente)",a:0.18,u:"µm",tol:0.05,e:"El micrómetro objetivo da unos 0,18 µm/px."},
 {q:"Mide en la aplicación: ¿cuántas veces menor es D en glicerina al 40 % que en agua, a 20 °C? (aproximadamente)",a:3.7,u:"",abs:0.8,e:"D ∝ 1/η, y la glicerina al 40 % tiene η unas 3,7 veces mayor."},
 {make(){const d=qr(5,20)/10,T=qr(15,35,5),eta=[1.138,1.002,0.890,0.797,0.719][(T-15)/5],D=1.380649e-23*(T+273.15)/(3*Math.PI*eta*1e-3*d*1e-6)*1e12;return{q:`Calcula: el coeficiente de difusión (µm²/s) de una bola de ${qf(d,2)} µm de diámetro en agua a ${T} °C (η = ${qf(eta,4)} mPa·s).`,a:D,u:"µm²/s",tol:0.02,e:`D = k_B·T/(3πηd) = ${qf(D,3)} µm²/s.`};}},
 {make(){const D=qr(20,60)/100,dt=qr(1,4)*0.5,m=4*D*dt;return{q:`Calcula: para D = ${qf(D,2)} µm²/s, ¿cuánto vale el desplazamiento cuadrático medio en el plano tras ${qf(dt,2)} s?`,a:m,u:"µm²",tol:0.02,e:`MSD = 4Dτ = ${qf(m,3)} µm².`};}}
];
