// Întrebările quizului pentru laboratorul caracteristica contorului Geiger–Müller (română).
const QUIZ=[
 {q:"Pe palier, viteza de numărare aproape că nu depinde de tensiune deoarece…",o:["fiecare particulă care ionizează gazul declanșează o descărcare completă, destul de mare ca să fie numărată", "sursa emite mai puține particule când tensiunea de pe tub este mărită", "numărătorul este saturat și nu poate număra mai repede de o anumită viteză"],a:0,
  e:"Peste cot toate impulsurile depășesc pragul numărătorului; mica pantă vine de la impulsurile false."},
 {q:"De ce nu trebuie mărită tensiunea dincolo de capătul palierului?",o:["apare descărcarea continuă, care deteriorează rapid tubul", "tubul nu mai numără și trebuie înlocuit cu unul nou", "sursa devine mai activă și viteza de numărare este falsificată"],a:0,
  e:"Vaporii de stingere nu mai pot opri descărcarea; tensiunea de lucru se alege în prima parte a palierului."},
 {q:"Prezice, apoi verifică: tubul îmbătrânit C, față de tubul nou A, are un palier…",o:["mai scurt și cu pantă mai mare", "mai lung și cu pantă mai mică", "identic ca lungime și pantă"],a:0,
  e:"Pe măsură ce vaporii de stingere se consumă, impulsurile false se înmulțesc: panta crește și palierul se scurtează."},
 {q:"Prezice, apoi verifică: muți sursa de pe raftul 1 pe raftul 3. Pragul și tensiunile palierului…",o:["rămân aceleași; scade doar viteza de numărare", "se mută la tensiuni mai mari; viteza de numărare scade", "se mută la tensiuni mai mici; viteza de numărare scade"],a:0,
  e:"Caracteristica este a tubului; sursa fixează doar câte particule intră prin fereastră."},
 {q:`Măsoară în aplicație: tubul A. La ce tensiune începe tubul să numere (tensiunea de prag)?`,a:340,u:"V",abs:18,e:`Circa 340 V pentru tubul A (se acceptă ±18 V: diferă cu câțiva volți de la o sesiune la alta, iar tensiunea se schimbă în pași de 10 V).`},
 {q:`Măsoară în aplicație: tubul A. Cât de lung este palierul, U₂ − U₁?`,a:240,u:"V",abs:40,e:`De la circa 400 V la circa 640 V: aproximativ 240 V (se acceptă ±40 V).`},
 {make(){const U1=qr(40,46)*10,U2=U1+qr(10,20)*10,n1=qr(80,200),n2=Math.round(n1*(1+qr(3,15)/100*(U2-U1)/100)*10)/10,a=(n2-n1)/((n1+n2)/2)/(U2-U1)*1e4;return{q:`Calculează: pe palier viteza este ${qf(n1,4)} s⁻¹ la ${U1} V și ${qf(n2,4)} s⁻¹ la ${U2} V. Cât este panta palierului, în procente la 100 V?`,a,u:"%/100 V",tol:0.02,e:`S = (n₂ − n₁)/n̄ · 100%/(U₂ − U₁) · 100 V = ${qf(a,3)} %/100 V, cu n̄ media celor două viteze.`};}},
 {make(){const N=qr(4,400)*100,a=100/Math.sqrt(N);return{q:`Calculează: înregistrezi N = ${N} impulsuri. Cât este incertitudinea statistică relativă, în procente?`,a,u:"%",tol:0.01,e:`σ/N = 1/√N = ${qf(a,3)}%.`};}}
];
