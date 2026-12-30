// Întrebările quizului pentru laboratorul pendulul de torsiune (română).
const W0=2*Math.PI/1.9,DL=I=>0.05+2*I*I,TD=I=>2*Math.PI/Math.sqrt(W0*W0-DL(I)**2);
const QUIZ=[
 {q:"Timpul de relaxare τ = 1/δ este timpul în care amplitudinea oscilațiilor libere…",o:["scade de e ≈ 2,72 ori", "scade practic la zero", "scade la jumătate"],a:0,
  e:"A = A<sub>0</sub>e<sup>−δt</sup>, deci după τ = 1/δ amplitudinea este A<sub>0</sub>/e ≈ 0,37A<sub>0</sub>."},
 {q:"La amortizarea critică (δ = ω<sub>0</sub>), pendulul lăsat liber dintr-o deviere…",o:["revine cel mai repede la echilibru, fără să-l depășească", "oscilează de multe ori, cu o perioadă foarte lungă", "nu mai revine la echilibru, oricât ai aștepta"],a:0,
  e:"La δ = ω<sub>0</sub> mișcarea devine aperiodică, iar revenirea este cea mai rapidă posibilă fără trecere prin zero; la o amortizare și mai mare (supraamortizare) revenirea devine din nou mai lentă."},
 {q:"Prezice, apoi verifică: mărești curentul de frânare de la 0,2 A la 0,6 A. Curba de rezonanță…",o:["devine mai joasă și mai lată", "devine mai înaltă și mai îngustă", "se deplasează la frecvențe mult mai mari"],a:0,
  e:"Amortizarea crește ca δ = δ<sub>0</sub> + cI²; A<sub>max</sub> ≈ A<sub>e</sub>ω<sub>0</sub>/(2δ) scade, iar lărgimea Δω ≈ 2δ crește. Pulsația de rezonanță Ω<sub>r</sub> = √(ω<sub>0</sub>² − 2δ²) scade doar puțin."},
 {q:"Prezice, apoi verifică: excitezi pendulul la o frecvență mult peste rezonanță. Defazajul dintre excitator și roată tinde spre…",o:["180°", "90°", "0°"],a:0,
  e:"tg φ<sub>0</sub> = 2δΩ/(ω<sub>0</sub>² − Ω²): pentru Ω ≫ ω<sub>0</sub> defazajul tinde spre π, roata se mișcă în antifază cu excitatorul, cu o amplitudine mică."},
 {make(){const a=TD(0.2);return{q:`Măsoară în aplicație: curentul de frânare 0,20 A, oscilații libere. Cât este perioada oscilațiilor?`,a,u:"s",tol:0.02,e:`T = 2π/√(ω<sub>0</sub>² − δ²) ≈ ${qf(a,3)} s, aproape perioada proprie de 1,9 s, fiindcă amortizarea este mică (se acceptă 2%: frecvența proprie a instrumentului poate diferi cu 1%). Folosește distanța medie dintre multe maxime.`};}},
 {make(){const a=DL(0.4)*TD(0.4);return{q:`Măsoară în aplicație: curentul de frânare 0,40 A, oscilații libere. Cât este decrementul logaritmic Λ = ln(A<sub>n</sub>/A<sub>n+1</sub>)?`,a,u:"",tol:0.06,e:`Λ = δT ≈ ${qf(a,3)} (se acceptă 6%). Ia-l din panta lui ln A în funcție de t (−δ) înmulțită cu perioada, nu dintr-o singură pereche de maxime.`};}},
 {make(){const L=qr(5,80)/100,T=qr(180,200)/100,a=T/L;return{q:`Calculează: decrementul logaritmic este Λ = ${qf(L)}, iar perioada T = ${qf(T)} s. Cât este timpul de relaxare τ = 1/δ?`,a,u:"s",tol:0.01,e:`δ = Λ/T, deci τ = T/Λ = ${qf(a,3)} s.`};}},
 {make(){const d=qr(5,30)/100,a=0.5*W0/(2*d);return{q:`Calculează: perioada proprie 1,9 s (ω<sub>0</sub> = ${qf(W0,4)} rad/s), amplitudinea excitatorului 0,5 div, coeficientul de amortizare δ = ${qf(d)} s⁻¹. Cât este amplitudinea la rezonanță (amortizare mică), în diviziuni?`,a,u:"div",tol:0.01,e:`A<sub>max</sub> ≈ A<sub>e</sub>ω<sub>0</sub>/(2δ) = Q·A<sub>e</sub> = ${qf(a,3)} div. Peste circa 20 div roata ar lovi opritoarele scalei.`};}}
];
