// Preguntas del cuestionario para el laboratorio de la constante de torsión (español).
const GM={st:79e9,br:37e9,cu:45e9,al:26e9,w:161e9},GV=9.8055,R=0.04,KW=(G,d,L)=>Math.PI*G*(d/1000)**4/(32*L/100),
 ANG=(G,d,L,m)=>2*m/1000*GV*R/KW(G,d,L)*180/Math.PI,KEYS=["st","br","cu","al","w"];
const QUIZ=[
 {q:"Para un hilo de diámetro d y longitud L, la constante de torsión es K = πGd⁴/(32L). Si duplicas el diámetro, K…",o:["se hace 16 veces mayor", "se duplica", "se hace 4 veces mayor"],a:0,
  e:"K ∝ d⁴: las capas exteriores del hilo son las más cizalladas y las que más contribuyen; duplicar d multiplica K por 2⁴ = 16. Por eso d debe medirse con la mayor precisión: 4Δd/d entra en la incertidumbre de G."},
 {q:"Las dos masas actúan sobre el tambor mediante hilos que tiran en sentidos opuestos. Esta disposición…",o:["produce un par puro, sin fuerza resultante sobre el hilo", "duplica la tensión del hilo y lo hace más rígido", "elimina el error de cero de la aguja en el dial"],a:0,
  e:"Dos fuerzas iguales, opuestas y paralelas en los extremos de un diámetro forman un par: tuercen el hilo sin tirar de él lateralmente."},
 {q:"Predice y luego comprueba: mismo material y mismo diámetro, pero la longitud del hilo se duplica (25 cm → 50 cm). Con las mismas masas, el ángulo de torsión…",o:["se duplica", "se reduce a la mitad", "no cambia"],a:0,
  e:"K ∝ 1/L, así que un hilo más largo es más blando a la torsión: el mismo momento produce el doble de ángulo."},
 {q:"Predice y luego comprueba: representas el momento M frente a la lectura α del dial. La recta…",o:["tiene pendiente K y puede no pasar por el origen", "tiene pendiente K y debe pasar exactamente por el origen", "no es una recta, sino una parábola por el origen"],a:0,
  e:"M = K(α − α<sub>0</sub>): la pendiente es K, y la ordenada en el origen solo refleja el error de cero desconocido de la aguja, que la regresión elimina."},
 {make(){const a=ANG(GM.st,2,50,100);return{q:`Mide en la aplicación: acero, d = 2,0 mm, L = 50 cm, 100 g en cada platillo. ¿Cuántos grados gira la aguja respecto a su posición de cero (leída con los platillos vacíos)?`,a,u:"°",tol:0.02,e:`K = πGd⁴/(32L) ≈ 0,248 N·m/rad y M = 2mgR ≈ 0,0784 N·m, así que α = M/K ≈ ${qf(a,3)}° (se acepta un 2%).`};}},
 {make(){const a=ANG(GM.br,1.5,30,50);return{q:`Mide en la aplicación: latón, d = 1,5 mm, L = 30 cm, 50 g en cada platillo. ¿Cuántos grados gira la aguja respecto a su posición de cero?`,a,u:"°",tol:0.02,e:`α = 2mgR/K con K = πGd⁴/(32L), G = 37 GPa: α ≈ ${qf(a,3)}° (se acepta un 2%).`};}},
 {make(){const i=qr(0,4),N=["acero", "latón", "cobre", "aluminio", "wolframio"][i],d=[1,1.5,2,2.5,3][qr(0,4)],L=qr(4,20)*5,a=KW(GM[KEYS[i]],d,L)*1000;return{q:`Calcula: ¿cuál es la constante de torsión de un hilo de ${N} (G = ${GM[KEYS[i]]/1e9} GPa) con d = ${qf(d)} mm y L = ${L} cm, en 10⁻³ N·m/rad?`,a,u:"× 10⁻³ N·m/rad",tol:0.01,e:`K = πGd⁴/(32L) = ${qf(a,3)} × 10⁻³ N·m/rad.`};}},
 {make(){const d=[1,1.5,2,2.5,3][qr(0,4)],L=qr(4,20)*5,K=+KW(GM[KEYS[qr(0,4)]],d,L).toPrecision(3),a=32*K*L/100/(Math.PI*(d/1000)**4)/1e9;return{q:`Calcula: un hilo con d = ${qf(d)} mm y L = ${L} cm tiene la constante de torsión medida K = ${qf(K,3)} N·m/rad. ¿Cuál es el módulo de cizalladura de su material?`,a,u:"GPa",tol:0.01,e:`G = 32KL/(πd⁴) = ${qf(a,3)} GPa.`};}}
];
