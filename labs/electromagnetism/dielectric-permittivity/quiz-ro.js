// Întrebările quizului pentru permitivitatea dielectricilor (română).
const QUIZ=[
 {q:"De ce crește capacitatea unui condensator când se introduce un dielectric?",o:["dielectricul se polarizează, iar sarcinile legate slăbesc câmpul pentru aceeași sarcină pe plăci","dielectricul conduce curentul","dielectricul micșorează distanța dintre plăci"],a:0,e:"C = ε_rε₀A/d."},
 {q:"Ce efect are un strat subțire de aer între placa de sticlă și armătură?",o:["micșorează capacitatea, deci ε_r aparent","mărește capacitatea","nu are niciun efect"],a:0,e:"Stratul de aer este în serie cu dielectricul."},
 {q:"Anticipează, apoi verifică: în aer, la dublarea distanței dintre plăci, capacitatea măsurată…",o:["scade, dar puțin mai puțin de jumătate","scade exact la jumătate","rămâne aceeași"],a:0,e:"Capacitatea parazită și efectul de margine nu se înjumătățesc."},
 {q:"Anticipează, apoi verifică: pentru apa distilată, capacitatea aparentă la 100 Hz față de 100 kHz este…",o:["mult mai mare","mai mică","aceeași"],a:0,e:"Polarizarea electrozilor de către ionii din apă."},
 {q:"Măsoară în aplicație: cât este, aproximativ, ε_r al plexiglasului la 100 Hz?",a:3.7,u:"",abs:0.2,e:"Plexiglasul, polar, are ε_r ≈ 3,7 la frecvențe joase și ≈ 2,9 la 100 kHz."},
 {q:"Măsoară în aplicație: cât este capacitatea plăcilor în aer, cu inelul de gardă conectat, la distanța de 2,00 mm? (aproximativ, în pF)",a:145,u:"pF",abs:6,e:"Cu inelul de gardă: ε₀A/d ≈ 139 pF pentru electrodul de 200 mm, plus capacitatea parazită."},
 {make(){const D=qr(200,300),d=qr(10,50)/10,C=8.854e-12*Math.PI*(D/2000)**2/(d*1e-3)*1e12;return{q:`Calculează: capacitatea (pF) a două discuri cu diametrul ${D} mm, la distanța ${qf(d,2)} mm în aer, fără efect de margine.`,a:C,u:"pF",tol:0.02,e:`C = ε₀πR²/d = ${qf(C,4)} pF.`};}},
 {make(){const t=qr(10,50)/10,er=qr(25,75)/10,g=qr(2,8)/100,app=t/(g+t/er);return{q:`Calculează: o placă de grosime ${qf(t,2)} mm și ε_r = ${qf(er,2)} este apăsată între armături, dar rămâne un strat de aer de ${qf(g,2)} mm. Ce ε_r aparent obții dacă presupui că dielectricul umple distanța t?`,a:app,u:"",tol:0.02,e:`ε_ap = t/(g + t/ε_r) = ${qf(app,3)}.`};}}
];
