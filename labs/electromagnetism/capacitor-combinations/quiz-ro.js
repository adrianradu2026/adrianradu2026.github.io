// Întrebările quizului pentru laboratorul gruparea condensatoarelor (română).
const QUIZ=[
 {q:"Două condensatoare în serie. Capacitatea echivalentă este…",o:["mai mică decât cea mai mică dintre ele", "mai mare decât cea mai mare dintre ele", "suma celor două"],a:0,
  e:"1/C<sub>s</sub> = 1/C₁ + 1/C₂: pe ambele se află aceeași sarcină, iar tensiunile se adună."},
 {q:"Deviația maximă a unui galvanometru balistic este proporțională cu…",o:["sarcina totală care trece în timpul descărcării scurte", "curentul de la sfârșitul descărcării", "pătratul tensiunii condensatorului"],a:0,
  e:"Impulsul scurt de curent dă bobinei un impuls unghiular proporțional cu ∫I dt = q; abia după aceea acul se rotește."},
 {q:"Anticipează, apoi verifică: același condensator, dublezi tensiunea de încărcare. Deviația…",o:["se dublează", "devine de patru ori mai mare", "rămâne aceeași"],a:0,
  e:"q = CU, iar x ∝ q."},
 {q:"Anticipează, apoi verifică: C₁ și C₂ în paralel, față de C₁ singur, la aceeași tensiune, dau o deviație…",o:["mai mare", "mai mică", "egală"],a:0,
  e:"C<sub>p</sub> = C₁ + C₂, deci se înmagazinează și se eliberează mai multă sarcină."},
 {q:`Măsoară în aplicație: etalonează cu condensatorul etalon de 1 µF, apoi măsoară C₁ și C₂ în paralel (aceeași tensiune). Ce capacitate obții?`,a:1.15,u:"µF",tol:0.05,e:`C<sub>p</sub> = C₁ + C₂ ≈ 0,47 + 0,68 = 1,15 µF (se acceptă 5%: valorile reale diferă cu câteva procente de cele nominale).`},
 {q:`Măsoară în aplicație: C₁ și C₂ în serie. Ce capacitate obții?`,a:0.47*0.68/1.15,u:"µF",tol:0.05,e:`C<sub>s</sub> = C₁C₂/(C₁ + C₂) ≈ 0,278 µF (se acceptă 5%).`},
 {make(){const c1=qr(10,100)/100,c2=qr(10,100)/100,a=c1*c2/(c1+c2);return{q:`Calculează: cât este gruparea serie a lui C₁ = ${qf(c1)} µF și C₂ = ${qf(c2)} µF?`,a,u:"µF",tol:0.01,e:`C<sub>s</sub> = C₁C₂/(C₁ + C₂) = ${qf(a,3)} µF.`};}},
 {make(){const x0=qr(20,90),U0=qr(1,10),x=qr(10,95),U=qr(1,10),a=x*U0/(x0*U);return{q:`Calculează: etalonul de 1 µF încărcat la ${U0} V dă o deviație de ${x0} div; un condensator necunoscut încărcat la ${U} V dă ${x} div. Cât este capacitatea lui?`,a,u:"µF",tol:0.01,e:`k = (1 µF × ${U0} V)/${x0} div; C<sub>x</sub> = kx/U = ${qf(a,3)} µF.`};}}
];
