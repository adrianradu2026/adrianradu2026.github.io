// Preguntas del cuestionario para el laboratorio de la emisión termoiónica (español).
const QUIZ=[
 {q:"La corriente de emisión de un metal caliente crece rapidísimamente con la temperatura porque…",o:["solo escapan los electrones con energía superior al trabajo de extracción", "el metal se dilata y su superficie se hace mayor", "la resistencia del filamento disminuye al calentarlo"],a:0,
  e:"Ley de Richardson–Dushman: j = AT²e<sup>−W/(kT)</sup>."},
 {q:"En saturación la corriente de ánodo aún sube lentamente con la tensión de ánodo porque…",o:["el campo eléctrico en el cátodo rebaja la barrera (efecto Schottky)", "el cátodo se calienta más por la corriente de ánodo", "la carga espacial junto al cátodo sigue creciendo"],a:0,
  e:"La barrera baja en ΔW = √(e³E/(4πε₀)), así que ln I crece linealmente con √U; la extrapolación a campo cero da la verdadera corriente de emisión."},
 {q:"Predice y luego comprueba: wolframio toriado en lugar de wolframio puro. La misma corriente de emisión se obtiene…",o:["a una temperatura mucho menor", "a una temperatura mayor", "a la misma temperatura"],a:0,
  e:"La capa de torio rebaja el trabajo de extracción de unos 4,5 eV a unos 2,6 eV."},
 {q:"Predice y luego comprueba: en la gráfica de ln(I/T²) frente a 1/T, los puntos caen sobre…",o:["una recta de pendiente −W/k", "una recta de pendiente +W/k", "una parábola"],a:0,
  e:"ln(I/T²) = ln(AS) − W/(kT): la pendiente de la recta de Richardson da el trabajo de extracción."},
 {q:`Mide en la aplicación: cátodo de wolframio puro. ¿Qué trabajo de extracción obtienes de la recta de Richardson?`,a:4.52,u:"eV",tol:0.07,e:`W ≈ 4,5 eV para el wolframio (se acepta un 7%).`},
 {q:`Mide en la aplicación: cátodo de wolframio toriado. ¿Qué trabajo de extracción obtienes?`,a:2.63,u:"eV",tol:0.08,e:`W ≈ 2,6 eV (se acepta un 8%).`},
 {make(){const W=qr(25,50)/10,T1=qr(15,22)*100,T2=T1+qr(1,3)*100,a=(T2/T1)**2*Math.exp(-W/8.617333e-5*(1/T2-1/T1));return{q:`Calcula: W = ${qf(W)} eV. ¿En qué factor aumenta la corriente de emisión cuando la temperatura sube de ${T1} K a ${T2} K? (k = 8,617 × 10⁻⁵ eV/K)`,a,u:"",tol:0.02,e:`I₂/I₁ = (T₂/T₁)²·e<sup>−(W/k)(1/T₂ − 1/T₁)</sup> = ${qf(a,3)}.`};}},
 {make(){const E=qr(2,90)/10,a=3.7947e-5*Math.sqrt(E*1e6)*1000;return{q:`Calcula: ¿cuánto rebaja la barrera un campo de ${qf(E)} × 10⁶ V/m en el cátodo? (ΔW = 3,795 × 10⁻⁵ eV·√(E en V/m))`,a,u:"meV",tol:0.01,e:`ΔW = ${qf(a,3)} meV.`};}}
];
