// Preguntas del cuestionario de la aplicación sobre el método de Monte Carlo (español).
const QUIZ=[
 {make(){const N=qr(2,9)*1000,k=Math.round(N*Math.PI/4*(1+(Math.random()-.5)*.02));const v=4*k/N;return{q:`De ${N} puntos aleatorios en el cuadrado unidad, ${k} caen dentro del cuarto de círculo. Calcula la estimación de π.`,a:v,u:"",tol:0.0005,e:`π ≈ 4·${k}/${N} = ${qf(v)}.`};}},
 {make(){const s=qr(5,20)/10,N=qr(1,9)*10000;const v=s/Math.sqrt(N);return{q:`Un intento tiene desviación típica σ = ${qf(s)}. Calcula el error típico de la media para N = ${N} (en unidades de 10⁻³).`,a:v*1000,u:"",tol:0.002,e:`σ/√N = ${qf(s)}/√${N} = ${qf(v*1000)}·10⁻³.`};}},
 {make(){const k=qr(2,10);return{q:`¿Cuántas veces debe aumentar el número de puntos para que el error de Monte Carlo baje ${k} veces?`,a:k*k,u:"",tol:0.001,e:`El error ∝ 1/√N, así que N crece ${k}² = ${k*k} veces.`};}},
 {make(){const d=qr(3,12);const m=Math.floor(Math.pow(1e6,1/d)+1e-9);return{q:`Una malla regular con como mucho 10⁶ puntos en ${d} dimensiones: ¿cuántos puntos tiene por eje?`,a:m,u:"",tol:0.001,e:`m = ⌊10^(6/${d})⌋ = ${m}.`};}},
 {make(){const a=qr(11,19)/10;const v=a*a;return{q:`Con la reducción de varianza, la desviación típica de un intento baja ${qf(a)} veces. ¿Cuántas veces menos puntos se necesitan para la misma precisión?`,a:v,u:"",tol:0.002,e:`N ∝ σ², así que ${qf(a)}² = ${qf(v)} veces.`};}},
 {q:"¿Por qué la estimación por el valor medio de 4/(1 + x²) es más precisa que contar los puntos del cuarto de círculo?",o:["tiene una desviación típica menor por intento","usa más puntos","es exacta para polinomios"],a:0,e:"σ baja de 1,64 a 0,64."},
 {q:"¿Por qué es ventajoso el método de Monte Carlo en muchas dimensiones?",o:["el error σ/√N no depende explícitamente del número de dimensiones","porque los puntos aleatorios son más rápidos","porque el error baja como 1/N²"],a:0,e:"Una malla con N puntos tiene solo N^(1/d) puntos por eje."},
 {q:"¿Qué tienen de especial los puntos de Halton?",o:["llenan el dominio de la forma más uniforme posible, sin aglomeraciones ni huecos","son perfectamente aleatorios","están en una malla regular"],a:0,e:"Son cuasialeatorios: tienen baja discrepancia."},
];
