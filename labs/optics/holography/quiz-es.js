// Preguntas del cuestionario para la holografía (español).
const QUIZ=[
 {q:"¿Qué registra un holograma además de lo que registra una fotografía?",o:["la fase de la onda objeto","el color del objeto","el tiempo de exposición"],a:0,e:"La fase está codificada en la posición de las franjas de interferencia con la onda de referencia."},
 {q:"¿Por qué hace falta luz láser para registrar un holograma?",o:["los dos haces deben ser coherentes","el láser es más potente","el láser tiene una sola dirección"],a:0,e:"Las franjas de interferencia estables exigen una diferencia de fase constante entre los haces."},
 {q:"Predice y luego comprueba: al reconstruir con el láser verde en lugar del rojo, con incidencia normal, el orden 1 aparece con un ángulo…",o:["menor","mayor","igual"],a:0,e:"sen β = λ′/Λ, y λ′ es menor."},
 {q:"Predice y luego comprueba: si expones la placa el triple del tiempo óptimo, la intensidad del orden 1…",o:["disminuye","se triplica","sigue siendo máxima"],a:0,e:"La eficiencia J₁²(φ) disminuye tras el máximo de φ = 1,84 rad."},
 {make(){const a=qr(15,35),b=qr(8,25),L=0.6328/(Math.sin(a*Math.PI/180)+Math.sin(b*Math.PI/180));return{q:`Calcula: el período de las franjas para dos haces de 632,8 nm que inciden a ${a}° y a ${b}° a ambos lados de la normal (en µm).`,a:L,u:"µm",tol:0.02,e:`Λ = λ/(sen θ₁ + sen θ₂) = ${qf(L,3)} µm.`};}},
 {make(){const N=qr(20,90)/10,w=N*0.6328/2;return{q:`Calcula: el desplazamiento de un punto en el que se cuentan N = ${qf(N,2)} franjas, para λ = 632,8 nm (en µm).`,a:w,u:"µm",tol:0.02,e:`w = N·λ/2 = ${qf(w,3)} µm.`};}},
 {q:"Mide en la aplicación: con θ<sub>R</sub> = 25°, cociente 1 : 1 y 15 s, el orden 1 contiene aproximadamente…",o:["el 30–34 % de la luz","el 5 %","el 80 %"],a:0,e:"Está cerca del máximo del 33,9 % de un holograma delgado de fase."},
 {q:"Mide en la aplicación: en la interferometría, las franjas de la barra están más juntas…",o:["hacia el extremo libre","hacia el empotramiento","igual en todas partes"],a:0,e:"La pendiente de la flecha w(x) crece hacia el extremo libre."}
];
