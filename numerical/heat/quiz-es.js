// Preguntas del cuestionario de la aplicación sobre la ecuación del calor (español).
const QUIZ=[
 {make(){const n=qr(10,60);const dx=1/n,v=dx*dx/2;return{q:`Calcula el mayor paso de tiempo para el esquema explícito, con D = 1 y Δx = 1/${n} (condición r ≤ 1/2). Respuesta en unidades de 10⁻⁴.`,a:v*1e4,u:"",tol:0.002,e:`Δt ≤ Δx²/2 = 1/(2·${n}²) = ${qf(v*1e4)}·10⁻⁴.`};}},
 {make(){const dt=qr(1,9)/1e4,n=qr(10,40);const v=dt*n*n;return{q:`Calcula r = DΔt/Δx² para D = 1, Δt = ${qf(dt*1e4)}·10⁻⁴ y Δx = 1/${n}.`,a:v,u:"",tol:0.001,e:`r = ${qf(dt)}·${n}² = ${qf(v)}.`};}},
 {make(){const r=qr(1,9)/10;const v=1-4*r;return{q:`Calcula el factor de amplificación del esquema explícito para la onda más corta (kΔx = π) cuando r = ${qf(r)}.`,a:v,u:"",tol:0.001,e:`G = 1 − 4r = ${qf(v)}${Math.abs(v)>1?', |G| > 1: inestable.':'.'}`};}},
 {make(){const r=qr(1,20)/2;const v=1/(1+4*r);return{q:`Calcula el factor de amplificación del esquema implícito para kΔx = π cuando r = ${qf(r)}.`,a:v,u:"",tol:0.001,e:`G = 1/(1 + 4r) = ${qf(v)}.`};}},
 {make(){const k=qr(2,4);return{q:`El esquema explícito es estable para r ≤ 1/2. ¿Cuántas veces crece el número de pasos de tiempo si Δx se hace ${k} veces menor, con r fijo?`,a:k*k,u:"",tol:0.001,e:`Δt ∝ Δx², así que los pasos crecen ${k}² = ${k*k} veces.`};}},
 {q:"¿Cómo se manifiesta la inestabilidad del esquema explícito para r > 1/2?",o:["un diente de sierra: los nodos vecinos alternan y la amplitud crece","el perfil se suaviza demasiado deprisa","la temperatura se vuelve constante"],a:0,e:"La onda más corta tiene G < −1."},
 {q:"¿Por qué puede oscilar la solución de Crank–Nicolson con pasos grandes?",o:["para las ondas cortas G está cerca de −1, así que no se amortiguan","porque el esquema es inestable","porque es explícito"],a:0,e:"El esquema es estable, pero amortigua poco las ondas cortas."},
 {q:"¿Qué se conserva exactamente cuando los extremos de la barra están aislados?",o:["el calor total ∫u dx","la temperatura máxima","el gradiente en el centro"],a:0,e:"No hay flujo de calor a través de los extremos."},
];
