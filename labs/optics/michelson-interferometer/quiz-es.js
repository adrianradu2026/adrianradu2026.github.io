// Preguntas del cuestionario para el laboratorio del interferómetro de Michelson (español).
const QUIZ=[
 {q:"Cuando el espejo móvil se desplaza λ/2, en el centro de la figura…",o:["aparece o desaparece un anillo", "la figura no cambia", "aparece medio anillo"],a:0,
  e:"La diferencia de camino 2d cambia en λ, así que el orden de interferencia en el centro cambia en una unidad."},
 {q:"Las franjas que se ven en la pantalla son anillos porque…",o:["los puntos con la misma inclinación θ respecto al eje tienen la misma diferencia de camino", "los dos espejos están ligeramente curvados, como las superficies de una lente", "el haz láser tiene sección circular, reproducida en la pantalla"],a:0,
  e:"Son franjas de igual inclinación: Δ = 2d cos θ depende solo de θ, que es constante en circunferencias alrededor del eje."},
 {q:"Predice y luego comprueba: mismo desplazamiento del tornillo, pero con el láser verde (532 nm) en lugar del He-Ne (632,8 nm). El número de anillos contados…",o:["aumenta", "disminuye", "no cambia"],a:0,
  e:"N = 2Δd/λ: la longitud de onda más corta da alrededor de un 19% más de anillos para el mismo desplazamiento."},
 {q:"Predice y luego comprueba: extraes el aire de la célula. El número de franjas que pasan…",o:["es proporcional a la variación de presión", "no depende de la variación de presión", "es siempre exactamente uno"],a:0,
  e:"Para un gas n − 1 ∝ p, así que el camino óptico 2L(n − 1) y el número de franjas N varían linealmente con Δp."},
 {q:`Mide en la aplicación: láser He-Ne, espejo móvil; giras el tornillo Δs = 0,50 mm (relación de la palanca 10). ¿Cuántos anillos marca el contador?`,a:2*0.5e-3/(10*632.8e-9),u:"",abs:2,e:`N = 2Δs/(Kλ) = 2 × 0,50 mm / (10 × 632,8 nm) ≈ 158 (se acepta ±2).`},
 {q:`Mide en la aplicación: láser He-Ne, célula de aire de 5 cm, vaciada desde la presión atmosférica. ¿Cuántas franjas pasan por el centro?`,a:2*0.05*2.72e-4/632.8e-9,u:"",abs:1.5,e:`N = 2L(n − 1)/λ con n − 1 ≈ 2,72 × 10⁻⁴: N ≈ 43 (se acepta ±1,5; el índice del aire varía un poco).`},
 {make(){const s=qr(20,100)/100,N=qr(150,400),a=2*s*1e-3/(10*N)*1e9;return{q:`Calcula: el tornillo se desplaza Δs = ${qf(s)} mm (relación de la palanca K = 10) y se cuentan N = ${N} anillos. ¿Cuál es la longitud de onda?`,a,u:"nm",tol:0.01,e:`λ = 2Δs/(KN) = ${qf(a,4)} nm.`};}},
 {make(){const L=qr(3,10),N=qr(20,80),a=N*632.8e-9/(2*L/100)*1e4;return{q:`Calcula: al vaciar una célula de longitud L = ${L} cm (He-Ne, 632,8 nm) pasan N = ${N} franjas. ¿Cuánto vale n − 1 del gas, en unidades de 10⁻⁴?`,a,u:"× 10⁻⁴",tol:0.01,e:`n − 1 = Nλ/(2L) = ${qf(a,3)} × 10⁻⁴.`};}}
];
