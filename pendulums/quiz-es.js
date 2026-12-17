// Preguntas del cuestionario para la aplicación de péndulos (español). Periodo exacto: T = 4√(L/g) K(sen(θ0/2)).
const G=9.80665,AGM=(a,b)=>{while(Math.abs(a-b)>1e-15){[a,b]=[(a+b)/2,Math.sqrt(a*b)];}return a;},
 TP=(L,d)=>4*Math.sqrt(L/G)*Math.PI/2/AGM(1,Math.cos(d*Math.PI/360));
const QUIZ=[
 {q:'En el modelo armónico (amplitudes pequeñas), el periodo del péndulo simple depende…',o:['solo de la longitud y de g','de la longitud, de g y de la masa','de la longitud, de g y de la amplitud'],a:0,
  e:'Con sen θ ≈ θ, la ecuación θ″ = −(g/L)θ da T<sub>0</sub> = 2π√(L/g): no aparecen ni la masa (se simplifica en la ecuación de movimiento) ni la amplitud.'},
 {q:'Con una amplitud grande, el periodo real del péndulo, comparado con el armónico T<sub>0</sub>, es…',o:['mayor','menor','el mismo'],a:0,
  e:'Como sen θ < θ, el momento recuperador es menor que en el modelo armónico, el péndulo se acelera menos y necesita más tiempo para una oscilación: T > T<sub>0</sub>, un 7,3% a 60° y un 18% a 90°.'},
 {q:'Predice y luego comprueba en la tabla: todos los péndulos se sueltan desde θ<sub>0</sub> = 60°. La desviación relativa (T − T<sub>0</sub>)/T<sub>0</sub> es…',o:['la misma para todos los péndulos','máxima para el péndulo más largo','máxima para el péndulo más corto'],a:0,
  e:'T = 4√(L/g) K(sen(θ<sub>0</sub>/2)) y T<sub>0</sub> = 2π√(L/g) tienen el mismo factor √(L/g), así que su cociente depende solo de θ<sub>0</sub>.'},
 {q:'Predice y luego comprueba en la tabla: con el mismo θ<sub>0</sub> = 60°, la desviación absoluta T − T<sub>0</sub> es…',o:['máxima para el péndulo más largo','la misma para todos los péndulos','máxima para el péndulo más corto'],a:0,
  e:'La desviación relativa es la misma, así que la absoluta, (T/T<sub>0</sub> − 1)·T<sub>0</sub>, crece con T<sub>0</sub>, es decir, como √L.'},
 {make(){return{q:'Mide en la aplicación: N = 1, L<sub>max</sub> = 2 m, θ<sub>0</sub> = 90°. ¿Cuál es el periodo numérico T?',a:TP(2,90),u:'s',tol:0.005,
  e:`Se lee en la tabla: T = ${qf(TP(2,90))} s, frente a T<sub>0</sub> = ${qf(2*Math.PI*Math.sqrt(2/G))} s en el modelo armónico (se acepta un 0,5%).`};}},
 {make(){return{q:'Mide en la aplicación: N = 1, L<sub>max</sub> = 1 m, θ<sub>0</sub> = 45°. ¿Cuál es el periodo numérico T?',a:TP(1,45),u:'s',tol:0.005,
  e:`T = ${qf(TP(1,45))} s, alrededor de un ${qf((TP(1,45)/(2*Math.PI/Math.sqrt(G))-1)*100,2)}% mayor que T<sub>0</sub> = ${qf(2*Math.PI/Math.sqrt(G))} s (se acepta un 0,5%).`};}},
 {make(){const L=qr(5,30)/10,T=2*Math.PI*Math.sqrt(L/G);return{q:`Calcula: ¿cuál es el periodo de un péndulo de longitud L = ${qf(L)} m en el modelo armónico? (g = 9,80665 m/s²)`,a:T,u:'s',tol:0.01,
  e:`T<sub>0</sub> = 2π√(L/g) = ${qf(T)} s. Puedes compararlo con la columna T<sub>0</sub> de la tabla.`};}},
 {make(){const N=qr(3,10),L=qr(10,30)/10,d=L/(2*(N-1))*100;return{q:`Calcula: N = ${N} péndulos con longitudes en progresión aritmética y L<sub>max</sub> = ${qf(L)} m. El más corto debe medir al menos L<sub>max</sub>/2. ¿Cuál es el paso máximo permitido Δ, en cm?`,a:d,u:'cm',tol:0.01,
  e:`L<sub>N</sub> = L<sub>max</sub> − (N − 1)Δ ≥ L<sub>max</sub>/2 da Δ ≤ L<sub>max</sub>/[2(N − 1)] = ${qf(d)} cm.`};}}
];
