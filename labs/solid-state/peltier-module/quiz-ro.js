// Întrebările quizului pentru modulul Peltier (română).
const QUIZ=[
 {q:"De ce diferența de temperatură a unui răcitor Peltier nu crește la nesfârșit cu curentul?",o:["căldura Joule crește cu I², iar efectul Peltier doar cu I","modulul se saturează magnetic","apa de răcire fierbe"],a:0,e:"Peste curentul optim, încălzirea Joule depășește răcirea Peltier."},
 {q:"Pentru ce sarcină dă generatorul puterea maximă?",o:["rezistența de sarcină egală cu rezistența internă","rezistență de sarcină cât mai mică","rezistență de sarcină cât mai mare"],a:0,e:"Este condiția de adaptare: R<sub>s</sub> = R."},
 {q:"Prezice, apoi verifică: inversând sensul curentului, blocul B…",o:["se încălzește","se răcește la fel","rămâne la temperatura camerei"],a:0,e:"Efectul Peltier își schimbă sensul odată cu curentul; efectul Joule nu."},
 {q:"Prezice, apoi verifică: în regim de generator, când conectezi o sarcină, temperatura blocului cald (la aceeași putere de încălzire)…",o:["scade puțin","crește","nu se schimbă"],a:0,e:"Curentul debitat transportă căldură suplimentară de la fața caldă (efect Peltier)."},
 {make(){const a=qr(45,55),dt=qr(20,60),u=a*dt/1000;return{q:`Calculează: tensiunea în gol a unui modul cu α = ${a} mV/K la ΔT = ${dt} K (în V).`,a:u,u:"V",tol:0.02,e:`U₀ = α·ΔT = ${qf(u,3)} V.`};}},
 {make(){const u0=qr(10,30)/10,r=qr(18,24)/10,p=u0*u0/(4*r);return{q:`Calculează: puterea maximă pe sarcină pentru U₀ = ${qf(u0,2)} V și R = ${qf(r,2)} Ω (în W).`,a:p,u:"W",tol:0.02,e:`P<sub>max</sub> = U₀²/(4R) = ${qf(p,3)} W.`};}},
 {q:"Măsoară în aplicație: în regim de răcitor, fără încălzitor, la 3 A blocul B ajunge la echilibru cu aproximativ…",o:["35–65 K sub T<sub>A</sub>","5 K sub T<sub>A</sub>","100 K sub T<sub>A</sub>"],a:0,e:"Diferența maximă a unui modul cu un etaj este de 60–70 K."},
 {q:"Măsoară în aplicație: în regim de generator, în circuit deschis, cu 10 W, diferența de temperatură la echilibru este de aproximativ…",o:["16–21 K","2 K","80 K"],a:0,e:"ΔT = P<sub>h</sub>/K, cu K între 0,48 și 0,63 W/K."}
];
