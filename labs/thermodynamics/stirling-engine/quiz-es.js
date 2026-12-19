// Preguntas del cuestionario del laboratorio del motor Stirling (español).
const QUIZ=[
 {q:"¿Qué representa el área del bucle p–V del motor?",o:["el trabajo realizado por el gas en un ciclo","el calor recibido por el gas en un ciclo","la energía interna del gas"],a:0,
  e:"W = ∮p dV. La energía interna vuelve al mismo valor tras un ciclo, así que el trabajo neto es la diferencia de los calores intercambiados."},
 {q:"¿Por qué el rendimiento del motor de demostración está muy por debajo del límite de Carnot?",o:["pérdidas de calor al aire, conducción, regeneración e intercambio de calor imperfectos, rozamientos","porque el gas no es ideal","porque el límite de Carnot solo se aplica a las máquinas de vapor"],a:0,
  e:"Solo un ciclo reversible alcanza el límite de Carnot; todo proceso irreversible lo reduce."},
 {q:"Predice y luego comprueba: aprietas poco a poco el freno de Prony. La potencia al freno…",o:["aumenta, alcanza un máximo y luego disminuye cuando el motor se frena mucho","aumenta sin parar hasta que el motor se detiene","disminuye desde el principio"],a:0,
  e:"P = 2πf·F·r: con fuerza pequeña f es grande pero F pequeña; con fuerza grande F es grande pero f tiende a cero."},
 {q:"Predice y luego comprueba: en régimen de frigorífico, con el calentador de la cabeza apagado, la temperatura de la cabeza…",o:["baja por debajo de la temperatura ambiente","se queda en la temperatura ambiente","sube"],a:0,
  e:"Accionada desde fuera, la máquina bombea calor de la cabeza al agua de refrigeración."},
 {q:`Mide en la aplicación: con 200 W de calefacción, sin freno, en régimen estacionario, ¿qué trabajo por ciclo obtienes del área del bucle?`,a:0.78,u:"J",tol:0.3,e:`El área del bucle es del orden de 30 cuadrados de 25 mJ, es decir, unos 0,75 J; depende de la temperatura de la cabeza y de la velocidad.`},
 {q:`Mide en la aplicación: ¿qué rendimiento de Carnot η<sub>C</sub> corresponde a las temperaturas con 200 W de calefacción?`,a:45,u:"%",tol:0.15,e:`η<sub>C</sub> = 1 − T<sub>c</sub>/T<sub>h</sub>, con T<sub>h</sub> ≈ 530 K y T<sub>c</sub> ≈ 294 K: alrededor del 45 %.`},
 {make(){const f=qr(50,110)/10,F=qr(30,150)/100,a=2*Math.PI*f*F*0.05;return{q:`Calcula: el motor gira a ${qf(f)} Hz y el dinamómetro del freno, con un brazo de 5,0 cm, marca ${qf(F)} N. ¿Cuál es la potencia al freno?`,a,u:"W",tol:0.01,e:`P = 2πf·F·r = ${qf(a,3)} W.`};}},
 {make(){const Th=qr(450,650),Tc=qr(285,305),a=100*(1-Tc/Th);return{q:`Calcula: la cabeza está a ${qf(Th-273.15,5)} °C y la zona refrigerada a ${qf(Tc-273.15,5)} °C. ¿Cuál es el rendimiento de Carnot?`,a,u:"%",tol:0.01,e:`η<sub>C</sub> = 1 − T<sub>c</sub>/T<sub>h</sub> = 1 − ${Tc}/${Th} = ${qf(a,3)} %.`};}}
];
