// Preguntas del cuestionario para el laboratorio del método del magnetrón (español).
const EM=1.7588e11,MU=4e-7*Math.PI,RA=5e-3,BC=U=>Math.sqrt(8*U/EM)/RA;
const QUIZ=[
 {q:"Por encima del campo magnético crítico, la corriente de ánodo cae porque…",o:["las trayectorias de los electrones se curvan tanto que ya no llegan al ánodo", "el cátodo deja de emitir electrones cuando el campo es demasiado intenso", "los electrones pierden su energía cinética en el campo magnético"],a:0,
  e:"Con B = B<sub>c</sub> la trayectoria roza el ánodo; para B mayor los electrones regresan hacia el cátodo."},
 {q:"El campo magnético no cambia la rapidez de los electrones porque…",o:["la fuerza magnética es siempre perpendicular a la velocidad y no realiza trabajo", "el campo magnético del solenoide es demasiado débil para actuar sobre ellos", "los electrones se comportan en el vacío como si no tuvieran carga"],a:0,
  e:"Solo el campo eléctrico realiza trabajo: la rapidez a un radio dado la fija el potencial en ese punto, con o sin B."},
 {q:"Predice y luego comprueba: aumentas la tensión de ánodo. La corriente crítica del solenoide…",o:["aumenta, como √U", "disminuye", "no cambia"],a:0,
  e:"B<sub>c</sub> = √(8mU/e)/R: los electrones más rápidos necesitan un campo más intenso para dar la vuelta."},
 {q:"Predice y luego comprueba: la caída de la corriente de ánodo en el campo crítico es…",o:["pronunciada pero no brusca, redondeada por la dispersión de velocidades iniciales", "perfectamente brusca, del valor de meseta directamente a cero", "lineal, empezando en campo cero y terminando en el crítico"],a:0,
  e:"Idealmente la corriente caería a cero en B<sub>c</sub>; por eso I<sub>c</sub> se toma donde la corriente baja a la mitad de la meseta."},
 {make(){const a=BC(30)/(MU*6000);return{q:`Mide en la aplicación: U = 30 V. ¿Con qué corriente del solenoide cae la corriente de ánodo a la mitad de su valor de meseta?`,a,u:"A",tol:0.07,e:`B<sub>c</sub> = √(8mU/e)/R ≈ 7,39 mT, e I<sub>c</sub> = B<sub>c</sub>/(μ₀n) ≈ ${qf(a,3)} A (se acepta un 7%: la constante del solenoide difiere unos pocos por ciento de la nominal).`};}},
 {q:`Mide en la aplicación: ¿cuál es el cociente entre las corrientes críticas a 50 V y a 20 V?`,a:Math.sqrt(2.5),u:"",tol:0.04,e:`I<sub>c</sub> ∝ √U: el cociente es √2,5 ≈ 1,58 (se acepta un 4%).`},
 {make(){const U=qr(10,60),a=BC(U)*1000;return{q:`Calcula: radio del ánodo R = 5 mm, e/m = 1,759 × 10¹¹ C/kg. ¿Cuánto vale el campo crítico con U = ${U} V?`,a,u:"mT",tol:0.01,e:`B<sub>c</sub> = √(8U/(e/m))/R = ${qf(a,3)} mT.`};}},
 {make(){const U=qr(15,50),B=qr(60,110)/10,a=8*U/((B*1e-3)**2*RA*RA)/1e11;return{q:`Calcula: R = 5 mm; con U = ${U} V el campo crítico es ${qf(B)} mT. ¿Qué valor de e/m resulta?`,a,u:"× 10¹¹ C/kg",tol:0.01,e:`e/m = 8U/(B<sub>c</sub>²R²) = ${qf(a,3)} × 10¹¹ C/kg.`};}}
];
