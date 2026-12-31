// Întrebările quizului pentru cuva electrolitică (română).
const QUIZ=[
 {q:"De ce reproduce potențialul din cuva electrolitică câmpul electrostatic dintre aceiași conductori?",o:["ambele satisfac ecuația lui Laplace cu aceleași condiții pe electrozi","apa este un dielectric perfect","curentul este nul"],a:0,e:"div j = 0 și j = σE dau ΔV = 0."},
 {q:"Ce unghi fac liniile de câmp cu echipotențialele?",o:["90°","0°","45°"],a:0,e:"Câmpul este gradientul potențialului."},
 {q:"Anticipează, apoi verifică: în interiorul inelului metalic, potențialul…",o:["este constant","crește liniar","este nul"],a:0,e:"Conductorul este echipotențial și ecranează interiorul."},
 {q:"Anticipează, apoi verifică: pentru două tije, potențialul pe axă, între ele, variază…",o:["repede lângă tije și încet la mijloc","liniar","doar la mijloc"],a:0,e:"V ∝ ln(r₂/r₁): câmpul e mare lângă electrozii subțiri."},
 {q:"Măsoară în aplicație, cu sursa de curent alternativ: cât este câmpul electric între plăci, în V/cm? (aproximativ)",a:0.25,u:"V/cm",abs:0.02,e:"E = U/d = 6 V / 24 cm."},
 {q:"Măsoară în aplicație: de câte ori este mai mare câmpul lângă inelul metalic, în punctul (11,8; 10), decât câmpul uniform? (aproximativ)",a:1.88,u:"",abs:0.15,e:"Pe direcția câmpului, E = E₀(1 + R²/r²) ≈ 1,9E₀ la r = 3,2 cm."},
 {make(){const U=qr(4,12),a=qr(3,10)/10,b=qr(6,12),r=qr(2,5),V=U*Math.log(b/r)/Math.log(b/a);return{q:`Calculează: electrozi coaxiali cu razele a = ${qf(a,2)} cm (la U = ${U} V) și b = ${b} cm (la 0 V), în apă. Cât este potențialul la r = ${r} cm?`,a:V,u:"V",tol:0.02,e:`V = U·ln(b/r)/ln(b/a) = ${qf(V,3)} V.`};}},
 {make(){const dV=qr(5,20)/10,ds=qr(5,30)/10,E=dV/ds;return{q:`Calculează: două echipotențiale vecine diferă cu ${qf(dV,2)} V și sunt la ${qf(ds,2)} cm una de alta. Cât este câmpul (V/cm)?`,a:E,u:"V/cm",tol:0.02,e:`E = ΔV/Δs = ${qf(E,3)} V/cm.`};}}
];
