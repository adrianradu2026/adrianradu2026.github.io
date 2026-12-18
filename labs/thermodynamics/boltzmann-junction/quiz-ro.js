// Întrebările quizului pentru laboratorul constanta Boltzmann (română).
const QUIZ=[
 {q:"În polarizare directă, curentul joncțiunii crește cu tensiunea…",o:["exponențial: I ∝ e<sup>eU/(nkT)</sup>", "liniar", "ca pătratul tensiunii"],a:0,
  e:"Tensiunea coboară bariera, iar numărul purtătorilor care o pot trece crește cu un factor Boltzmann."},
 {q:"Cum se obține constanta Boltzmann din măsurători?",o:["din panta dreptei ln I în funcție de U, care este e/(nkT)", "din ordonata la origine a dreptei ln I în funcție de U, care este ln I<sub>s</sub>", "din cel mai mare curent măsurat la temperatura cea mai mare"],a:0,
  e:"k = e/(nT·pantă); scara necunoscută a curentului doar deplasează dreapta."},
 {q:"Prezice, apoi verifică: aceeași probă la o temperatură mai mare. Dreapta ln I(U)…",o:["este mai sus și mai puțin înclinată", "este mai jos și mai înclinată", "nu se schimbă"],a:0,
  e:"Curentul de saturație crește puternic cu temperatura, iar panta e/(nkT) scade."},
 {q:"Prezice, apoi verifică: proba cu n = 1,1 în loc de n = 1, aceeași temperatură. Panta lui ln I(U)…",o:["este cu circa 9% mai mică", "este cu circa 10% mai mare", "este aceeași"],a:0,
  e:"Panta este e/(nkT): cu n = 1,1 devine de 1,1 ori mai mică, adică cu circa 9,1% mai mică."},
 {q:`Măsoară în aplicație: ce valoare a constantei Boltzmann obții din panta lui ln I(U)?`,a:1.381,u:"× 10⁻²³ J/K",tol:0.03,e:`k = 1,381 × 10⁻²³ J/K (se acceptă 3%).`},
 {q:`Măsoară în aplicație: proba cu n = 1 la 300 K. Cu câți milivolți trebuie să crească tensiunea pentru ca intensitatea curentului să crească de zece ori?`,a:Math.LN10*0.08617333*300,u:"mV",tol:0.04,e:`ΔU = ln 10·kT/e = 2,303 × 25,85 mV ≈ 59,5 mV (se acceptă 4%).`},
 {make(){const T=qr(250,400),a=0.08617333*T;return{q:`Calculează: cât este tensiunea termică kT/e la T = ${T} K? (k/e = 8,617 × 10⁻⁵ V/K)`,a,u:"mV",tol:0.01,e:`kT/e = ${qf(a,4)} mV.`};}},
 {make(){const n=[1,1.05,1.1][qr(0,2)],T=[285,300,315,330][qr(0,3)],dU=qr(20,120),a=Math.exp(dU/(n*0.08617333*T));return{q:`Calculează: joncțiune cu n = ${qf(n)} la T = ${T} K. De câte ori crește curentul când tensiunea crește cu ${dU} mV?`,a,u:"",tol:0.02,e:`I₂/I₁ = e<sup>ΔU/(nkT/e)</sup> = ${qf(a,3)}.`};}}
];
