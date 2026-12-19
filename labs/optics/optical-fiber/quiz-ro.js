// Întrebările quizului pentru laboratorul fibrei optice (română).
const QUIZ=[
 {q:"Ce ține lumina în miezul unei fibre optice?",o:["reflexia totală la suprafața dintre miez și manta, care are indicele mai mic","o oglindă metalică depusă pe fibră","absorbția luminii de către manta"],a:0,
  e:"Razele care ating suprafața sub un unghi mai mare decât cel critic se reflectă total."},
 {q:"De ce metoda tăierii nu are nevoie de pierderea la cuplaj?",o:["ambele măsurători se fac cu același cuplaj la intrare, deci pierderea lui se reduce în diferență","pierderea la cuplaj este întotdeauna zero","se măsoară separat cu alt aparat"],a:0,
  e:"Se taie doar capătul de după primii doi metri; intrarea rămâne neatinsă."},
 {q:"Prezice, apoi verifică: înjumătățești raza mandrinei (de la 8 mm la 4 mm). Pierderea pe spiră…",o:["crește de multe ori (aproape exponențial)","se dublează exact","rămâne aceeași"],a:0,
  e:"Pierderea variază aproximativ ca e^(−R/R₀), cu R₀ de câțiva milimetri."},
 {q:"Prezice, apoi verifică: pe aceeași lungime de 1 km, care fibră lărgește mai mult un impuls scurt?",o:["cea cu salt de indice","cea cu gradient de indice","se lărgesc la fel"],a:0,
  e:"La salt de indice, drumurile razelor diferă mult; gradientul de indice egalează timpii."},
 {q:`Măsoară în aplicație: apertura numerică a fibrei de silice cu salt de indice, cu LED-ul de 850 nm.`,a:0.22,u:"",tol:0.06,e:`Aproximativ 0,22: unghiul de acceptanță este în jur de 12,7°.`},
 {q:`Măsoară în aplicație: indicele de grup al fibrei de silice cu salt de indice.`,a:1.475,u:"",tol:0.008,e:`Aproximativ 1,475, puțin peste indicele de fază al silicei.`},
 {make(){const a=qr(5,40)/10,L=qr(2,20),p=qr(-15,-3),o=p-a*L;return{q:`Calculează: o fibră cu atenuarea ${qf(a)} dB/km, lungă de ${L} km, primește ${p} dBm. Ce putere iese (în dBm)?`,a:o,u:"dBm",tol:0.01,e:`P = ${p} − ${qf(a)}·${L} = ${qf(o)} dBm.`};}},
 {make(){const n1=qr(1450,1500)/1000,d=qr(5,20)/1000,n2=n1-d,na=Math.sqrt(n1*n1-n2*n2);return{q:`Calculează: miezul unei fibre are n₁ = ${qf(n1)}, mantaua n₂ = ${qf(n2)}. Cât este apertura numerică?`,a:na,u:"",tol:0.01,e:`NA = √(n₁² − n₂²) = ${qf(na,3)}.`};}}
];
