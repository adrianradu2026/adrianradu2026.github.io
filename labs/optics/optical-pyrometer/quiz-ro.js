// Întrebările quizului pentru laboratorul pirometrul optic (română).
const C2=1.4388e-2,LAM=650e-9,TB=(T,e)=>1/(1/T-LAM/C2*Math.log(e));
const QUIZ=[
 {q:"Pentru un corp care nu este corp negru (ε < 1), temperatura de strălucire T<sub>b</sub> măsurată de pirometru este…",o:["mai mică decât temperatura reală", "mai mare decât temperatura reală", "egală cu temperatura reală"],a:0,
  e:"Corpul radiază de ε ori mai puțin decât un corp negru la aceeași T, deci un corp negru mai rece ar părea la fel de luminos: 1/T = 1/T<sub>b</sub> + (λ/c₂) ln ε, cu ln ε < 0."},
 {q:"De ce pirometrul folosește un filtru roșu îngust?",o:["comparația se face la o singură lungime de undă, unde se aplică legea lui Wien", "lumina roșie este cea mai intensă la toate temperaturile cuptorului", "filtrul protejează filamentul de căldura cuptorului"],a:0,
  e:"La o singură lungime de undă radianța depinde doar de T și de ε(λ); compararea culorilor ar amesteca lungimi de undă cu emisivități diferite."},
 {q:"Prezice, apoi verifică: la aceeași temperatură reală, care corp dă cea mai mică temperatură de strălucire?",o:["banda de wolfram (ε ≈ 0,43)", "bara de grafit (ε ≈ 0,88)", "deschiderea cuptorului (corp negru)"],a:0,
  e:"Cu cât emisivitatea este mai mică, cu atât diferența T − T<sub>b</sub> este mai mare; pentru corpul negru T<sub>b</sub> = T."},
 {q:"Prezice, apoi verifică: mărești temperatura cuptorului. Curentul prin filament necesar pentru ca acesta să dispară…",o:["crește", "scade", "rămâne același"],a:0,
  e:"Un corp mai fierbinte este mai luminos în roșu, deci filamentul trebuie încălzit mai mult (curent mai mare) ca să-l egaleze."},
 {make(){const a=TB(2000,0.43);return{q:`Măsoară în aplicație: banda de wolfram la 2000 K. Ce temperatură de strălucire T<sub>b</sub> citești pe curba de etalonare?`,a,u:"K",abs:15,e:`1/T<sub>b</sub> = 1/T − (λ/c₂) ln ε cu ε = 0,43: T<sub>b</sub> ≈ ${qf(a,4)} K (se acceptă ±15 K).`};}},
 {make(){const a=TB(1500,0.88);return{q:`Măsoară în aplicație: bara de grafit la 1500 K. Ce temperatură de strălucire obții?`,a,u:"K",abs:15,e:`Cu ε = 0,88, T<sub>b</sub> ≈ ${qf(a,4)} K (se acceptă ±15 K): grafitul este aproape negru.`};}},
 {make(){const Tb=qr(110,240)*10,e=qr(20,95)/100,a=1/(1/Tb+LAM/C2*Math.log(e));return{q:`Calculează: pirometrul (λ = 650 nm) dă T<sub>b</sub> = ${Tb} K pentru un corp cu ε = ${qf(e)}. Cât este temperatura lui reală? (c₂ = 1,4388 × 10⁻² m·K)`,a,u:"K",tol:0.003,e:`1/T = 1/T<sub>b</sub> + (λ/c₂) ln ε, deci T = ${qf(a,4)} K.`};}},
 {make(){const T=qr(120,250)*10,e0=qr(20,95)/100,Tb=Math.round(TB(T,e0)),a=Math.exp((1/T-1/Tb)*C2/LAM);return{q:`Calculează: un termocuplu dă T = ${T} K, pirometrul (λ = 650 nm) dă T<sub>b</sub> = ${Tb} K. Cât este emisivitatea la 650 nm?`,a,u:"",abs:0.01,e:`ε = exp[(c₂/λ)(1/T − 1/T<sub>b</sub>)] = ${qf(a,2)}.`};}}
];
