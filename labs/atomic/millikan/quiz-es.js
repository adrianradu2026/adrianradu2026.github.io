// Preguntas del cuestionario para el laboratorio del experimento de Millikan (español).
const QMK=18*Math.PI*5e-3*Math.pow(1e-3,1.5)*Math.sqrt(Math.pow(1.81e-5,3)/(2*873.8*9.81));   // K = 5.26e-15 C·V·s^1.5
const QUIZ=[
 {q:"El experimento de Millikan muestra que la carga eléctrica está cuantizada porque…",o:["las cargas de todas las gotas son múltiplos enteros del mismo valor", "todas las gotas llevan exactamente la misma carga, sea cual sea su tamaño", "todas las gotas caen a la misma velocidad cuando no hay tensión"],a:0,
  e:"q = ne, con n = 1, 2, 3…; ninguna gota lleva una fracción de e."},
 {q:"¿Por qué una gota cae a velocidad constante casi de inmediato?",o:["el rozamiento con el aire, proporcional a la velocidad, equilibra su peso aparente", "es tan pequeña que su peso es prácticamente nulo", "la retiene el campo eléctrico entre las placas"],a:0,
  e:"Stokes: 6πηrv = (4/3)πr³(ρ − ρ<sub>a</sub>)g, así que la velocidad de caída da el radio de la gota."},
 {q:"Predice y luego comprueba: misma gota, misma polaridad, tensión duplicada. La velocidad de subida…",o:["aumenta más del doble", "se duplica exactamente", "aumenta menos del doble"],a:0,
  e:"v↑ ∝ |q|U/d − (ρ − ρ<sub>a</sub>)Vg: el peso aparente se resta de una fuerza eléctrica que se ha duplicado."},
 {q:"Predice y luego comprueba: cambias la carga de la gota con la fuente ionizante. Su tiempo de caída sin tensión…",o:["no cambia cuando la carga cambia", "se duplica cuando la carga se duplica", "se reduce a la mitad cuando la carga se duplica"],a:0,
  e:"Sin campo solo actúan el peso, el empuje y el rozamiento; solo cambia el tiempo de subida, en escalones que corresponden a cargas elementales enteras."},
 {q:`Mide en la aplicación: a partir de las cargas de varias gotas, ¿qué carga elemental obtienes?`,a:1.602,u:"× 10⁻¹⁹ C",tol:0.06,e:`e ≈ 1,60 × 10⁻¹⁹ C (se acepta un 6%).`},
 {q:`Mide en la aplicación: mide la carga q de una gota y divídela entre 1,602 × 10⁻¹⁹ C. ¿A qué distancia queda el cociente del entero más próximo? (escribe la diferencia en valor absoluto)`,a:0,u:"",abs:0.3,e:`Idealmente cero: q = ne. Se aceptan diferencias de hasta unos 0,3, porque el movimiento browniano perturba el cronometraje.`},
 {make(){const td=qr(150,400)/10,tu=qr(80,400)/10,unitVoltage=QMK*(1/td+1/tu)/(1.602176634e-19*Math.sqrt(td));
  const n=qr(Math.max(1,Math.ceil(unitVoltage/600)),Math.min(5,Math.floor(unitVoltage/100)));
  const U=Math.round(unitVoltage/n),a=QMK*(1/td+1/tu)/(U*Math.sqrt(td))/1e-19;return{q:`Calcula: una gota cae 1 mm en ${qf(td)} s sin tensión y sube 1 mm en ${qf(tu)} s con U = ${U} V. ¿Cuál es su carga? Usa q = K(1/t↓ + 1/t↑)/(U√t↓), con K = 5,26 × 10⁻¹⁵ C·V·s<sup>3/2</sup>.`,a,u:"× 10⁻¹⁹ C",tol:0.015,e:`q = ${qf(a,3)} × 10⁻¹⁹ C, es decir, aproximadamente ${Math.round(a/1.602)} cargas elementales.`};}},
 {make(){const td=qr(150,400)/10,a=Math.sqrt(9*1.81e-5*(1e-3/td)/(2*873.8*9.81))*1e6;return{q:`Calcula: una gota cae 1,00 mm en ${qf(td)} s. ¿Cuál es su radio? (η = 1,81 × 10⁻⁵ Pa·s, ρ = 873,8 kg/m³ tras la corrección de empuje, g = 9,81 m/s²)`,a,u:"µm",tol:0.01,e:`r = √(9ηv/(2ρg)) = ${qf(a,3)} µm.`};}}
];
