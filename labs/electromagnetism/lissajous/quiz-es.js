// Preguntas del cuestionario para el laboratorio de las figuras de Lissajous (español).
const QUIZ=[
 {q:"Frecuencias iguales, amplitudes iguales en la pantalla y un desfase de 90°. La figura es…",o:["una circunferencia", "un segmento sobre una diagonal", "un ocho"],a:0,
  e:"Para ω<sub>x</sub> = ω<sub>y</sub> la trayectoria es una elipse; con φ = π/2 sus ejes son OX y OY, y con A = B se convierte en una circunferencia."},
 {q:"Si la razón de frecuencias es irracional, la trayectoria…",o:["no se cierra nunca y va llenando todo el rectángulo", "es siempre una elipse, más o menos alargada", "es un segmento recto sobre una de las diagonales"],a:0,
  e:"El movimiento es periódico, con trayectoria cerrada, solo cuando ν<sub>y</sub>/ν<sub>x</sub> es un cociente de enteros."},
 {q:"Predice y luego comprueba (modo Teoría): ν<sub>y</sub> : ν<sub>x</sub> = 2 : 1. La figura toca el lado superior de su rectángulo…",o:["dos veces, y el lado derecho una vez", "una vez, y el lado derecho dos veces", "dos veces, y el lado derecho dos veces"],a:0,
  e:"En un periodo común y completa 2 oscilaciones y x una: ν<sub>y</sub>/ν<sub>x</sub> = n<sub>x</sub>/n<sub>y</sub> = 2/1."},
 {q:"Predice y luego comprueba (modo Laboratorio): cuanto más se acerca la razón de frecuencias al valor exacto, la figura…",o:["gira cada vez más despacio", "gira cada vez más deprisa", "se encoge hacia el centro"],a:0,
  e:"Un pequeño desajuste actúa como un desfase que cambia lentamente; un ciclo completo dura 1/|n<sub>y</sub>ν<sub>y</sub> − n<sub>x</sub>ν<sub>x</sub>|."},
 {q:`Mide en la aplicación: modo Teoría, ν<sub>y</sub> : ν<sub>x</sub> = 3 : 2, φ = 90°. ¿Cuántas veces toca la figura el lado superior de su rectángulo?`,a:3,u:"",abs:0.01,e:`n<sub>x</sub> = 3: y completa tres oscilaciones en el periodo común (y la figura toca el lado derecho dos veces).`},
 {q:`Mide en la aplicación: modo Laboratorio. Con ν<sub>x</sub> cerca de 500 Hz, ajusta ν<sub>y</sub> hasta que la figura con dos contactos en el lado superior y uno en el lado derecho quede quieta, y mide ambas frecuencias con el frecuencímetro. ¿Cuánto vale ν<sub>y</sub>/ν<sub>x</sub>?`,a:2,u:"",tol:0.004,e:`ν<sub>y</sub>/ν<sub>x</sub> = n<sub>x</sub>/n<sub>y</sub> = 2 (se acepta un 0,4%; usa el tiempo de puerta de 10 s).`},
 {make(){const R=[[1,2],[2,1],[1,3],[3,1],[2,3],[3,2],[3,4],[4,3]][qr(0,7)],nx=R[0],ny=R[1],fx=qr(10,50)*12,a=fx*nx/ny;return{q:`Calcula: ν<sub>x</sub> = ${fx} Hz; la figura estable tiene ${nx} punto(s) de contacto con el lado superior y ${ny} con el lado derecho. ¿Cuánto vale ν<sub>y</sub>?`,a,u:"Hz",tol:0.005,e:`ν<sub>y</sub> = ν<sub>x</sub>·n<sub>x</sub>/n<sub>y</sub> = ${qf(a,4)} Hz.`};}},
 {make(){const fx=qr(500,1500),df=qr(2,40)/100,a=1/df;return{q:`Calcula: ν<sub>x</sub> = ${fx} Hz y ν<sub>y</sub> = ${qf(fx+df,6)} Hz. ¿Cuánto tarda la elipse en recorrer un ciclo completo de formas?`,a,u:"s",tol:0.01,e:`T = 1/|ν<sub>y</sub> − ν<sub>x</sub>| = ${qf(a,3)} s.`};}}
];
