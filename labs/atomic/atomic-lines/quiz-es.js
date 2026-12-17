// Preguntas del cuestionario para el laboratorio del espectroscopio de prisma (español).
const QUIZ=[
 {q:"¿Por qué cada elemento emite su propio conjunto de líneas espectrales?",o:["sus átomos tienen niveles de energía propios, y cada línea es una transición entre dos de ellos", "cada elemento alcanza en la lámpara una temperatura distinta, que fija el color de su luz", "el prisma desvía y colorea de otro modo la luz de cada lámpara colocada ante la rendija"],a:0,
  e:"hν = E<sub>i</sub> − E<sub>f</sub>: el conjunto de niveles, y por tanto el de líneas, es característico del elemento."},
 {q:"Una disolución coloreada colocada delante de una bombilla incandescente produce…",o:["bandas oscuras en el espectro continuo, en las longitudes de onda que absorbe", "líneas brillantes sobre fondo oscuro, en las longitudes de onda que absorbe", "un debilitamiento uniforme de todo el espectro, sin bandas"],a:0,
  e:"La bombilla da un espectro continuo; la disolución de permanganato absorbe sobre todo en el verde, por eso se ve violeta."},
 {q:"Predice y luego comprueba: abres mucho la rendija. Las líneas espectrales…",o:["se ensanchan, y las líneas próximas se funden", "se estrechan, y las líneas próximas se separan", "mantienen su anchura, pero se desplazan hacia el rojo"],a:0,
  e:"Cada línea es una imagen de la rendija: una rendija estrecha da líneas finas pero débiles; una ancha, brillantes pero anchas."},
 {q:"Predice y luego comprueba: en la escala del espectroscopio de prisma, las líneas están más apretadas…",o:["hacia el extremo rojo, donde la dispersión del prisma es menor", "hacia el extremo violeta, donde la dispersión del prisma es menor", "en ningún sitio: la escala de un prisma es uniforme en longitud de onda"],a:0,
  e:"El índice de refracción varía más deprisa a longitudes de onda cortas, así que el extremo violeta queda estirado y el rojo comprimido; por eso hace falta una curva de calibración."},
 {q:`Mide en la aplicación: tras calibrar con mercurio, mide la línea amarilla de la lámpara de sodio. ¿Qué longitud de onda obtienes?`,a:589.3,u:"nm",abs:4,e:`El doblete D del sodio: 589,0 y 589,6 nm, media 589,3 nm (se acepta ±4 nm).`},
 {q:`Mide en la aplicación: tubo de helio, la línea más intensa entre las posiciones de las líneas del mercurio de 435,8 y 491,6 nm. ¿Qué longitud de onda obtienes?`,a:447.1,u:"nm",abs:4,e:`La línea del helio de 447,1 nm (se acepta ±4 nm).`},
 {make(){const l=qr(400,700),a=1239.84/l;return{q:`Calcula: ¿cuál es la energía de un fotón con λ = ${l} nm?`,a,u:"eV",tol:0.01,e:`E = hc/λ = 1239,84 eV·nm/λ = ${qf(a,4)} eV.`};}},
 {make(){const l=qr(400,700),a=2.99792458e8/(l*1e-9)/1e14;return{q:`Calcula: ¿cuál es la frecuencia de la luz con λ = ${l} nm?`,a,u:"× 10¹⁴ Hz",tol:0.01,e:`ν = c/λ = ${qf(a,4)} × 10¹⁴ Hz.`};}}
];
