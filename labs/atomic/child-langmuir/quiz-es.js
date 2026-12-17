// Preguntas del cuestionario para el laboratorio de la ley de la potencia 3/2 (español).
const GP=(ra,l)=>8*Math.PI*8.8541878e-12*l/(9*ra)*Math.sqrt(2*1.75882e11)*1000;   // perveance (mA/V^1.5), ra and l in m
const QUIZ=[
 {q:"A tensiones de ánodo bajas, la corriente de un diodo de vacío está limitada por…",o:["la carga espacial: la nube de electrones junto al cátodo", "la resistencia del ánodo y de los cables de conexión", "la temperatura del ánodo, que es demasiado baja"],a:0,
  e:"La nube reduce el campo en el cátodo hasta que solo pasa parte de los electrones emitidos: I ∝ U<sup>3/2</sup>, sea cual sea la temperatura del cátodo."},
 {q:"En saturación, la corriente de ánodo…",o:["es toda la corriente de emisión del cátodo y depende de su temperatura", "sigue creciendo como U<sup>3/2</sup> y no depende de la temperatura del cátodo", "es cero, porque la carga espacial detiene todos los electrones"],a:0,
  e:"Cuando el ánodo recoge todos los electrones emitidos, aumentar la tensión apenas cambia la corriente."},
 {q:"Predice y luego comprueba: pasas a un escalón de calefacción mayor. En la región de carga espacial (tensiones bajas) la corriente…",o:["apenas cambia; solo sube la corriente de saturación", "sube en proporción a la calefacción, igual que la corriente de saturación", "baja, porque se agolpan más electrones junto al cátodo"],a:0,
  e:"La ley de 3/2 contiene solo la geometría y constantes universales; la temperatura del cátodo fija únicamente el nivel de saturación."},
 {q:"Predice y luego comprueba: en una gráfica doblemente logarítmica, los puntos de la región de carga espacial caen sobre una recta de pendiente…",o:["3/2", "1", "2"],a:0,
  e:"ln I = ln G + (3/2) ln U."},
 {make(){const a=GP(5e-3,20e-3)*Math.pow(30,1.5);return{q:`Mide en la aplicación: diodo con r<sub>a</sub> = 5 mm, l = 20 mm, escalón de calefacción 4, U = 30 V. ¿Qué corriente de ánodo lees?`,a,u:"mA",tol:0.05,e:`I = (8πε₀l/(9r<sub>a</sub>))·√(2e/m)·U<sup>3/2</sup> ≈ ${qf(a,3)} mA (se acepta un 5%).`};}},
 {q:`Mide en la aplicación: escalón de calefacción 4. ¿Cuál es el cociente entre las corrientes a 40 V y a 10 V?`,a:8,u:"",tol:0.06,e:`(40/10)<sup>3/2</sup> = 8 (se acepta un 6%; la pequeña tensión adicional lo hace algo menor).`},
 {make(){const U1=qr(5,20),I1=qr(10,60)/10,U2=U1*[2,3,4,5][qr(0,3)],a=I1*Math.pow(U2/U1,1.5);return{q:`Calcula: en la región de carga espacial la corriente es ${qf(I1)} mA a ${U1} V. ¿Cuánto vale a ${U2} V?`,a,u:"mA",tol:0.01,e:`I₂ = I₁(U₂/U₁)<sup>3/2</sup> = ${qf(a,3)} mA.`};}},
 {make(){const ra=[4,5,6,8,10][qr(0,4)],l=[15,20,25,30][qr(0,3)],U=qr(10,60),a=GP(ra/1000,l/1000)*Math.pow(U,1.5);return{q:`Calcula: diodo cilíndrico con r<sub>a</sub> = ${ra} mm y l = ${l} mm, cátodo fino. ¿Cuál es la corriente limitada por carga espacial con U = ${U} V? (ε₀ = 8,854 × 10⁻¹² F/m, e/m = 1,759 × 10¹¹ C/kg)`,a,u:"mA",tol:0.01,e:`I = (8πε₀l/(9r<sub>a</sub>))·√(2e/m)·U<sup>3/2</sup> = ${qf(a,3)} mA.`};}}
];
