// Preguntas del cuestionario de la aplicación sobre sistemas lineales (español).
const QUIZ=[
 {make(){const a=qr(2,9),b=qr(1,5),c=qr(1,5),d=qr(2,9);return{q:`Calcula el determinante de la matriz [[${a}, ${b}], [${c}, ${d}]].`,a:a*d-b*c,u:"",tol:0.001,e:`${a}·${d} − ${b}·${c} = ${a*d-b*c}.`};}},
 {make(){const n=qr(10,100,10);return{q:`Calcula aproximadamente el número de operaciones 2n³/3 de la eliminación de Gauss para un sistema con n = ${n} incógnitas.`,a:2*n**3/3,u:"",tol:0.01,e:`2·${n}³/3 ≈ ${qf(2*n**3/3)}.`};}},
 {make(){const a=qr(2,9),b=qr(1,9);return{q:`Calcula el multiplicador m = a₂₁/a₁₁ si a₁₁ = ${a} y a₂₁ = ${b}.`,a:b/a,u:"",tol:0.001,e:`m = ${b}/${a} ≈ ${qf(b/a)}.`};}},
 {make(){const k=qr(3,12);return{q:`Calcula: el número de condición de una matriz es 10^${k}. ¿Cuántas cifras decimales correctas quedan aproximadamente en la solución, en doble precisión (unas 16 cifras)?`,a:16-k,u:"",tol:0.001,e:`Se pierden unas log₁₀ κ = ${k} cifras: quedan ${16-k}.`};}},
 {q:"Calcula el valor óptimo ω = 2/(1 + sin(π/31)) para SOR en el sistema de Poisson 1D con 30 incógnitas.",a:2/(1+Math.sin(Math.PI/31)),u:"",tol:0.002,e:"sin(π/31) ≈ 0,1012, así que ω ≈ 2/1,1012 ≈ 1,816."},
 {q:"¿Para qué se usa el pivoteo parcial?",o:["para que los multiplicadores no pasen de 1 y no se amplifiquen los errores de redondeo","para que la matriz sea simétrica","para reducir el número de operaciones"],a:0,e:"Un pivote pequeño da multiplicadores grandes, que multiplican los errores de redondeo."},
 {q:"¿Cuándo converge el método de Jacobi para cualquier punto de partida?",o:["cuando el radio espectral de la matriz de iteración es menor que 1","siempre","solo para sistemas 2×2"],a:0,e:"El error se multiplica asintóticamente por ρ en cada iteración."},
 {q:"¿Qué relación tiene el radio espectral de Gauss–Seidel con el de Jacobi para el sistema tridiagonal (−1, 2, −1)?",o:["es su cuadrado","es su mitad","es igual"],a:0,e:"Por eso Gauss–Seidel necesita aproximadamente la mitad de iteraciones que Jacobi."},
 {q:"¿Qué efecto tiene cambiar el orden de las ecuaciones en los métodos iterativos?",o:["puede convertir un método convergente en divergente","ninguno","cambia la solución del sistema"],a:0,e:"El orden decide a partir de qué coeficiente se despeja cada incógnita; se puede perder la dominancia diagonal."},
];
