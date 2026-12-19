// Preguntas del cuestionario para el laboratorio de la serie de Balmer (español).
const QUIZ=[
 {q:"Las líneas de la serie de Balmer se emiten en transiciones del átomo de hidrógeno…",o:["desde los niveles n = 3, 4, 5… al nivel n = 2", "desde los niveles n = 2, 3, 4… al nivel n = 1", "solo entre niveles vecinos"],a:0,
  e:"1/λ<sub>vac</sub> = R(1/2² − 1/n²); las transiciones a n = 1 forman la serie de Lyman, en el ultravioleta."},
 {q:"En la gráfica de 1/λ<sub>vac</sub> frente a 1/n², las líneas de Balmer caen sobre una recta con…",o:["pendiente −R y ordenada en el origen R/4", "pendiente R y ordenada en el origen cero", "pendiente −R/4 y ordenada en el origen R"],a:0,
  e:"1/λ<sub>vac</sub> = R/4 − R·(1/n²): tanto la pendiente como la ordenada dan la constante de Rydberg."},
 {q:"Predice y luego comprueba: hacia longitudes de onda más cortas, las líneas sucesivas del hidrógeno están…",o:["cada vez más juntas, hasta el límite de la serie", "cada vez más separadas, sin ningún límite", "equidistantes, hasta el límite de la serie"],a:0,
  e:"Al crecer n, 1/n² tiende a cero y λ tiende al límite λ<sub>∞</sub> = 4/R ≈ 364,7 nm en el vacío."},
 {q:"Predice y luego comprueba: la línea del hidrógeno de mayor longitud de onda en el visible es…",o:["Hα (n = 3), roja", "Hβ (n = 4), azul verdosa", "Hε (n = 7), violeta"],a:0,
  e:"El menor salto de energía hacia n = 2 es desde n = 3: λ = 656,3 nm en el aire."},
 {make(){
  const fit = window.balmerFit();
  const value = Number((fit ? fit.slope : -10.968).toFixed(3));
  const num = value.toFixed(3).replace('.', ',');
  const a = -value / 10;
  const result = a.toFixed(3).replace('.', ',');
  return {q:`${fit ? "La pendiente de tu recta de regresión es" : "En un ejemplo de regresión, la pendiente es"} ${num} µm⁻¹. ¿Cuánto vale la constante de Rydberg del hidrógeno en las unidades indicadas? Da el resultado con tres decimales.`,
    a, u:"× 10⁷ m⁻¹", abs:0.001, e:`R = −(${num}) × 10⁶ m⁻¹ = ${result} × 10⁷ m⁻¹.`};
 }},
 {make(){
  const fit = window.balmerFit();
  const value = Number((fit ? fit.intercept : 2.7420).toFixed(4));
  const num = value.toFixed(4).replace('.', ',');
  const a = 1000 / value;
  const result = a.toFixed(1).replace('.', ',');
  return {q:`${fit ? "La ordenada en el origen de tu recta es" : "En un ejemplo de regresión, la ordenada en el origen es"} ${num} µm⁻¹. ¿Cuál es el límite de la serie en el vacío? Redondea a 0,1 nm.`,
    a, u:"nm", abs:0.12, e:`λ<sub>∞</sub> = 1000 / ${num} nm = ${result} nm.`};
 }},
 {make(){const n1=qr(1,3),n2=n1+qr(1,4),a=1e9/(1.0968e7*(1/(n1*n1)-1/(n2*n2)));return{q:`Calcula: con R = 1,0968 × 10⁷ m⁻¹, ¿cuál es la longitud de onda en el vacío de la radiación emitida por el hidrógeno en la transición de n = ${n2} a n = ${n1}?`,a,u:"nm",tol:0.01,e:`1/λ<sub>vac</sub> = R(1/${n1}² − 1/${n2}²), así que λ = ${qf(a,4)} nm.`};}},
 {make(){const n=qr(2,8),a=13.5984/(n*n);return{q:`Calcula: la energía de ionización del hidrógeno desde el estado fundamental es 13,5984 eV. ¿Cuál es la energía de enlace del electrón en el nivel n = ${n}?`,a,u:"eV",tol:0.01,e:`|E<sub>n</sub>| = 13,5984 eV/n² = ${qf(a,4)} eV.`};}}
];
