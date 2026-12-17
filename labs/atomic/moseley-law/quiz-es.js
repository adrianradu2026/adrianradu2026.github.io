// Preguntas del cuestionario para el laboratorio de la ley de Moseley (español).
const QUIZ=[
 {q:"La línea Kα se emite cuando…",o:["un electrón de la capa L ocupa una vacante de la capa K", "un electrón de la capa K abandona el átomo por completo", "el núcleo excitado del átomo emite un fotón gamma"],a:0,
  e:"El fotón excitador arranca un electrón K; la transición L → K da Kα, y M → K da Kβ, de mayor energía."},
 {q:"Según la ley de Moseley, para las líneas Kα de distintos elementos…",o:["√E es una función lineal del número atómico Z", "E es directamente proporcional al número atómico Z", "E no depende del número atómico Z"],a:0,
  e:"E = (3/4)hcR(Z − σ)², con σ ≈ 1: el otro electrón K apantalla una unidad de carga nuclear."},
 {q:"Predice y luego comprueba: al pasar del cobre al molibdeno, el pico Kα se desplaza…",o:["hacia canales más altos (mayor energía)", "hacia canales más bajos (menor energía)", "a ningún sitio: solo cambia su altura"],a:0,
  e:"De Z = 29 a Z = 42 la energía sube de 8,05 keV a 17,44 keV."},
 {q:"Predice y luego comprueba: la misma muestra con el centelleador NaI(Tl) en lugar del detector semiconductor. Los picos…",o:["son mucho más anchos, y Kα y Kβ ya no se separan", "son más estrechos, y Kα y Kβ se separan mejor", "desaparecen, porque el centelleador no detecta rayos X"],a:0,
  e:"El centelleador es más sensible, pero su resolución en energía es mucho peor."},
 {q:`Mide en la aplicación: muestra de cobre, detector semiconductor (tras la calibración en energía). ¿Cuál es la energía de la línea Kα?`,a:8.05,u:"keV",tol:0.04,e:`E(Kα, Cu) = 8,05 keV (se acepta un 4%).`},
 {q:`Mide en la aplicación: muestra de molibdeno. ¿Cuál es la energía de la línea Kα?`,a:17.44,u:"keV",tol:0.04,e:`E(Kα, Mo) = 17,44 keV (se acepta un 4%).`},
 {make(){const Z=qr(20,50),a=0.010204*(Z-1)**2;return{q:`Calcula: con la ley de Moseley E = 10,204 eV·(Z − 1)², ¿cuál es la energía Kα del elemento con Z = ${Z}?`,a,u:"keV",tol:0.01,e:`E = ${qf(a,4)} keV.`};}},
 {make(){const Z=qr(22,50),E=Math.round(0.010204*(Z-1)**2*100)/100,a=1+Math.sqrt(E/0.010204);return{q:`Calcula: una muestra desconocida tiene su línea Kα en ${qf(E,4)} keV. ¿Cuál es su número atómico, según la ley de Moseley E = 10,204 eV·(Z − 1)²?`,a,u:"",abs:0.3,e:`Z = 1 + √(E/10,204 eV) = ${Math.round(a)}.`};}}
];
