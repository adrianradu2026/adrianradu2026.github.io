// Întrebările quizului pentru camera cu ceață (română).
const QUIZ=[
 {q:"De ce urmele particulelor alfa sunt mult mai groase decât cele ale electronilor?",o:["ionizează de sute de ori mai mult pe unitatea de lungime","sunt mai rapide","au sarcină negativă"],a:0,e:"Sarcina dublă și viteza mică dau o ionizare specifică foarte mare."},
 {q:"De ce urmele beta ale ⁹⁰Sr au raze de curbură diferite?",o:["electronii au un spectru continuu de energii","câmpul magnetic nu este uniform","unii sunt pozitroni"],a:0,e:"Energia dezintegrării se împarte între electron și antineutrin."},
 {q:"Prezice, apoi verifică: dacă înjumătățești câmpul magnetic, raza urmelor sursei beta X…",o:["se dublează","se înjumătățește","nu se schimbă"],a:0,e:"r = p/(e·B)."},
 {q:"Prezice, apoi verifică: fără câmp magnetic, urmele beta sunt…",o:["aproape drepte, subțiri","curbate ca înainte","groase și scurte"],a:0,e:"Rămân doar micile devieri din împrăștieri."},
 {make(){const E=qr(45,75)/10,R=0.318*Math.pow(E,1.5);return{q:`Calculează: parcursul în aer al unei particule alfa de ${qf(E,2)} MeV (în cm).`,a:R,u:"cm",tol:0.02,e:`R = 0,318·E<sup>3/2</sup> = ${qf(R,3)} cm.`};}},
 {make(){const B=[50,100][qr(0,1)],r=qr(30,90),p=0.3*B/1000*r;return{q:`Calculează: impulsul unui electron cu raza de curbură ${r} mm în câmpul de ${B} mT (în MeV/c).`,a:p,u:"MeV/c",tol:0.02,e:`p = 0,3·(B/1000)·r = ${qf(p,3)} MeV/c.`};}},
 {q:"Măsoară în aplicație: cele mai lungi urme alfa ale ²⁴¹Am au aproximativ…",o:["39–42 mm","10 mm","90 mm"],a:0,e:"Parcursul particulelor de 5,49 MeV în aer este de 4,1 cm."},
 {q:"Măsoară în aplicație: fără sursă, în cameră apar…",o:["în medie, aproximativ 15 urme lungi și drepte pe minut","nicio urmă","zeci de urme groase pe secundă"],a:0,e:"Sunt miuonii radiației cosmice."}
];
