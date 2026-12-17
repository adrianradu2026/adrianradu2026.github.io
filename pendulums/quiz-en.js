// Quiz questions for the pendulums app (English). Exact period: T = 4√(L/g) K(sin(θ0/2)).
const G=9.80665,AGM=(a,b)=>{while(Math.abs(a-b)>1e-15){[a,b]=[(a+b)/2,Math.sqrt(a*b)];}return a;},
 TP=(L,d)=>4*Math.sqrt(L/G)*Math.PI/2/AGM(1,Math.cos(d*Math.PI/360));
const QUIZ=[
 {q:'In the harmonic model (small amplitudes), the period of a simple pendulum depends on…',o:['the length and g only','the length, g and the mass of the bob','the length, g and the amplitude'],a:0,
  e:'For sin θ ≈ θ the equation θ″ = −(g/L)θ gives T<sub>0</sub> = 2π√(L/g): neither the mass (it cancels in the equation of motion) nor the amplitude appear.'},
 {q:'At a large amplitude, the true period of the pendulum compared with the harmonic one T<sub>0</sub> is…',o:['longer','shorter','the same'],a:0,
  e:'Since sin θ < θ, the restoring torque is weaker than in the harmonic model, the pendulum is accelerated less and needs more time for an oscillation: T > T<sub>0</sub>, by 7.3% at 60° and 18% at 90°.'},
 {q:'Predict, then check in the table: all pendulums are released from θ<sub>0</sub> = 60°. The relative deviation (T − T<sub>0</sub>)/T<sub>0</sub> is…',o:['the same for all pendulums','largest for the longest pendulum','largest for the shortest pendulum'],a:0,
  e:'T = 4√(L/g) K(sin(θ<sub>0</sub>/2)) and T<sub>0</sub> = 2π√(L/g) have the same factor √(L/g), so their ratio depends only on θ<sub>0</sub>.'},
 {q:'Predict, then check in the table: at the same θ<sub>0</sub> = 60°, the absolute deviation T − T<sub>0</sub> is…',o:['largest for the longest pendulum','the same for all pendulums','largest for the shortest pendulum'],a:0,
  e:'The relative deviation is the same, so the absolute one, (T/T<sub>0</sub> − 1)·T<sub>0</sub>, grows with T<sub>0</sub>, that is as √L.'},
 {make(){return{q:'Measure in the app: N = 1, L<sub>max</sub> = 2 m, θ<sub>0</sub> = 90°. What is the numerical period T?',a:TP(2,90),u:'s',tol:0.005,
  e:`Read it in the table: T = ${qf(TP(2,90))} s, compared with T<sub>0</sub> = ${qf(2*Math.PI*Math.sqrt(2/G))} s in the harmonic model (accepted within 0.5%).`};}},
 {make(){return{q:'Measure in the app: N = 1, L<sub>max</sub> = 1 m, θ<sub>0</sub> = 45°. What is the numerical period T?',a:TP(1,45),u:'s',tol:0.005,
  e:`T = ${qf(TP(1,45))} s, about ${qf((TP(1,45)/(2*Math.PI/Math.sqrt(G))-1)*100,2)}% longer than T<sub>0</sub> = ${qf(2*Math.PI/Math.sqrt(G))} s (accepted within 0.5%).`};}},
 {make(){const L=qr(5,30)/10,T=2*Math.PI*Math.sqrt(L/G);return{q:`Calculate: what is the period of a pendulum of length L = ${qf(L)} m in the harmonic model? (g = 9.80665 m/s²)`,a:T,u:'s',tol:0.01,
  e:`T<sub>0</sub> = 2π√(L/g) = ${qf(T)} s. You can compare it with the T<sub>0</sub> column of the table.`};}},
 {make(){const N=qr(3,10),L=qr(10,30)/10,d=L/(2*(N-1))*100;return{q:`Calculate: N = ${N} pendulums with lengths in arithmetic progression and L<sub>max</sub> = ${qf(L)} m. The shortest one must be at least L<sub>max</sub>/2 long. What is the largest allowed step Δ, in cm?`,a:d,u:'cm',tol:0.01,
  e:`L<sub>N</sub> = L<sub>max</sub> − (N − 1)Δ ≥ L<sub>max</sub>/2 gives Δ ≤ L<sub>max</sub>/[2(N − 1)] = ${qf(d)} cm.`};}}
];
