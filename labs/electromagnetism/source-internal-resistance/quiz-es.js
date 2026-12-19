// Preguntas del cuestionario para la fuente real de tensión (español).
const QUIZ=[
 {q:"¿Qué representa la pendiente de la recta U(I) de una fuente real?",o:["la resistencia interna, cambiada de signo","la fuerza electromotriz","la resistencia de carga"],a:0,e:"U = E − rI."},
 {q:"¿Con qué resistencia de carga da la fuente la potencia máxima?",o:["R = r","R = 0","R muy grande"],a:0,e:"P_max = E²/(4r) con R = r."},
 {q:"Predice y luego comprueba: para el acumulador de plomo, el montaje con el voltímetro después del amperímetro da una resistencia interna…",o:["mucho mayor que la real","igual a la real","negativa"],a:0,e:"Se mide r + R_A, y R_A es mayor que r."},
 {q:"Predice y luego comprueba: una pila descargada, con K abierto, indica una tensión…",o:["casi normal","casi nula","el doble"],a:0,e:"E baja poco; r aumenta mucho."},
 {q:"Mide en la aplicación: ¿cuánto vale aproximadamente el rendimiento de la fuente cuando la potencia en el reóstato es máxima?",a:50,u:"%",abs:5,e:"Con R = r, η = R/(R + r) = 50 %."},
 {q:"Mide en la aplicación: ¿cuántas veces mayor es la resistencia interna de la pila alcalina descargada que la de la nueva? (aproximadamente)",a:7,u:"",abs:2.5,e:"Unos 1,1 Ω frente a 0,16 Ω."},
 {make(){const E=qr(140,160)/100,r=qr(5,40)/100,R=qr(2,10),I=E/(R+r),U=I*R;return{q:`Calcula: una fuente con E = ${qf(E,3)} V y r = ${qf(r,2)} Ω alimenta una resistencia de ${R} Ω. ¿Cuánto vale la tensión en bornes?`,a:U,u:"V",tol:0.01,e:`U = E·R/(R + r) = ${qf(U,4)} V.`};}},
 {make(){const E=qr(15,60)/10,r=qr(1,8),P=E*E/(4*r);return{q:`Calcula: la potencia máxima que puede dar a una carga una fuente con E = ${qf(E,2)} V y r = ${r} Ω.`,a:P,u:"W",tol:0.02,e:`P_max = E²/(4r) = ${qf(P,3)} W.`};}}
];
