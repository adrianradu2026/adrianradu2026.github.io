// Întrebările quizului pentru laboratorul câmpul din condensatorul plan (română).
const QUIZ=[
 {q:"Între armăturile unui condensator plan (distanța mult mai mică decât armăturile), câmpul este…",o:["uniform, E = U/d", "maxim lângă armătura pozitivă", "maxim la mijloc"],a:0,
  e:"Departe de margini liniile de câmp sunt paralele și echidistante, iar E = −dV/dx este constant."},
 {q:"Potențialul măsurat cu sonda cu flacără între armături…",o:["crește liniar de la o armătură la cealaltă", "este constant în tot spațiul dintre armături", "crește ca x², cel mai repede lângă armătura încărcată"],a:0,
  e:"V(x) = Ux/d: panta lui V(x) este câmpul."},
 {q:"Anticipează, apoi verifică: aceeași tensiune, distanța dublată de la 4 cm la 8 cm. Câmpul…",o:["se înjumătățește", "se dublează", "rămâne același"],a:0,
  e:"E = U/d."},
 {q:"Anticipează, apoi verifică: distanță fixă, tensiunea triplată. Câmpul…",o:["se triplează", "rămâne același", "devine de nouă ori mai mare"],a:0,
  e:"E ∝ U."},
 {q:`Măsoară în aplicație: d = 8 cm, U = 200 V. Ce arată aparatul de măsurat câmpul?`,a:2.5,u:"kV/m",tol:0.04,e:`E = U/d = 200 V/0,08 m = 2,5 kV/m (se acceptă 4%, eroarea de etalonare a aparatului).`},
 {q:`Măsoară în aplicație: d = 4 cm, U = 100 V, sonda cu flacără la mijlocul distanței dintre armături. Ce potențial citește?`,a:50,u:"V",abs:3,e:`V = U/2 = 50 V (se acceptă ±3 V).`},
 {make(){const U=qr(20,250),d=qr(4,12),a=U/(d/100)/1000;return{q:`Calculează: cât este câmpul între armături aflate la ${d} cm, la U = ${U} V?`,a,u:"kV/m",tol:0.01,e:`E = U/d = ${qf(a,3)} kV/m.`};}},
 {make(){const U=qr(20,250),d=qr(4,12),x=qr(5,d*10-5)/10,a=U*x/d;return{q:`Calculează: armături la ${d} cm, una legată la pământ, cealaltă la ${U} V. Cât este potențialul la ${qf(x)} cm de armătura legată la pământ?`,a,u:"V",tol:0.01,e:`V = Ux/d = ${qf(a,3)} V.`};}}
];
