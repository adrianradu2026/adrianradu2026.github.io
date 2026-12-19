// Preguntas del cuestionario para la fotoelasticidad (español).
const QUIZ=[
 {q:"¿Qué tienen en común los puntos de una franja isocromática?",o:["la misma diferencia de tensiones principales","la misma dirección de las tensiones principales","la misma tensión normal"],a:0,e:"El orden de franja es N = (σ₁ − σ₂)·t/f<sub>σ</sub>."},
 {q:"¿Por qué con luz blanca solo la franja de orden cero es negra?",o:["para N = 0 el desfase es nulo en todas las longitudes de onda","la luz blanca es más débil","el filtro detiene las demás franjas"],a:0,e:"Para N ≠ 0 la extinción solo se cumple para algunas longitudes de onda, así que queda un color."},
 {q:"Predice y luego comprueba: en la viga flexionada, las franjas son…",o:["rectas paralelas al eje de la viga, equidistantes","círculos concéntricos","rectas verticales"],a:0,e:"La tensión crece linealmente con la distancia al eje neutro."},
 {q:"Predice y luego comprueba: en el borde del agujero, en los puntos (0; ±5) del eje de tracción, el orden de franja es, respecto al de (5; 0)…",o:["tres veces menor","igual","tres veces mayor"],a:0,e:"Allí la tensión tangencial es −σ₀, frente a 3·σ₀ en los puntos laterales."},
 {make(){const F=qr(300,900,50),fs=qr(95,125)/10,N=8*F/(Math.PI*50*fs);return{q:`Calcula: el orden de franja en el centro de un disco de D = 50 mm comprimido con F = ${F} N, si f<sub>σ</sub> = ${qf(fs,3)} N/mm.`,a:N,u:"",tol:0.02,e:`N = 8·F/(π·D·f<sub>σ</sub>) = ${qf(N,3)}.`};}},
 {make(){const F=qr(400,1000,50),s0=F/250;return{q:`Calcula: la tensión máxima en el borde del agujero para una placa de w = 50 mm y t = 5 mm, traccionada con F = ${F} N (en MPa).`,a:3*s0,u:"MPa",tol:0.02,e:`σ<sub>máx</sub> = 3·F/(w·t) = ${qf(3*s0,3)} MPa.`};}},
 {q:"Mide en la aplicación: a 1000 N, en el borde de la viga, el orden de franja está entre…",o:["8 y 11","1 y 2","25 y 30"],a:0,e:"N = 3·F·a/(h²·f<sub>σ</sub>) = 104/f<sub>σ</sub>."},
 {q:"Mide en la aplicación: sin carga (F = 0), con luz de sodio, el modelo se ve…",o:["completamente oscuro","completamente brillante","con franjas"],a:0,e:"El polariscopio está ajustado en campo oscuro y N = 0 en todas partes."}
];
