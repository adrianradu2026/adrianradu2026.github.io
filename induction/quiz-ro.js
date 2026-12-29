// Întrebările quizului pentru aplicația despre inducția electromagnetică (română).
const QUIZ=[
 {q:"Când apare o tensiune indusă într-o bobină?",o:["când fluxul magnetic prin ea se schimbă","ori de câte ori un magnet se află în apropiere","doar când bobina este străbătută de curent"],a:0,
  e:"ε = −N dΦ/dt: contează variația fluxului, nu valoarea lui."},
 {q:"Ce spune regula lui Lenz?",o:["curentul indus se opune variației fluxului care l-a produs","curentul indus mărește întotdeauna fluxul","curentul indus are sensul câmpului magnetic"],a:0,
  e:"Este consecința conservării energiei."},
 {q:"Prezice, apoi verifică: magnetul stă nemișcat în centrul bobinei. Tensiunea indusă este…",o:["zero","maximă","egală cu NΦ"],a:0,
  e:"Fluxul este maxim, dar nu se schimbă."},
 {q:"Prezice, apoi verifică: alimentezi primarul transformatorului cu tensiune continuă pornită și oprită. În secundar apar…",o:["impulsuri la pornire și la oprire","o tensiune continuă proporțională cu N₂/N₁","nimic, niciodată"],a:0,
  e:"u₂ există doar cât timp curentul primar se schimbă."},
 {q:`Citește în aplicație: tensiunea maximă a generatorului cu N = 100, B = 0,5 T, f = 50 Hz.`,a:31.42,u:"V",tol:0.01,e:`NBAω = 100·0,5·0,002·2π·50 = 31,4 V.`},
 {q:`Citește în aplicație: tensiunea indusă în tija de pe șine pentru B = 0,5 T și v = 1 m/s.`,a:100,u:"mV",tol:0.01,e:`ε = BLv = 0,5·0,2·1 = 0,1 V.`},
 {make(){const B=qr(1,10)/10,L=qr(10,50),v=qr(1,20),e=B*L/100*v;return{q:`Calculează: o tijă de ${L} cm se mișcă cu ${v} m/s într-un câmp de ${qf(B)} T; tija, viteza și câmpul sunt perpendiculare între ele. Ce tensiune se induce?`,a:e,u:"V",tol:0.01,e:`ε = BLv = ${qf(e)} V.`};}},
 {make(){const n1=qr(2,10)*100,n2=qr(1,20)*50,u=qr(1,23)*10,u2=u*n2/n1;return{q:`Calculează: un transformator ideal are ${n1} spire în primar și ${n2} în secundar. Ce tensiune dă secundarul pentru ${u} V în primar?`,a:u2,u:"V",tol:0.01,e:`U₂ = U₁·N₂/N₁ = ${qf(u2)} V.`};}}
];
