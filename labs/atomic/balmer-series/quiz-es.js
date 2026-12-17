// Preguntas del cuestionario para el laboratorio de la serie de Balmer (español).
const QUIZ=[
 {q:"Las líneas de la serie de Balmer se emiten en transiciones del átomo de hidrógeno…",o:["desde los niveles n = 3, 4, 5… al nivel n = 2", "desde los niveles n = 2, 3, 4… al nivel n = 1", "solo entre niveles vecinos"],a:0,
  e:"1/λ = R(1/2² − 1/n²); las transiciones a n = 1 forman la serie de Lyman, en el ultravioleta."},
 {q:"En la gráfica de 1/λ frente a 1/n², las líneas de Balmer caen sobre una recta con…",o:["pendiente −R y ordenada en el origen R/4", "pendiente R y ordenada en el origen cero", "pendiente −R/4 y ordenada en el origen R"],a:0,
  e:"1/λ = R/4 − R·(1/n²): tanto la pendiente como la ordenada dan la constante de Rydberg."},
 {q:"Predice y luego comprueba: hacia longitudes de onda más cortas, las líneas sucesivas del hidrógeno están…",o:["cada vez más juntas, hasta el límite de la serie", "cada vez más separadas, sin ningún límite", "equidistantes, hasta el límite de la serie"],a:0,
  e:"Al crecer n, 1/n² tiende a cero y λ tiende al límite λ<sub>∞</sub> = 4/R ≈ 364,6 nm."},
 {q:"Predice y luego comprueba: la línea del hidrógeno de mayor longitud de onda en el visible es…",o:["Hα (n = 3), roja", "Hβ (n = 4), azul verdosa", "Hε (n = 7), violeta"],a:0,
  e:"El menor salto de energía hacia n = 2 es desde n = 3: λ = 656,3 nm."},
 {q:`Mide en la aplicación: a partir de las líneas del hidrógeno medidas en la placa calibrada, ¿qué constante de Rydberg obtienes?`,a:1.097,u:"× 10⁷ m⁻¹",tol:0.01,e:`R ≈ 1,097 × 10⁷ m⁻¹ (se acepta un 1%).`},
 {q:`Mide en la aplicación: ¿qué límite de la serie λ<sub>∞</sub> resulta de tu recta?`,a:364.6,u:"nm",tol:0.012,e:`λ<sub>∞</sub> = 4/R ≈ 364,6 nm (se acepta un 1,2%).`},
 {make(){const n1=qr(1,3),n2=n1+qr(1,4),a=1e9/(1.097e7*(1/(n1*n1)-1/(n2*n2)));return{q:`Calcula: con R = 1,097 × 10⁷ m⁻¹, ¿cuál es la longitud de onda emitida por el hidrógeno en la transición de n = ${n2} a n = ${n1}?`,a,u:"nm",tol:0.01,e:`1/λ = R(1/${n1}² − 1/${n2}²), así que λ = ${qf(a,4)} nm.`};}},
 {make(){const n=qr(2,8),a=13.606/(n*n);return{q:`Calcula: la energía de ionización del hidrógeno desde el estado fundamental es 13,606 eV. ¿Cuál es la energía de enlace del electrón en el nivel n = ${n}?`,a,u:"eV",tol:0.01,e:`E<sub>n</sub> = 13,606 eV/n² = ${qf(a,4)} eV.`};}}
];
