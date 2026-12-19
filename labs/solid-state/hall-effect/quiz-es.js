// Preguntas del cuestionario para el laboratorio del efecto Hall (español).
const QUIZ=[
 {q:"La tensión Hall aparece porque…",o:["la fuerza magnética empuja a los portadores hacia un borde hasta que el campo eléctrico transversal la equilibra", "el campo magnético aumenta la resistencia de la muestra y, con ella, la caída de tensión a lo largo de esta", "la muestra se calienta de forma no uniforme, y entre sus bordes aparece una tensión termoeléctrica"],a:0,
  e:"En equilibrio eE<sub>H</sub> = evB, de donde U<sub>H</sub> = R<sub>H</sub>IB/d, con R<sub>H</sub> = 1/(nq), q = ±e."},
 {q:"El signo de la tensión Hall indica…",o:["si la corriente la transportan electrones o huecos", "solo el sentido de la corriente por la muestra", "si la muestra está más caliente o más fría que la sala"],a:0,
  e:"Para la misma corriente y el mismo campo, electrones y huecos son empujados hacia el mismo borde, pero tienen cargas opuestas."},
 {q:"Predice y luego comprueba: inviertes el campo magnético. La tensión transversal…",o:["tiene una componente Hall que invierte su signo y una tensión de desajuste que permanece constante", "no cambia: no depende del sentido del campo", "se hace cero, sea cual sea la corriente de la muestra"],a:0,
  e:"Los contactos laterales no están exactamente enfrentados; la semidiferencia de las lecturas para los dos sentidos del campo elimina esa tensión."},
 {q:"Predice y luego comprueba: germanio p en lugar de germanio n, misma corriente y mismo campo. La tensión Hall…",o:["tiene signo opuesto y es algo menor", "es idéntica, en signo y en valor", "tiene el mismo signo y es mucho mayor"],a:0,
  e:"U<sub>H</sub> ∝ 1/n, y el signo sigue el signo de los portadores."},
 {q:`Mide en la aplicación: germanio n. ¿Qué densidad de portadores obtienes del coeficiente Hall?`,a:1.0,u:"× 10²¹ m⁻³",tol:0.15,e:`n = 1/(e|R<sub>H</sub>|) ≈ 1,0 × 10²¹ m⁻³ (se acepta un 15%: la densidad de la muestra difiere hasta un 10% de una sesión a otra).`},
 {q:`Mide en la aplicación: germanio n. ¿Qué movilidad obtienes de R<sub>H</sub> y de la conductividad?`,a:0.36,u:"m²/(V·s)",tol:0.12,e:`μ = |R<sub>H</sub>|σ, con σ = Il/(Ubd): unos 0,36 m²/(V·s) (se acepta un 12%).`},
 {make(){const n=qr(5,30)/10,I=qr(5,30),B=qr(10,28)/100,a=I*1e-3*B/(n*1e21*1.602177e-19*1e-3)*1000;return{q:`Calcula: muestra de 1,00 mm de espesor, n = ${qf(n)} × 10²¹ m⁻³, I = ${I} mA, B = ${qf(B)} T. ¿Cuál es el valor absoluto de la tensión Hall?`,a,u:"mV",tol:0.01,e:`|U<sub>H</sub>| = IB/(ned) = ${qf(a,3)} mV.`};}},
 {make(){const R=qr(20,120)/10,a=1/(R*1e-3*1.602177e-19)/1e21;return{q:`Calcula: el coeficiente Hall es R<sub>H</sub> = ${qf(R)} × 10⁻³ m³/C. ¿Cuál es la densidad de portadores?`,a,u:"× 10²¹ m⁻³",tol:0.01,e:`n = 1/(e|R<sub>H</sub>|) = ${qf(a,3)} × 10²¹ m⁻³.`};}}
];
