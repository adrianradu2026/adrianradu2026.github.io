// Preguntas del cuestionario de la aplicación sobre métodos numéricos para el péndulo (español).
const QUIZ=[
 {make(){const k=qr(2,10);return{q:`Un método de orden 2 tiene el error E con el paso h. ¿Cuántas veces baja el error si el paso se hace ${k} veces menor?`,a:k*k,u:"",tol:0.001,e:`El error baja como h², así que ${k}² = ${k*k} veces.`};}},
 {make(){const k=qr(2,5);return{q:`¿Cuántas veces baja el error de Runge–Kutta 4 si el paso se hace ${k} veces menor?`,a:k**4,u:"",tol:0.001,e:`Orden 4: ${k}⁴ = ${k**4}.`};}},
 {make(){const h=qr(1,5)/10,th=qr(1,9)/10,w=qr(1,9)/10;const v=w+h*(-Math.sin(th));return{q:`Un paso de Euler para el péndulo (θ″ = −sen θ), con h = ${qf(h)}, θ = ${qf(th)} rad y ω = ${qf(w)}: calcula ω tras el paso.`,a:v,u:"",tol:0.001,e:`ω + h·(−sen θ) = ${qf(w)} − ${qf(h)}·sen ${qf(th)} = ${qf(v)}.`};}},
 {make(){const h=qr(1,5)/10;const v=1+h*h;return{q:`Para el oscilador armónico θ″ = −θ, un paso de Euler multiplica la energía por 1 + h². Calcula este factor para h = ${qf(h)}.`,a:v,u:"",tol:0.0005,e:`1 + ${qf(h)}² = ${qf(v)}.`};}},
 {make(){const th=qr(10,170);const v=1-Math.cos(th*Math.PI/180);return{q:`Calcula la energía E/(mgL) = 1 − cos θ₀ del péndulo soltado desde el reposo en θ₀ = ${th}°.`,a:v,u:"",tol:0.001,e:`1 − cos ${th}° = ${qf(v)}.`};}},
 {q:"¿Qué ocurre con la energía calculada con el método de Euler explícito, para el péndulo?",o:["crece en cada paso, por pequeño que sea el paso","baja hacia cero","permanece exactamente constante"],a:0,e:"Para el oscilador armónico, cada paso multiplica la energía por 1 + h²."},
 {q:"¿Por qué permanece acotado el error de la energía con el método de Verlet?",o:["el método es simpléctico y conserva exactamente una energía ligeramente modificada","porque tiene orden 4","porque usa un paso variable"],a:0,e:"Los métodos simplécticos conservan el área en el espacio de fases."},
 {q:"¿Qué curva separa las oscilaciones de las rotaciones en el espacio de fases?",o:["la separatriz E = 2mgL, por la posición inestable superior","el eje ω = 0","la circunferencia de radio 1"],a:0,e:"Por debajo de la separatriz el péndulo oscila; por encima, gira."},
];
