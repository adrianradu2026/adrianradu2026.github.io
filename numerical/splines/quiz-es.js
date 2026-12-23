// Preguntas del cuestionario de la aplicación sobre splines y mínimos cuadrados (español).
const QUIZ=[
 {make(){const c=qr(470,500)/100;return{q:`Calcula la aceleración de la gravedad si el ajuste s = c₀ + c₁t + c₂t² da c₂ = ${qf(c)} m/s².`,a:2*c,u:"m/s²",tol:0.001,e:`s = gt²/2 ⇒ g = 2c₂ = ${qf(2*c)} m/s².`};}},
 {make(){const n=qr(4,20);return{q:`Calcula la media aritmética de los números 1, 2, …, ${n}, es decir, la recta de grado 0 que mejor se ajusta a esos valores.`,a:(n+1)/2,u:"",tol:0.001,e:`La media minimiza la suma de los cuadrados de las desviaciones: (${n} + 1)/2 = ${qf((n+1)/2)}.`};}},
 {make(){const n=qr(8,40),m=qr(1,3);return{q:`Calcula el número de grados de libertad n − m − 1 para ${n} puntos ajustados con un polinomio de grado ${m}.`,a:n-m-1,u:"",tol:0.001,e:`${n} − ${m} − 1 = ${n-m-1}.`};}},
 {make(){const k=qr(2,9);return{q:`Calcula: ¿cuántas veces debe crecer el número de puntos para que la incertidumbre de un coeficiente baje ${k} veces?`,a:k*k,u:"",tol:0.001,e:`La incertidumbre baja como 1/√n, así que n crece ${k}² = ${k*k} veces.`};}},
 {q:"¿Qué es el sobreajuste?",o:["un modelo demasiado flexible que aprende el ruido y predice mal datos nuevos","un ajuste de grado demasiado bajo","un error de redondeo"],a:0,e:"El error en los datos baja, pero el error de validación sube."},
 {q:"¿Qué condiciones unen los trozos de un spline cúbico en los nodos?",o:["la continuidad del valor, de la pendiente y de la segunda derivada","solo la continuidad del valor","la continuidad de la tercera derivada"],a:0,e:"El spline cúbico es de clase C²."},
 {q:"¿Por qué no se usa el spline de interpolación para datos con ruido?",o:["porque pasa exactamente por los puntos y sigue el ruido","porque no pasa por los puntos","porque no se puede calcular para más de 10 puntos"],a:0,e:"Sus derivadas oscilan mucho; para datos con ruido se usa un ajuste."},
 {q:"¿Qué indican unos residuos dispersos al azar alrededor de cero?",o:["que el modelo describe bien la forma de los datos","que el modelo es erróneo","que los datos no tienen ruido"],a:0,e:"Un patrón sistemático en los residuos indicaría que el modelo tiene una forma equivocada."},
];
