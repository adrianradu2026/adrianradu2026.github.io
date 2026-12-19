// Preguntas del cuestionario para el laboratorio de circuitos de corriente alterna (español).
const QUIZ=[
 {q:"En la resonancia de un circuito RLC en serie, la tensión en la resistencia es…",o:["máxima y en fase con la tensión del generador", "mínima", "nula, porque toda la tensión está en L y C"],a:0,
  e:"En ω₀ = 1/√(LC) las reactancias se cancelan, Z = R es mínima y la corriente, y con ella U<sub>R</sub>, es máxima y en fase."},
 {q:"La reactancia de un condensador, cuando la frecuencia se duplica…",o:["se reduce a la mitad", "se duplica", "no cambia"],a:0,
  e:"X<sub>C</sub> = 1/(ωC); la bobina hace lo contrario, X<sub>L</sub> = ωL."},
 {q:"Predice y luego comprueba: RLC en serie en resonancia. La tensión reactiva en la inductancia ideal y la tensión en el condensador…",o:["son iguales, opuestas y pueden ser mucho mayores que la tensión del generador", "son ambas nulas, porque las reactancias se cancelan", "son iguales, están en fase y suman la tensión del generador"],a:0,
  e:"U<sub>L,reactiva</sub> = U<sub>C</sub> = QU₀ en resonancia; se cancelan en la suma, así que solo quedan las tensiones resistivas."},
 {q:"Predice y luego comprueba: circuito RC en serie. Al aumentar la frecuencia, la tensión en el condensador…",o:["disminuye", "aumenta", "no cambia"],a:0,
  e:"X<sub>C</sub> disminuye con la frecuencia, así que el condensador se lleva una parte menor de la tensión: un filtro paso bajo RC, con frecuencia de corte f = 1/(2πR<sub>tot</sub>C), incluida la resistencia del generador."},
 {q:`Mide en la aplicación: RLC en serie, R = 100 Ω, L = 10 mH, C = 100 nF. ¿A qué frecuencia es máxima U<sub>R</sub>?`,a:1/(2*Math.PI*Math.sqrt(10e-3*100e-9)),u:"Hz",tol:0.05,e:`f₀ = 1/(2π√(LC)) ≈ 5,03 kHz (se acepta un 5%: la inductancia real difiere un poco del valor nominal).`},
 {q:`Mide en la aplicación: RC en serie, R = 1 kΩ, C = 100 nF. ¿A qué frecuencia son iguales las tensiones en R y en C?`,a:1/(2*Math.PI*1000*100e-9),u:"Hz",tol:0.05,e:`U<sub>R</sub> = U<sub>C</sub> cuando R = 1/(ωC): f = 1/(2πRC) ≈ 1,59 kHz (se acepta un 5%).`},
 {make(){const R=[100,220,470,1000][qr(0,3)],L=[10,47][qr(0,1)],C=[47,100,470][qr(0,2)],f=qr(2,100)*100,w=2*Math.PI*f,a=Math.hypot(R,w*L*1e-3-1/(w*C*1e-9));return{q:`Calcula: RLC en serie con R = ${R} Ω, L = ${L} mH, C = ${C} nF, a f = ${f} Hz. ¿Cuál es la impedancia?`,a,u:"Ω",tol:0.01,e:`Z = √(R² + (ωL − 1/(ωC))²) = ${qf(a,3)} Ω.`};}},
 {make(){const C=[47,100,470][qr(0,2)],f=qr(10,150)*100,a=1/((2*Math.PI*f)**2*C*1e-9)*1000;return{q:`Calcula: con C = ${C} nF, la resonancia se observa en f₀ = ${f} Hz. ¿Cuál es la inductancia?`,a,u:"mH",tol:0.01,e:`L = 1/(ω₀²C) = ${qf(a,3)} mH.`};}}
];
