// Preguntas del cuestionario para las microondas (español).
const QUIZ=[
 {q:"¿Qué componente del campo eléctrico atraviesa una rejilla de alambres paralelos?",o:["la perpendicular a los alambres","la paralela a los alambres","las dos por igual"],a:0,e:"La componente paralela induce corrientes en los alambres y se refleja."},
 {q:"¿A qué distancia están dos nodos vecinos de una onda estacionaria?",o:["λ/2","λ","λ/4"],a:0,e:"Los nodos se repiten cada media longitud de onda."},
 {q:"Predice y luego comprueba: con el receptor girado 90° y sin rejilla, la señal es…",o:["prácticamente nula","máxima","la mitad del máximo"],a:0,e:"Ley de Malus: cos² 90° = 0."},
 {q:"Predice y luego comprueba: con el receptor a 90°, una rejilla con los alambres a 45° entre emisor y receptor…",o:["hace reaparecer la señal","no cambia nada","duplica la señal inicial"],a:0,e:"La rejilla proyecta el campo sobre una dirección inclinada, que tiene una componente en la dirección del receptor."},
 {q:"Mide en la aplicación: ¿cuál es la longitud de onda (mm)? (aproximadamente)",a:28.5,u:"mm",tol:0.03,e:"λ = c/f ≈ 3·10⁸/10,5·10⁹ m ≈ 28,5 mm."},
 {q:"Mide en la aplicación: ¿con qué ángulo θ aparece el primer máximo de Bragg para la orientación (110)? (grados, aproximadamente)",a:30,u:"°",abs:4,e:"sen θ = λ/(2d), con d = a/√2 ≈ 2,8 cm."},
 {make(){const f=qr(80,120)/10,l=299.79/f;return{q:`Calcula: la longitud de onda en el vacío de una microonda de frecuencia ${qf(f,3)} GHz (en mm).`,a:l,u:"mm",tol:0.01,e:`λ = c/f = ${qf(l,4)} mm.`};}},
 {make(){const d=qr(30,50)/10,l=qr(27,32)/10,t=Math.asin(l/(2*d))*180/Math.PI;return{q:`Calcula: planos cristalinos separados d = ${qf(d,2)} cm, λ = ${qf(l,2)} cm. ¿Con qué ángulo θ (respecto a los planos) aparece el máximo de Bragg de primer orden (grados)?`,a:t,u:"°",tol:0.02,e:`sen θ = λ/(2d); θ = ${qf(t,3)}°.`};}}
];
