// Întrebările quizului pentru laboratorul distribuția Poisson (română).
const QUIZ=[
 {q:"Pentru distribuția Poisson, dispersia numărului de impulsuri este…",o:["egală cu media", "egală cu pătratul mediei", "independentă de medie"],a:0,
  e:"σ² = m, deci σ = √m: o singură numărare de N impulsuri are incertitudinea √N."},
 {q:"Fluctuația relativă a numărului de impulsuri numărate într-un interval…",o:["scade ca 1/√m când numărul mediu crește", "nu depinde de numărul mediu de impulsuri", "crește ca √m când numărul mediu crește"],a:0,
  e:"σ/m = 1/√m: de aceea timpii lungi de numărare dau rezultate precise."},
 {q:"Prezice, apoi verifică: sursa departe, intervale de 1 s. Histograma este…",o:["puternic asimetrică, cu 0 și 1 cele mai frecvente valori", "simetrică, în formă de clopot, centrată pe medie", "plată, cu toate valorile la fel de frecvente"],a:0,
  e:"Pentru m sub 1 distribuția Poisson scade de la k = 0 sau are maximul chiar la început."},
 {q:"Prezice, apoi verifică: sursa aproape, intervale de 10 s. Histograma…",o:["este aproape simetrică, apropiată de o curbă Gauss", "este puternic asimetrică, cu o coadă lungă", "are două maxime, de o parte și de alta a mediei"],a:0,
  e:"Pentru o medie mare distribuția Poisson se apropie de distribuția normală cu σ = √m."},
 {q:`Măsoară în aplicație: o serie de 500 de intervale. Cât este raportul s²/m dintre dispersie și medie?`,a:1,u:"",tol:0.2,e:`Pentru o distribuție Poisson s²/m = 1 (se acceptă 20%; cu 500 de intervale raportul fluctuează cu circa 6%).`},
 {q:`Măsoară în aplicație: sursa aproape, intervale de 10 s. Cât este numărul mediu de impulsuri pe interval?`,a:95,u:"",tol:0.2,e:`Viteza medie în poziția apropiată este între 8 și 11 s⁻¹, deci m este între 80 și 110 (se acceptă 95 ± 20%).`},
 {make(){const m=qr(5,40)/10,a=Math.exp(-m);return{q:`Calculează: numărul mediu de impulsuri pe interval este m = ${qf(m)}. Cât este probabilitatea unui interval fără niciun impuls?`,a,u:"",tol:0.01,e:`P(0) = e<sup>−m</sup> = ${qf(a,3)}.`};}},
 {make(){const m=qr(10,200)/10,N=[50,100,200,500][qr(0,3)],a=Math.sqrt(m/N);return{q:`Calculează: într-o serie de ${N} intervale media este m = ${qf(m)}. Cât este abaterea standard a mediei?`,a,u:"",tol:0.01,e:`σ<sub>m</sub> = √(m/N) = ${qf(a,3)}.`};}}
];
