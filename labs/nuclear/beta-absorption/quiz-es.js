// Preguntas del cuestionario para la absorción de la radiación beta (español).
const QUIZ=[
 {q:"¿Por qué los electrones beta tienen un espectro continuo de energías?",o:["la energía se reparte entre el electrón y el antineutrino","los electrones pierden energía en la fuente","el núcleo emite varios electrones a la vez"],a:0,e:"La desintegración beta tiene tres productos; el electrón recibe una parte variable de la energía."},
 {q:"¿Qué representa la meseta que queda más allá del alcance máximo?",o:["fotones de frenado y rayos X, más el fondo","electrones muy rápidos","partículas alfa"],a:0,e:"Los fotones son mucho más penetrantes que los electrones y atraviesan todos los absorbentes."},
 {q:"Predice y luego comprueba: ¿qué fuente necesita más aluminio para ser detenida?",o:["Sr-90/Y-90","Tl-204","las dos igual"],a:0,e:"El Y-90 tiene E<sub>max</sub> = 2,28 MeV, tres veces más que el Tl-204."},
 {q:"Predice y luego comprueba: al pasar la fuente del estante 1 al estante 2, la pendiente de la recta ln n(x)…",o:["permanece prácticamente igual","se duplica","se reduce a la mitad"],a:0,e:"Cambia el ángulo sólido, y con él n₀, pero no el coeficiente de atenuación."},
 {q:"Mide en la aplicación: con la fuente de Tl-204 en el estante 1, ¿cuántas veces disminuye la tasa de recuento al poner el absorbente de 54 mg/cm²? (aproximadamente)",a:3.35,u:"",tol:0.15,e:"exp(μ·x) con μ ≈ 23 cm²/g y x = 0,054 g/cm² da unas 3,4, incluida la desviación respecto a la exponencial."},
 {q:"Mide en la aplicación: ¿qué espesor de aluminio (mm) tiene el absorbente de 270 mg/cm²?",a:1,u:"mm",tol:0.03,e:"270 mg/cm² dividido por 2,70 g/cm³ es 1 mm."},
 {make(){const E=qr(9,25)/10,R=(0.542*E-0.133)*1000;return{q:`Calcula: el alcance máximo en aluminio de la radiación beta con E<sub>max</sub> = ${qf(E,2)} MeV (en mg/cm²).`,a:R,u:"mg/cm²",tol:0.01,e:`R (mg/cm²) = 1000 × (0,542·E − 0,133) = ${qf(R,4)} mg/cm².`};}},
 {make(){const m=qr(5,30),x=qr(20,200,10),T=Math.exp(-m*x/1000);return{q:`Calcula: ¿qué fracción de los electrones atraviesa un absorbente de ${x} mg/cm², si μ = ${m} cm²/g?`,a:T,u:"",tol:0.02,e:`exp(−μ·x) = exp(−${qf(m*x/1000,3)}) = ${qf(T,3)}.`};}}
];
