// Preguntas del cuestionario para el laboratorio del régimen transitorio (español).
const QUIZ=[
 {q:"Un condensador se carga a través de una resistencia desde una fuente constante. Tras un tiempo τ = RC, su tensión ha alcanzado…",o:["aproximadamente el 63% del valor final", "exactamente el 50% del valor final", "aproximadamente el 99% del valor final"],a:0,
  e:"u = E(1 − e<sup>−t/τ</sup>), y 1 − 1/e ≈ 0,63; tras 5τ supera el 99%."},
 {q:"Un circuito RLC serie responde a un escalón sin oscilar (régimen aperiódico) cuando…",o:["R > 2√(L/C)", "R < 2√(L/C)", "L = C"],a:0,
  e:"Las oscilaciones requieren 1/(LC) > (R/2L)²; con R = 2√(L/C) el amortiguamiento es crítico."},
 {q:"Predice y luego comprueba: circuito RC, resistencia cambiada de 1 kΩ a 2,2 kΩ. La constante de tiempo…",o:["aproximadamente se duplica", "se reduce a la mitad", "no cambia"],a:0,
  e:"τ = (R + R<sub>g</sub>)C: 2250 Ω/1050 Ω ≈ 2,1."},
 {q:"Predice y luego comprueba: RLC serie, aumentas la resistencia paso a paso. Las oscilaciones…",o:["se extinguen cada vez más deprisa y luego desaparecen", "crecen en amplitud", "mantienen su amplitud pero cambian de frecuencia"],a:0,
  e:"La amplitud decae como e<sup>−Rt/(2L)</sup>; por encima de la resistencia crítica la respuesta es aperiódica."},
 {q:`Mide en la aplicación: RC, R = 1 kΩ, C = 100 nF, conexión. ¿Qué constante de tiempo obtienes?`,a:105,u:"µs",tol:0.08,e:`τ = (R + R<sub>g</sub>)C = 1050 Ω × 100 nF = 105 µs, incluidos los 50 Ω del generador (se acepta un 8%: la capacidad real difiere unos pocos por ciento).`},
 {q:`Mide en la aplicación: RL, R = 100 Ω, L = 10 mH. ¿Qué constante de tiempo obtienes?`,a:10e-3/158*1e6,u:"µs",tol:0.08,e:`τ = L/R<sub>tot</sub>, con R<sub>tot</sub> = 100 Ω + 50 Ω (generador) + 8 Ω (bobina) = 158 Ω: τ ≈ 63 µs (se acepta un 8%).`},
 {make(){const R=[1,2.2,4.7,10,22,47][qr(0,5)],C=[10,22,47,100,220,470][qr(0,5)],a=R*C/1000;return{q:`Calcula: ¿cuál es la constante de tiempo de un circuito con R = ${qf(R)} kΩ y C = ${C} nF?`,a,u:"ms",tol:0.01,e:`τ = RC = ${qf(a,3)} ms.`};}},
 {make(){const L=[10,22,47,100][qr(0,3)],C=[10,22,47,100,220,470][qr(0,5)],a=2*Math.PI*Math.sqrt(L*1e-3*C*1e-9)*1e6;return{q:`Calcula: L = ${L} mH y C = ${C} nF, resistencia despreciable. ¿Cuál es el periodo de las oscilaciones?`,a,u:"µs",tol:0.01,e:`T = 2π√(LC) = ${qf(a,3)} µs.`};}}
];
