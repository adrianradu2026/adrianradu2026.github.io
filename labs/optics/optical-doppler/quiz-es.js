// Preguntas del cuestionario para el laboratorio del efecto Doppler óptico (español).
const STEP=0.537e-6,KV=0.95e-6/0.6;
const QUIZ=[
 {q:"Un espejo que se aleja con velocidad v refleja luz cuya frecuencia disminuye en…",o:["Δf = 2v/λ", "Δf = v/λ", "Δf = v/c"],a:0,
  e:"El espejo que se aleja actúa como una fuente virtual que se aleja a 2v; para v ≪ c el desplazamiento Doppler es f·2v/c = 2v/λ."},
 {q:"El desplazamiento Doppler de unos pocos hercios sobre una frecuencia de ~5 × 10¹⁴ Hz puede medirse porque…",o:["aparece como batido al superponer la luz desplazada con el haz de referencia", "el fotodiodo sigue directamente las oscilaciones de la onda luminosa", "el láser es lo bastante potente para que el desplazamiento se vea como un cambio de color"],a:0,
  e:"En la intensidad en un punto solo queda la frecuencia diferencia Δf: las franjas pasan ante el fotodiodo a razón de Δf por segundo."},
 {q:"Predice y luego comprueba: subes la tensión del motor (espejo más rápido). En el mismo tiempo Δt, el número de máximos del fotodiodo…",o:["aumenta", "disminuye", "no cambia"],a:0,
  e:"N = Δf·Δt = 2vΔt/λ crece con la velocidad v."},
 {q:"Predice y luego comprueba: para el mismo desplazamiento del espejo, el láser verde (532 nm) en lugar del He-Ne da…",o:["más máximos", "menos máximos", "el mismo número de máximos"],a:0,
  e:"N = 2Δs/λ: la longitud de onda más corta da más franjas para el mismo desplazamiento."},
 {make(){const a=2*KV*0.6/632.8e-9;return{q:`Mide en la aplicación: láser He-Ne, motor a 2,0 V. ¿Qué frecuencia de batido Δf = N/Δt obtienes?`,a,u:"Hz",tol:0.07,e:`El espejo se mueve a unos 0,95 µm/s, así que Δf = 2v/λ ≈ ${qf(a,3)} Hz (se acepta un 7%, porque la velocidad varía un poco de un registro a otro).`};}},
 {q:`Mide en la aplicación: láser verde. ¿Qué longitud de onda λ = 2Δs/N obtienes de los pulsos y máximos contados?`,a:532,u:"nm",tol:0.02,e:`λ ≈ 532 nm (se acepta un 2%). Cuenta en el intervalo más largo posible.`},
 {make(){const Z=qr(20,80),N=qr(40,200),a=2*Z*0.537/N*1000;return{q:`Calcula: se contaron Z = ${Z} pulsos de la barrera (0,537 µm cada uno) y N = ${N} máximos del fotodiodo. ¿Cuál es la longitud de onda?`,a,u:"nm",tol:0.01,e:`Δs = Z × 0,537 µm, λ = 2Δs/N = ${qf(a,4)} nm.`};}},
 {make(){const v=qr(3,20)/10,l=[532,632.8][qr(0,1)],a=2*v*1e-6/(l*1e-9);return{q:`Calcula: el espejo se aleja a v = ${qf(v)} µm/s, longitud de onda del láser ${qf(l)} nm. ¿Cuál es el desplazamiento Doppler de la luz reflejada?`,a,u:"Hz",tol:0.01,e:`Δf = 2v/λ = ${qf(a,3)} Hz.`};}}
];
