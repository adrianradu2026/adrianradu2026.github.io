// Preguntas del cuestionario de la aplicación sobre el camino aleatorio y la difusión (español).
const QUIZ=[
 {make(){const n=qr(2,40)*100;const v=Math.sqrt(n);return{q:`Una partícula da ${n} pasos de longitud 1 en direcciones aleatorias. Calcula la distancia cuadrática media √⟨r²⟩ al origen.`,a:v,u:"",tol:0.002,e:`⟨r²⟩ = n, así que √⟨r²⟩ = √${n} = ${qf(v)}.`};}},
 {make(){const k=qr(2,6);return{q:`¿Cuántas veces debe aumentar el tiempo para que la nube de partículas sea ${k} veces más ancha?`,a:k*k,u:"",tol:0.001,e:`La anchura crece como √t, así que el tiempo crece ${k}² = ${k*k} veces.`};}},
 {make(){const D=qr(1,9)*1e-10,t=qr(1,60);const v=Math.sqrt(6*D*t)*1e6;return{q:`Una molécula se difunde en 3 dimensiones con D = ${qf(D*1e10)}·10⁻¹⁰ m²/s. Calcula √⟨r²⟩ = √(6Dt) tras ${t} s, en micrómetros.`,a:v,u:"μm",tol:0.002,e:`√(6·${qf(D*1e10)}·10⁻¹⁰·${t}) m = ${qf(v)} μm.`};}},
 {make(){const n=qr(4,40)*25;return{q:`Tras ${n} pasos de longitud 1 en el plano, ⟨r²⟩ = ${n}. Calcula el coeficiente de difusión D = ⟨r²⟩/(4n), con un paso por unidad de tiempo.`,a:.25,u:"",tol:0.001,e:`D = ${n}/(4·${n}) = 0,25.`};}},
 {make(){const L=qr(10,60);const v=2*L*L/3;return{q:`Partículas distribuidas uniformemente en un cuadrado [−L, L]² con L = ${L}. Calcula ⟨r²⟩ = 2L²/3.`,a:v,u:"",tol:0.001,e:`2·${L}²/3 = ${qf(v)}.`};}},
 {q:"¿Por qué la posición tras muchos pasos tiene una distribución gaussiana?",o:["es la suma de muchos pasos independientes de varianza finita (teorema central del límite)","porque cada paso es gaussiano","porque los pasos están correlacionados"],a:0,e:"El resultado no depende de la forma de un paso."},
 {q:"¿Qué ocurre con los vuelos de Lévy?",o:["la varianza de un paso es infinita y la nube ya no crece como √t","se vuelven idénticos al camino en red","se detienen tras unos pocos pasos"],a:0,e:"Dominan los saltos raros y largos."},
 {q:"¿Qué dice el teorema de Pólya?",o:["en 1D y 2D el camino regresa con seguridad al origen; en 3D, solo con una probabilidad de un 34 %","en cualquier dimensión el camino regresa con seguridad","en 3D el camino regresa el doble de veces"],a:0,e:"La probabilidad en la red cúbica es de unos 0,3405."},
];
