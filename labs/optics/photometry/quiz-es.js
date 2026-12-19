// Preguntas del cuestionario para el laboratorio de fotometría (español).
const QUIZ=[
 {q:"Para una fuente puntual, cuando la distancia se duplica, la iluminancia…",o:["se hace 4 veces menor", "se hace 2 veces menor", "no cambia en absoluto"],a:0,
  e:"El mismo flujo se reparte sobre una esfera cuya área crece como r²: E = I/r²."},
 {q:"En una gráfica log–log de E frente a r para una fuente puntual, la recta tiene pendiente…",o:["−2", "−1", "+2"],a:0,
  e:"lg E = lg I − 2 lg r; la ordenada en el origen da la intensidad luminosa I."},
 {q:"Predice y luego comprueba: con el panel difusor extenso, a distancias cortas la iluminancia crece…",o:["más lentamente que 1/r²", "más rápido que 1/r²", "exactamente como 1/r²"],a:0,
  e:"Para un disco de radio a, E = I/(r² + a²): la ley 1/r² solo se cumple para r ≫ a."},
 {q:"Predice y luego comprueba: giras el luxómetro 60° respecto a la dirección de la fuente. La iluminancia…",o:["se reduce a la mitad", "cae a cero", "no cambia"],a:0,
  e:"Ley de Lambert: E = I cos θ/r², y cos 60° = 0,5."},
 {"q": "Mida la iluminancia de la bombilla pequeña a 50 cm y a 100 cm, con el detector orientado hacia la fuente. Tras restar el fondo, ¿qué cociente E(50 cm)/E(100 cm) obtiene?", "a": 4, "u": "", "tol": 0.06, "e": "La ley de la inversa del cuadrado da (100/50)² = 4. El factor de calibración se cancela en el cociente."},
 {q:`Mide en la aplicación: bombilla pequeña, luxómetro a distancia fija, girado 60°. ¿Cuánto vale E(60°)/E(0°) (fondo restado)?`,a:0.5,u:"",abs:0.03,e:`cos 60° = 0,5 (se acepta ±0,03).`},
 {make(){const I=qr(20,200),r=qr(20,150),t=qr(0,8)*10,a=I*Math.cos(t*Math.PI/180)/(r/100)**2;return{q:`Calcula: una fuente puntual de ${I} cd, una superficie a r = ${r} cm, inclinada θ = ${t}° respecto a los rayos. ¿Cuál es la iluminancia?`,a,u:"lx",tol:0.01,e:`E = I cos θ/r² = ${qf(a,3)} lx.`};}},
 {make(){const A=qr(2,10),r=qr(10,60),a=(1-r*r/(r*r+A*A))*100;return{q:`Calcula: un disco luminoso de radio a = ${A} cm, observado en su eje a r = ${r} cm. ¿En qué porcentaje es E menor que el valor de una fuente puntual I/r²?`,a,u:"%",tol:0.01,e:`E = I/(r² + a²), así que el déficit relativo es a²/(r² + a²) = ${qf(a,3)}%.`};}}
];
