// Preguntas del cuestionario para el laboratorio de difracción por una rendija (español).
const XK=(l,a,D,k)=>D*Math.tan(Math.asin(k*l/a));
const QUIZ=[
 {q:"Los mínimos de la figura de difracción de una rendija aparecen en…",o:["a sen θ = kλ, k = ±1, ±2, …", "a sen θ = (k + 1/2)λ", "los mismos ángulos para cualquier anchura de rendija"],a:0,
  e:"Cuando la diferencia de camino entre los bordes es kλ, la rendija se divide en pares de franjas cuyas ondas se anulan."},
 {q:"Un hilo fino de diámetro d da (principio de Babinet)…",o:["los mismos mínimos que una rendija de anchura d, más el haz directo", "ninguna difracción, solo una sombra de anchura d", "mínimos a ángulos dobles que los de una rendija de anchura d"],a:0,
  e:"La rendija y el hilo son pantallas complementarias: fuera del haz directo sus campos difractados son iguales y opuestos, así que las figuras de intensidad coinciden."},
 {q:"Predice y luego comprueba: estrechas la rendija de 100 µm a 40 µm. El máximo central…",o:["se ensancha", "se estrecha", "no cambia"],a:0,
  e:"sen θ₁ = λ/a: una rendija más estrecha dispersa más la luz, como sugiere también la relación de incertidumbre Δx·Δp<sub>x</sub> ≈ h."},
 {q:"Predice y luego comprueba: misma rendija y distancia, con el láser verde en lugar del rojo. Los mínimos se desplazan…",o:["hacia el centro", "alejándose del centro", "no se desplazan"],a:0,
  e:"x<sub>k</sub> ≈ kλD/a disminuye con λ."},
 {make(){const a=XK(632.8e-9,100e-6,1,1)*1000;return{q:`Mide en la aplicación: láser He-Ne, rendija de 100 µm, D = 1,0 m. ¿A qué distancia x₁ del centro está el primer mínimo?`,a,u:"mm",tol:0.02,e:`sen θ₁ = λ/a = 0,006328, x₁ = D tg θ₁ ≈ ${qf(a,3)} mm (se acepta un 2%). Mide la distancia entre los dos primeros mínimos y divídela por dos.`};}},
 {make(){const a=2*XK(532e-9,60e-6,2,1)*1000;return{q:`Mide en la aplicación: láser verde, rendija de 60 µm, D = 2,0 m. ¿Cuál es la anchura del máximo central (distancia entre los dos primeros mínimos)?`,a,u:"mm",tol:0.02,e:`2x₁ ≈ 2λD/a ≈ ${qf(a,3)} mm (se acepta un 2%).`};}},
 {make(){const l=[532,632.8,650][qr(0,2)],D=qr(5,30)/10,k=qr(1,3),x=qr(30,400)/10,a=k*l*1e-9*D/(x/1000)*1e6;return{q:`Calcula: con λ = ${qf(l)} nm, el mínimo de orden k = ${k} está a x = ${qf(x)} mm del centro, en una pantalla a D = ${qf(D)} m. ¿Cuál es la anchura de la rendija?`,a,u:"µm",tol:0.01,e:`a ≈ kλD/x = ${qf(a,3)} µm.`};}},
 {make(){const l=[532,632.8,650][qr(0,2)],w=qr(4,15)*10,a=l*1e-9/(w*1e-6)*1000;return{q:`Calcula: ¿cuál es la semianchura angular del máximo central (ángulo del primer mínimo) para una rendija de ${w} µm y λ = ${qf(l)} nm, en mrad?`,a,u:"mrad",tol:0.01,e:`θ₁ ≈ λ/a = ${qf(a,3)} mrad.`};}}
];
