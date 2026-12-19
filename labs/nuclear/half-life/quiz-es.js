// Preguntas del cuestionario para el laboratorio del periodo de semidesintegración (español).
const QUIZ=[
 {q:"¿Qué permanece constante durante la desintegración de una muestra radiactiva?",o:["la fracción de núcleos que se desintegran en cada intervalo igual de tiempo","el número de núcleos que se desintegran cada segundo","la actividad de la muestra"],a:0,
  e:"La probabilidad de desintegración por unidad de tiempo, λ, no depende de la edad del núcleo."},
 {q:"¿Por qué hay que restar el fondo antes de representar ln N frente a t?",o:["si no, los puntos del final tienden a una constante y la recta se curva","el fondo crece con el tiempo","porque el tubo Geiger–Müller no cuenta el fondo"],a:0,
  e:"Solo la cuenta neta disminuye exponencialmente; el fondo es constante."},
 {q:"Predice y luego comprueba: irradias la plata 1 minuto en lugar de 20 minutos. ¿Qué cambia?",o:["aumenta el peso de la componente corta respecto a la larga","cambian los periodos","desaparece la componente corta"],a:0,
  e:"La componente corta se satura enseguida; la larga necesita mucho tiempo."},
 {q:"Predice y luego comprueba: ¿cómo es la gráfica de ln(N − N<sub>f</sub>) para la plata?",o:["curva al principio y luego una recta","una sola recta","una parábola con un máximo"],a:0,
  e:"Dos exponenciales con constantes distintas: al final solo queda la larga."},
 {q:`Mide en la aplicación: el periodo de semidesintegración del bario-137m.`,a:153,u:"s",tol:0.04,e:`Unos 153 s (2,55 min).`},
 {q:`Mide en la aplicación: el periodo de la componente corta de la plata.`,a:24.6,u:"s",tol:0.08,e:`Unos 24,6 s (Ag-110).`},
 {make(){const T=qr(20,300),t=qr(1,6)*T,N0=qr(2000,20000),N=N0*Math.pow(0.5,t/T);return{q:`Calcula: una muestra da al principio ${N0} impulsos por intervalo. T½ = ${T} s. ¿Cuántos impulsos por intervalo da después de ${t} s (sin fondo)?`,a:N,u:"",tol:0.01,e:`N = N₀·2<sup>−t/T½</sup> = ${qf(N)}.`};}},
 {make(){const T=qr(30,400),dt=qr(30,200),r=Math.pow(0.5,dt/T),N1=qr(3000,9000),N2=Math.round(N1*r);return{q:`Calcula: dos intervalos iguales, separados ${dt} s, dan ${N1} y ${N2} impulsos netos. ¿Cuánto vale T½?`,a:dt*Math.LN2/Math.log(N1/N2),u:"s",tol:0.02,e:`T½ = Δt·ln 2/ln(N₁/N₂) ≈ ${qf(dt*Math.LN2/Math.log(N1/N2))} s.`};}}
];
