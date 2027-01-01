// Preguntas del cuestionario para el laboratorio de la rueda de Maxwell (español).
const QUIZ=[
 {q:"¿Por qué la rueda de Maxwell baja mucho más despacio que un cuerpo en caída libre?",o:["casi toda la energía potencial se convierte en energía de rotación","los hilos tiran de ella hacia arriba con una fuerza casi igual al peso, sin relación con la rotación","el aire la frena mucho"],a:0,
  e:"a = g/(1 + I/(mr²)); una razón I/(mr²) del orden de 100 significa que la energía de rotación es cien veces la de traslación."},
 {q:"¿Qué magnitud hay que medir con más precisión para obtener un buen momento de inercia?",o:["el radio del eje (más la mitad del grosor del hilo)","la masa de la rueda","la altura de partida"],a:0,
  e:"I = mr²(g/a − 1): el error relativo de I contiene el doble del error relativo de r, y r mide solo unos milímetros."},
 {q:"Predice y luego comprueba: cambias el disco de acero por el de aluminio de las mismas dimensiones (casi tres veces más ligero). ¿Qué pasa con el tiempo de bajada?",o:["sigue casi igual","se reduce casi tres veces","aumenta casi tres veces"],a:0,
  e:"La aceleración solo depende de la razón I/(mr²), es decir, de cómo está distribuida la masa. El disco de aluminio llega unos pocos por ciento antes, porque el eje de acero representa una parte mayor de la masa del conjunto."},
 {q:"Predice y luego comprueba: con la misma rueda usas el eje de 5 mm en lugar del de 3 mm. La rueda baja…",o:["más deprisa","más despacio","igual"],a:0,
  e:"La razón I/(mr²) disminuye cuando r aumenta, así que la aceleración aumenta."},
 {q:"Mide en la aplicación: con el disco de acero y el eje de 4 mm, ¿cuánto vale la razón entre las aceleraciones obtenidas por los dos caminos, (la mitad de la pendiente de v² frente a h + d/2)/(el doble de la pendiente de h(t²))?",a:1,u:"",tol:0.03,
  e:"Los dos caminos dan la misma aceleración: la razón es 1 dentro de las incertidumbres."},
 {q:"Mide en la aplicación: para una rueda, ¿cuánto vale la razón H₁/H₀ con H₀ = 300 mm dividida por la misma razón con H₀ = 700 mm?",a:1,u:"",tol:0.05,
  e:"La fracción de energía perdida no depende de la altura: la razón es 1, con desviaciones de 1–3 % de una bajada a otra."},
 {make(){const h=qr(30,70)/100,t=qr(25,50)/10,a=2*h/t/t;return{q:`Calcula: la rueda baja ${qf(h)} m desde el reposo en ${qf(t)} s. ¿Cuál es la aceleración?`,a,u:"m/s²",tol:0.01,e:`a = 2h/t² = ${qf(a,3)} m/s².`};}},
 {make(){const m=qr(300,1100)/1000,r=qr(30,55)/10,a=qr(40,140)/1000,I=m*(r/1000)**2*(9.81/a-1);return{q:`Calcula: una rueda de ${qf(m)} kg baja con a = ${qf(a)} m/s² sobre un eje de radio efectivo r = ${qf(r)} mm. ¿Cuál es su momento de inercia, en kg·m² (g = 9,81 m/s²)?`,a:I,u:"kg·m²",tol:0.01,e:`I = mr²(g/a − 1) = ${qf(I,3)} kg·m².`};}}
];
