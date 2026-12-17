// Quiz questions for the coupled oscillators app (English).
const QUIZ=[
 {q:'In a normal mode of the system of coupled oscillators…',o:['all bodies oscillate with the same frequency, in phase or in antiphase','each body oscillates with its own frequency, independently of the others','only one body moves, while all the others stay at rest'],a:0,
  e:'A normal mode is a solution η = U cos ωt: all displacements are proportional to the same cosine, so all the bodies pass through equilibrium and through the extreme positions at the same moments.'},
 {q:'Any motion of the system (starting from rest, from arbitrary positions) is…',o:['a superposition of the normal modes','always a single normal mode','a non-periodic motion that cannot be described by modes'],a:0,
  e:'The normal coordinates q = U<sup>T</sup>Mη decouple the equations: each q<sub>n</sub> is a pure cosine, and the displacements are linear combinations of them. When several modes are present, they beat against each other.'},
 {q:'Predict, then check: N = 2, equal masses and equal springs. In which mode do the two bodies move in phase (in the same direction at the same time)?',o:['in mode 1, the one with the lower frequency','in mode 2, the one with the higher frequency','in neither mode'],a:0,
  e:'In mode 1 the bodies move together and the middle spring is never deformed, so the frequency is lower, ω = √(k/m). In mode 2 they move in antiphase and the middle spring works too: ω = √(3k/m).'},
 {q:'Predict, then check: N = 2, equal masses and springs. You double both masses, keeping the springs. The normal frequencies…',o:['decrease by a factor √2','are reduced to a half','do not change'],a:0,
  e:'All frequencies scale as √(k/m): doubling the masses divides them by √2 (and multiplies the periods by √2).'},
 {q:'Measure in the app: N = 1, m<sub>1</sub> = 0.5 kg, k<sub>1</sub> = k<sub>2</sub> = 10 N/m. What is the angular frequency ω of the (only) normal mode?',a:Math.sqrt(40),u:'rad/s',tol:0.01,
  e:'Both springs pull the body back, so the effective constant is k<sub>1</sub> + k<sub>2</sub> and ω = √((k<sub>1</sub> + k<sub>2</sub>)/m) = √40 ≈ 6.325 rad/s (accepted within 1%).'},
 {q:'Measure in the app: N = 2, m<sub>1</sub> = m<sub>2</sub> = 0.5 kg, k<sub>1</sub> = k<sub>2</sub> = k<sub>3</sub> = 10 N/m. What is the angular frequency of mode 2?',a:Math.sqrt(60),u:'rad/s',tol:0.01,
  e:'In antiphase each body is pulled by the wall spring and by the middle spring stretched twice as much: ω = √(3k/m) = √60 ≈ 7.746 rad/s (accepted within 1%).'},
 {make(){const N=qr(2,5),n=qr(1,N),k=qr(2,20),m=qr(5,100)/100,w=2*Math.sqrt(k/m)*Math.sin(n*Math.PI/(2*N+2));return{q:`Calculate: N = ${N} equal bodies, m = ${qf(m)} kg each, joined by ${N+1} equal springs, k = ${k} N/m, between two walls. What is the angular frequency of mode n = ${n}?`,a:w,u:'rad/s',tol:0.01,
  e:`ω<sub>n</sub> = 2√(k/m) sin[nπ/(2N + 2)] = ${qf(w)} rad/s. You can check it in the app with the same parameters.`};}},
 {make(){const m=qr(5,100)/100,k1=qr(2,20),k2=qr(2,20),T=2*Math.PI*Math.sqrt(m/(k1+k2));return{q:`Calculate: one body, m = ${qf(m)} kg, between two springs with k<sub>1</sub> = ${k1} N/m and k<sub>2</sub> = ${k2} N/m attached to fixed walls. What is the period of the oscillations?`,a:T,u:'s',tol:0.01,
  e:`The springs act in parallel: T = 2π√(m/(k<sub>1</sub> + k<sub>2</sub>)) = ${qf(T)} s.`};}}
];
