// Întrebările quizului pentru aplicația cu distribuția Maxwell (română).
const KB=1.380649e-23,NA=6.02214076e23,GAS={H2:2.016,He:4.0026,CH4:16.043,N2:28.014,O2:31.998,Ar:39.948,CO2:44.009},
 VP=(M,T)=>Math.sqrt(2*KB*T*NA/(M*1e-3)),
 ERF=x=>{const t=1/(1+0.5*x);return 1-t*Math.exp(-x*x-1.26551223+t*(1.00002368+t*(0.37409196+t*(0.09678418+t*(-0.18628806+t*(0.27886807+t*(-1.13520398+t*(1.48851587+t*(-0.82215223+t*0.17087277)))))))));},
 PC=x=>ERF(x)-2/Math.sqrt(Math.PI)*x*Math.exp(-x*x);   // P(speed < x·vp)
const QUIZ=[
 {q:'Când temperatura gazului crește, curba Maxwell f(v)…',o:['se deplasează spre viteze mai mari și devine mai joasă și mai lată','se deplasează spre viteze mai mari și devine mai înaltă','își păstrează forma; se schimbă doar numărul de molecule'],a:0,
  e:'Vitezele caracteristice cresc ca √T; cum aria de sub f(v) este mereu 1 (este o densitate de probabilitate), o curbă mai lată trebuie să fie și mai joasă.'},
 {q:'Cele trei viteze caracteristice sunt în ordinea…',o:['v<sub>p</sub> < ⟨v⟩ < v<sub>rms</sub>','⟨v⟩ < v<sub>p</sub> < v<sub>rms</sub>','v<sub>rms</sub> < ⟨v⟩ < v<sub>p</sub>'],a:0,
  e:'v<sub>p</sub> : ⟨v⟩ : v<sub>rms</sub> = √2 : √(8/π) : √3 = 1 : 1,128 : 1,225, pentru orice gaz și orice temperatură. Coada lungă a distribuției spre viteze mari trage media și mai ales valoarea pătratică medie peste maxim.'},
 {q:'Prezice, apoi verifică: la aceeași temperatură, față de O<sub>2</sub> (32 g/mol), moleculele de H<sub>2</sub> (2 g/mol) sunt în medie…',o:['de 4 ori mai rapide','de 16 ori mai rapide','la fel de rapide, fiindcă T este aceeași'],a:0,
  e:'La aceeași T energia cinetică medie este aceeași, deci vitezele sunt proporționale cu 1/√M: √(32/2) = 4.'},
 {q:'Prezice, apoi verifică cu „Extrage molecule”: pe măsură ce crește numărul N de molecule extrase, fracțiunea găsită în [v<sub>1</sub>, v<sub>2</sub>]…',o:['se apropie de probabilitatea exactă, cu fluctuații care scad ca 1/√N','rămâne departe de valoarea exactă','devine exact egală cu ea după câteva sute de molecule'],a:0,
  e:'Este un eșantion aleator: abaterea de la P este de ordinul √(P(1 − P)/N), deci cu de 100 de ori mai multe molecule devine de circa 10 ori mai mică, dar nu dispare niciodată exact.'},
 {make(){const v=Math.sqrt(3*KB*500*NA/(GAS.N2*1e-3));return{q:'Măsoară în aplicație: N<sub>2</sub>, T = 500 K. Cât este viteza pătratică medie v<sub>rms</sub>?',a:v,u:'m/s',tol:0.01,
  e:`v<sub>rms</sub> = √(3k<sub>B</sub>T/m) = √(3RT/M) ≈ ${qf(v)} m/s (se acceptă 1%).`};}},
 {make(){const P=PC(420/VP(GAS.N2,300));return{q:'Măsoară în aplicație: N<sub>2</sub>, T = 300 K, v<sub>1</sub> = 0, v<sub>2</sub> = 420 m/s. Cât este probabilitatea P(v<sub>1</sub>, v<sub>2</sub>)?',a:P,u:'',abs:0.005,
  e:`v<sub>2</sub> este apropiată de v<sub>p</sub> ≈ 422 m/s; P(v < x v<sub>p</sub>) = erf(x) − (2/√π)x e<sup>−x²</sup> ≈ ${qf(P,3)} (se acceptă ±0,005). Mai puțin de jumătate dintre molecule sunt mai lente decât viteza cea mai probabilă.`};}},
 {make(){const g=Object.keys(GAS)[qr(0,6)],T=qr(5,200)*10,v=VP(GAS[g],T);return{q:`Calculează: cât este viteza cea mai probabilă v<sub>p</sub> a moleculelor de ${g.replace(/(\d)/,'<sub>$1</sub>')} (M = ${qf(GAS[g],5)} g/mol) la T = ${T} K?`,a:v,u:'m/s',tol:0.01,
  e:`v<sub>p</sub> = √(2k<sub>B</sub>T/m) = √(2RT/M) = ${qf(v)} m/s.`};}},
 {make(){const g=Object.keys(GAS)[qr(0,6)],T=qr(5,200)*10,v=VP(GAS[g],T)*2/Math.sqrt(Math.PI);return{q:`Calculează: cât este viteza medie ⟨v⟩ a moleculelor de ${g.replace(/(\d)/,'<sub>$1</sub>')} (M = ${qf(GAS[g],5)} g/mol) la T = ${T} K?`,a:v,u:'m/s',tol:0.01,
  e:`⟨v⟩ = √(8k<sub>B</sub>T/(πm)) = √(8RT/(πM)) = ${qf(v)} m/s.`};}}
];
