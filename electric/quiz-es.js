// Preguntas del cuestionario para la aplicación de dos cargas puntuales (español).
const KE=8.9875517923e9;
const QUIZ=[
 {q:'En un medio de permitividad relativa ε<sub>r</sub>, el campo de una carga puntual, comparado con el vacío, es…',o:['ε<sub>r</sub> veces menor','ε<sub>r</sub> veces mayor','el mismo; solo cambia el potencial'],a:0,
  e:'El medio polarizado apantalla en parte la carga: E = q/(4πε<sub>0</sub>ε<sub>r</sub>r²). También el potencial y la fuerza entre las cargas se dividen entre ε<sub>r</sub>.'},
 {q:'En cada punto, las líneas de campo y las curvas equipotenciales son…',o:['perpendiculares entre sí','paralelas entre sí','a 45° entre sí'],a:0,
  e:'Al moverse a lo largo de una equipotencial, V no cambia, así que el campo no realiza trabajo: E es perpendicular al desplazamiento. Por eso las líneas de campo cortan las equipotenciales en ángulo recto.'},
 {q:'Predice y luego comprueba (arrastra P entre las cargas): dos cargas positivas iguales; en el punto medio entre ellas…',o:['E = 0, pero V ≠ 0','V = 0, pero E ≠ 0','tanto E como V son nulos'],a:0,
  e:'Los dos campos son iguales y opuestos, así que se anulan; los potenciales son escalares del mismo signo y se suman: V = 2kq/(ε<sub>r</sub> d/2).'},
 {q:'Predice y luego comprueba: cargas +q y −q (usa los botones ±). En la mediatriz del segmento que las une…',o:['V = 0 en todas partes, mientras que E ≠ 0 y es paralelo al eje','E = 0 en todas partes, mientras que V ≠ 0 y es constante','tanto E como V son nulos en toda la mediatriz'],a:0,
  e:'Cada punto de la mediatriz está a la misma distancia de +q y de −q, así que los potenciales se anulan. Los campos no se anulan: sus componentes a lo largo de la mediatriz se anulan y las componentes según Ox (de + hacia −) se suman.'},
 {q:'Mide en la aplicación: q<sub>1</sub> = q<sub>2</sub> = +1 nC, d = 10 cm, ε<sub>r</sub> = 1, P en x<sub>P</sub> = 0, y<sub>P</sub> = 5 cm. ¿Cuánto vale |E| en P?',a:2*KE*1e-9/0.005*Math.SQRT1_2,u:'V/m',tol:0.01,
  e:'Cada carga está a r = 5√2 cm y produce kq/r² ≈ 1798 V/m, a 45° del eje; las componentes según Ox se anulan y las componentes según Oy se suman: |E| ≈ 2542 V/m (se acepta un 1%).'},
 {q:'Mide en la aplicación, con la misma configuración (q<sub>1</sub> = q<sub>2</sub> = +1 nC, d = 10 cm, ε<sub>r</sub> = 1, P en (0, 5 cm)): ¿cuánto vale el potencial V en P?',a:2*KE*1e-9/(0.05*Math.SQRT2),u:'V',tol:0.01,
  e:'V = 2kq/r = 2 × 8,988 × 10⁹ × 10⁻⁹ / 0,0707 ≈ 254,2 V (se acepta un 1%).'},
 {make(){const q1=qr(1,9),q2=qr(1,9),d=qr(2,20),er=[1,2,4,10,25,80][qr(0,5)],F=KE*q1*q2*1e-18/(er*(d/100)**2);return{q:`Calcula: q<sub>1</sub> = ${q1} nC y q<sub>2</sub> = ${q2} nC están a d = ${d} cm una de otra, en un medio con ε<sub>r</sub> = ${er}. ¿Cuál es el módulo de la fuerza entre ellas, en µN?`,a:F*1e6,u:'µN',tol:0.01,
  e:`F = q<sub>1</sub>q<sub>2</sub>/(4πε<sub>0</sub>ε<sub>r</sub>d²) = ${qf(F*1e6)} µN.`};}},
 {make(){const q=qr(1,9),d=qr(2,20),er=[1,2,4,10,25,80][qr(0,5)],E=8*KE*q*1e-9/(er*(d/100)**2);return{q:`Calcula: las cargas +${q} nC y −${q} nC están a d = ${d} cm una de otra, en un medio con ε<sub>r</sub> = ${er}. ¿Cuánto vale el campo en el punto medio entre ellas?`,a:E,u:'V/m',tol:0.01,
  e:`Ambos campos apuntan de + hacia − y se suman: E = 2 · kq/(ε<sub>r</sub>(d/2)²) = 8kq/(ε<sub>r</sub>d²) = ${qf(E)} V/m.`};}}
];
