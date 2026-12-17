// Preguntas del cuestionario para la aplicación del circuito RLC en serie (español).
const QUIZ=[
 {q:'En resonancia, en un circuito RLC en serie, la corriente es…',o:['máxima y en fase con la tensión de la fuente','mínima y en fase con la tensión de la fuente','máxima y desfasada 90° respecto a la tensión'],a:0,
  e:'En f<sub>0</sub> las reactancias se compensan, X<sub>L</sub> = X<sub>C</sub>, así que |Z| = R es mínima: I = U/R es máxima y φ = 0 (cos φ = 1).'},
 {q:'Por debajo de la frecuencia de resonancia (f < f<sub>0</sub>), el circuito RLC en serie se comporta…',o:['de forma capacitiva: la corriente adelanta a la tensión','de forma inductiva: la corriente se retrasa respecto a la tensión','como una resistencia pura'],a:0,
  e:'A baja frecuencia X<sub>C</sub> = 1/ωC es mayor que X<sub>L</sub> = ωL, así que X = X<sub>L</sub> − X<sub>C</sub> < 0 y φ < 0: la corriente adelanta a la tensión.'},
 {q:'Predice y luego comprueba (R = 10 Ω, L = 100 mH, C = 10 µF, U<sub>0</sub> = 10 V, frecuencia f<sub>0</sub>): la tensión eficaz en el condensador, comparada con la tensión eficaz de la fuente U, es…',o:['unas 10 veces mayor','unas 10 veces menor','prácticamente igual a ella'],a:0,
  e:'En resonancia U<sub>L</sub> = U<sub>C</sub> = Q<sub>0</sub>U, con Q<sub>0</sub> = (1/R)√(L/C) = 10 aquí: U<sub>C</sub> ≈ 70,7 V, mientras que U = 7,07 V. Las tensiones en L y en C se compensan en la suma.'},
 {q:'Predice y luego comprueba: aumentas R, manteniendo L y C. La frecuencia de resonancia y el ancho de banda Δf…',o:['f<sub>0</sub> no cambia, Δf aumenta','f<sub>0</sub> disminuye, Δf no cambia','ambos aumentan'],a:0,
  e:'f<sub>0</sub> = 1/(2π√(LC)) no depende de R, mientras que Δf = f<sub>0</sub>/Q<sub>0</sub> = R/(2πL) crece con R: la curva de resonancia se hace más baja y más ancha.'},
 {q:'Mide en la aplicación: R = 10 Ω, L = 100 mH, C = 10 µF, U<sub>0</sub> = 10 V, frecuencia f<sub>0</sub> (resonancia). ¿Cuál es la corriente eficaz I, en mA?',a:10/Math.SQRT2/10*1000,u:'mA',tol:0.01,
  e:'En resonancia |Z| = R, así que I = U/R = (U<sub>0</sub>/√2)/R ≈ 707 mA (se acepta un 1%).'},
 {make(){const w=2*Math.PI*100,Z=Math.hypot(10,w*0.1-1/(w*1e-5));return{q:'Mide en la aplicación: R = 10 Ω, L = 100 mH, C = 10 µF, frecuencia fijada a mano en f = 100 Hz. ¿Cuál es la impedancia |Z|?',a:Z,u:'Ω',tol:0.01,
  e:`X<sub>L</sub> = ωL ≈ 62,8 Ω, X<sub>C</sub> = 1/ωC ≈ 159,2 Ω, |Z| = √(R² + (X<sub>L</sub> − X<sub>C</sub>)²) ≈ ${qf(Z)} Ω (se acepta un 1%).`};}},
 {make(){const L=qr(1,100)*10,C=qr(1,100),f=1/(2*Math.PI*Math.sqrt(L*1e-3*C*1e-6));return{q:`Calcula: L = ${L} mH y C = ${C} µF en serie. ¿Cuál es la frecuencia de resonancia f<sub>0</sub>?`,a:f,u:'Hz',tol:0.01,
  e:`f<sub>0</sub> = 1/(2π√(LC)) = ${qf(f)} Hz.`};}},
 {make(){const R=qr(1,100),L=qr(1,100)*10,C=qr(1,100),Q=Math.sqrt(L*1e-3/(C*1e-6))/R;return{q:`Calcula: R = ${R} Ω, L = ${L} mH, C = ${C} µF en serie. ¿Cuál es el factor de calidad Q<sub>0</sub>?`,a:Q,u:'',tol:0.01,
  e:`Q<sub>0</sub> = (1/R)√(L/C) = ${qf(Q)}. Puedes comprobarlo en la tabla de la aplicación.`};}}
];
