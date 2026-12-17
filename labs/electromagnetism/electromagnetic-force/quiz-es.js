// Preguntas del cuestionario para el laboratorio de la fuerza electromagnética (español).
const BM=i=>0.075*1.6*Math.tanh(i/1.6);   // field of the electromagnet (T) vs its current (A), as in the app
const QUIZ=[
 {q:"La fuerza sobre un conductor rectilíneo de longitud l por el que circula la corriente I, perpendicular a un campo uniforme B, es…",o:["F = BIl, perpendicular tanto al conductor como al campo", "F = BI/l, perpendicular tanto al conductor como al campo", "F = BIl, dirigida a lo largo de las líneas de campo"],a:0,
  e:"dF = I dl × B: la fuerza es perpendicular a la corriente y al campo, y se invierte con la corriente."},
 {q:"¿Por qué los lados verticales de la espira no afectan a la balanza?",o:["las fuerzas sobre ellos son horizontales, iguales y opuestas", "por ellos no circula corriente, solo por el lado inferior", "el campo es nulo en todas partes fuera del entrehierro"],a:0,
  e:"Las corrientes en los dos lados verticales son opuestas, así que sus fuerzas se cancelan; solo el lado horizontal inferior, en el entrehierro, da una fuerza vertical."},
 {q:"Predice y luego comprueba: inviertes la corriente de la espira. La lectura de la balanza…",o:["cambia en la misma cantidad en sentido contrario", "no cambia: la fuerza depende solo del campo", "se duplica, porque las dos fuerzas se suman"],a:0,
  e:"La fuerza se invierte con la corriente: m − m₀ cambia de signo."},
 {q:"Predice y luego comprueba: la espira de 4 cm con dos vueltas, comparada con la de 4 cm de una vuelta, con la misma corriente da una fuerza…",o:["el doble", "igual", "cuatro veces mayor"],a:0,
  e:"Cada vuelta contribuye con BIl: F = nBIl."},
 {make(){const a=BM(1)*5*0.04/9.81*1000;return{q:`Mide en la aplicación: corriente del electroimán 1 A, espira con l = 4 cm (una vuelta), I = 5,00 A. ¿Cuál es la variación de la lectura de la balanza |m − m₀|?`,a,u:"g",tol:0.07,e:`B ≈ 67 mT, F = BIl ≈ 13 mN, |Δm| = F/g ≈ ${qf(a,3)} g (se acepta un 7%: la constante del electroimán varía unos pocos por ciento).`};}},
 {q:`Mide en la aplicación: mismo campo y misma corriente; ¿cuál es el cociente entre |m − m₀| para la espira de 8 cm y para la de 2 cm?`,a:4,u:"",tol:0.05,e:`F ∝ l: el cociente es 4 (se acepta un 5%).`},
 {make(){const B=qr(20,150),I=qr(5,50)/10,l=[1,2,4,8][qr(0,3)],a=B*1e-3*I*l/100*1000;return{q:`Calcula: B = ${B} mT, I = ${qf(I)} A, l = ${l} cm (una vuelta). ¿Cuánto vale la fuerza?`,a,u:"mN",tol:0.01,e:`F = BIl = ${qf(a,3)} mN.`};}},
 {make(){const I=qr(10,50)/10,l=[2,4,8][qr(0,2)],dm=qr(30,300)/100,a=dm*1e-3*9.81/(I*l/100)*1000;return{q:`Calcula: una espira de una vuelta con l = ${l} cm por la que circula I = ${qf(I)} A cambia la lectura de la balanza en ${qf(dm)} g. ¿Cuánto vale B? (g = 9,81 m/s²)`,a,u:"mT",tol:0.01,e:`B = Δm·g/(Il) = ${qf(a,3)} mT.`};}}
];
