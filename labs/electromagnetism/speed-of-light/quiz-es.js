// Preguntas del cuestionario para el laboratorio de la velocidad de la luz (español).
const C0=2.998e8,KS=1002;   // speed of light (m/s); time-stretch factor
const QUIZ=[
 {q:"¿Por qué las señales de 50,1 MHz se mezclan con una señal de 50,05 MHz?",o:["el desfase se conserva a 50 kHz, así que el retardo se estira unas 1000 veces", "la mezcla amplifica las señales, así que la luz parece unas 1000 veces más intensa", "la señal de 50,05 MHz elimina la luz ambiente, que no está modulada"],a:0,
  e:"Δt = Δφ/(2πν₁) = (ν/ν₁)Δt<sub>real</sub>, con K = ν/ν₁ = 1002."},
 {q:"El retardo fijo Δt₀ de la electrónica y los cables…",o:["no afecta a la pendiente de Δt frente a s", "hay que medirlo aparte y restarlo", "hace inútil el método a distancias cortas"],a:0,
  e:"Δt = Δt₀ + (K/c)s: solo se usa la pendiente, c = K/pendiente."},
 {q:"Predice y luego comprueba: colocas el tubo con agua en el camino de la luz. El retardo en el osciloscopio…",o:["aumenta: la luz viaja más despacio en el agua", "disminuye: el tubo con agua acorta el camino de la luz", "no cambia: solo disminuye la amplitud"],a:0,
  e:"El retardo adicional es Δt′ = K(n − 1)L/c."},
 {q:"Predice y luego comprueba: alejas el receptor del emisor. La señal del receptor…",o:["se retrasa más y se hace más débil", "llega antes", "mantiene su retardo y solo se debilita"],a:0,
  e:"El retardo crece linealmente con la distancia; la amplitud baja porque llega menos luz al fotodiodo."},
 {q:`Mide en la aplicación: solo aire. ¿Cuánto cambia el retardo Δt leído en el osciloscopio cuando el receptor se desplaza exactamente 1 m?`,a:KS/C0*1e6,u:"µs",tol:0.06,e:`K/c = 1002/(2,998 × 10⁸ m/s) ≈ 3,34 µs por metro (se acepta un 6%).`},
 {q:`Mide en la aplicación: tubo con agua (L = 1 m), receptor fijo. ¿Cuánto aumenta el retardo respecto al caso de solo aire?`,a:KS*0.333/C0*1e6,u:"µs",tol:0.1,e:`Δt′ = K(n − 1)L/c ≈ 1,11 µs para n = 1,333 (se acepta un 10%).`},
 {make(){const s=qr(300,360)/100,a=KS/(s*1e-6)/1e8;return{q:`Calcula: la recta Δt(s) tiene pendiente ${qf(s)} µs/m, y K = 1002. ¿Qué velocidad de la luz resulta?`,a,u:"× 10⁸ m/s",tol:0.01,e:`c = K/pendiente = ${qf(a,4)} × 10⁸ m/s.`};}},
 {make(){const L=[0.2,0.3,0.5,1][qr(0,3)],n0=qr(130,160)/100,dt=Math.round(KS*(n0-1)*L/C0*1e8)/100,a=1+C0*dt*1e-6/(KS*L);return{q:`Calcula: una barra transparente de longitud L = ${qf(L)} m aumenta el retardo en el osciloscopio en ${qf(dt)} µs (K = 1002, c = 2,998 × 10⁸ m/s). ¿Cuál es su índice de refracción?`,a,u:"",tol:0.005,e:`n = 1 + cΔt′/(KL) = ${qf(a,4)}.`};}}
];
