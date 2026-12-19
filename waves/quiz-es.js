// Preguntas del cuestionario para la aplicación de ondas mecánicas (español).
const QUIZ=[
 {q:"¿Cómo vuelve un pulso reflejado en el extremo fijo de una cuerda?",o:["invertido","sin invertir","no vuelve"],a:0,
  e:"El desplazamiento del extremo fijo debe seguir siendo nulo, así que el pulso reflejado anula allí al incidente."},
 {q:"¿Qué es la velocidad de grupo?",o:["la velocidad de la envolvente de un paquete de ondas, dω/dk","la velocidad de una cresta, ω/k","la velocidad de las partículas del medio"],a:0,
  e:"La energía y la información viajan con la velocidad de grupo."},
 {q:"Predice y luego comprueba: un pulso pasa de una cuerda a otra 4 veces más pesada. El pulso reflejado es…",o:["invertido, con un tercio de la amplitud","sin invertir, con un tercio de la amplitud","invertido, con la misma amplitud"],a:0,
  e:"c₂ = c₁/2, así que R = (c₂ − c₁)/(c₂ + c₁) = −1/3."},
 {q:"Predice y luego comprueba: en agua profunda, las crestas de un grupo de olas…",o:["aparecen detrás del grupo y lo adelantan","permanecen en su sitio dentro del grupo","aparecen delante y se quedan atrás"],a:0,
  e:"La velocidad de fase es el doble de la velocidad de grupo."},
 {q:`Lee en la aplicación: la frecuencia fundamental de la cuerda con ambos extremos fijos, con una tensión de 100 N.`,a:50,u:"Hz",tol:0.01,e:`c = √(100/0,01) = 100 m/s, f₁ = c/2L = 50 Hz.`},
 {q:`Lee en la aplicación: el ángulo de Mach para M = 2.`,a:30,u:"°",tol:0.01,e:`sin θ = 1/2, así que θ = 30°.`},
 {make(){const T=qr(20,200,10),mu=qr(2,20),c=Math.sqrt(T/(mu/1000));return{q:`Calcula: la velocidad de las ondas en una cuerda con tensión de ${T} N y masa de ${mu} g/m.`,a:c,u:"m/s",tol:0.01,e:`c = √(T/μ) = ${qf(c)} m/s.`};}},
 {make(){const f=qr(200,1000,50),v=qr(10,60),c=340,fp=f*c/(c-v);return{q:`Calcula: una sirena de ${f} Hz se acerca a ${v} m/s a un observador en reposo (c = 340 m/s). ¿Qué frecuencia oye este?`,a:fp,u:"Hz",tol:0.005,e:`f′ = f·c/(c − v) = ${qf(fp)} Hz.`};}}
];
