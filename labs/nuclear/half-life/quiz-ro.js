// Întrebările quizului pentru laboratorul timpului de înjumătățire (română).
const QUIZ=[
 {q:"Ce rămâne constant în timpul dezintegrării unei probe radioactive?",o:["fracțiunea de nuclee care se dezintegrează în fiecare interval egal de timp","numărul de nuclee care se dezintegrează în fiecare secundă","activitatea probei"],a:0,
  e:"Probabilitatea de dezintegrare pe unitatea de timp, λ, nu depinde de vârsta nucleului."},
 {q:"De ce trebuie scăzut fondul înainte de a trasa ln N în funcție de t?",o:["altfel punctele de la sfârșit tind spre o constantă, iar dreapta se curbează","fondul crește în timp","pentru că tubul Geiger–Müller nu numără fondul"],a:0,
  e:"Doar numărul net scade exponențial; fondul este constant."},
 {q:"Prezice, apoi verifică: iradiezi argintul 1 minut în loc de 20 de minute. Ce se schimbă?",o:["crește ponderea componentei scurte față de cea lungă","se schimbă timpii de înjumătățire","dispare componenta scurtă"],a:0,
  e:"Componenta scurtă se saturează repede, cea lungă are nevoie de mult timp."},
 {q:"Prezice, apoi verifică: cum arată graficul ln(N − N<sub>f</sub>) pentru argint?",o:["curbat la început, apoi o dreaptă","o singură dreaptă","o parabolă cu maxim"],a:0,
  e:"Două exponențiale cu constante diferite: la sfârșit rămâne doar cea lungă."},
 {q:`Măsoară în aplicație: timpul de înjumătățire al bariului-137m.`,a:153,u:"s",tol:0.04,e:`Aproximativ 153 s (2,55 min).`},
 {q:`Măsoară în aplicație: timpul de înjumătățire al componentei scurte a argintului.`,a:24.6,u:"s",tol:0.08,e:`Aproximativ 24,6 s (Ag-110).`},
 {make(){const T=qr(20,300),t=qr(1,6)*T,N0=qr(2000,20000),N=N0*Math.pow(0.5,t/T);return{q:`Calculează: o probă are la început ${N0} impulsuri pe interval. T½ = ${T} s. Câte impulsuri pe interval are după ${t} s (fără fond)?`,a:N,u:"",tol:0.01,e:`N = N₀·2<sup>−t/T½</sup> = ${qf(N)}.`};}},
 {make(){const T=qr(30,400),dt=qr(30,200),r=Math.pow(0.5,dt/T),N1=qr(3000,9000),N2=Math.round(N1*r);return{q:`Calculează: două intervale egale, la ${dt} s distanță, dau ${N1} și ${N2} impulsuri nete. Cât este T½?`,a:dt*Math.LN2/Math.log(N1/N2),u:"s",tol:0.02,e:`T½ = Δt·ln 2/ln(N₁/N₂) ≈ ${qf(dt*Math.LN2/Math.log(N1/N2))} s.`};}}
];
