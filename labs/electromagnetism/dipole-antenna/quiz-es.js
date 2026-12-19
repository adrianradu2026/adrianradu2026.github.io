// Preguntas del cuestionario para la antena dipolo (español).
const QUIZ=[
 {q:"¿En qué dirección no radia un dipolo?",o:["a lo largo de su eje","en perpendicular al eje","radia igual en todas las direcciones"],a:0,e:"Las cargas que oscilan a lo largo del eje no producen campo transversal en esa dirección."},
 {q:"¿Por qué la corriente del detector disminuye como 1/r² y no como 1/r?",o:["el diodo da una corriente proporcional a la potencia, es decir, a E²","el campo eléctrico disminuye como 1/r²","el aire absorbe la onda"],a:0,e:"El campo disminuye como 1/r, y la detección cuadrática da una señal proporcional a E²."},
 {q:"Predice y luego comprueba: si giras el dipolo receptor 90° (ψ = 90°), la señal…",o:["baja hasta el fondo","no cambia","se duplica"],a:0,e:"El dipolo queda perpendicular al campo eléctrico y no capta nada."},
 {q:"Predice y luego comprueba: si duplicas la distancia (sin placa), la señal sin fondo…",o:["disminuye 4 veces","disminuye 2 veces","disminuye 8 veces"],a:0,e:"La intensidad disminuye como 1/r²."},
 {make(){const f=qr(400,900),l=29979/f;return{q:`Calcula: la longitud de un dipolo de media onda para f = ${f} MHz, con un factor de acortamiento de 0,95 (en cm).`,a:0.95*l/2,u:"cm",tol:0.02,e:`L = 0,95·c/(2f) = ${qf(0.95*l/2,3)} cm.`};}},
 {make(){const d=qr(250,400)/10,n=qr(3,5);return{q:`Calcula: entre el primer mínimo y el número ${n+1} de la onda estacionaria hay ${qf(d,3)} cm. ¿La frecuencia (en MHz)?`,a:29979/(2*d/n),u:"MHz",tol:0.02,e:`λ = 2·${qf(d,3)}/${n} cm; f = c/λ = ${qf(29979/(2*d/n),4)} MHz.`};}},
 {q:"Mide en la aplicación: a θ = 0° (receptor en el eje del dipolo emisor), el microamperímetro marca…",o:["solo el fondo, en torno a 1 µA","la señal máxima","la mitad del máximo"],a:0,e:"El dipolo no radia a lo largo de su eje."},
 {q:"Mide en la aplicación: la longitud de resonancia del dipolo receptor está entre…",o:["30 y 35 cm","10 y 15 cm","50 y 60 cm"],a:0,e:"La longitud de onda es de 64–71 cm y la resonancia aparece a unos 0,95·λ/2."}
];
