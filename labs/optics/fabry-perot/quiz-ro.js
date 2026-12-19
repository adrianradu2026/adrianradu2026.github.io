// Întrebările quizului pentru interferometrul Fabry–Perot (română).
const QUIZ=[
 {q:"De ce inelele Fabry–Perot sunt mult mai înguste decât franjele unui interferometru cu două unde?",o:["interferă multe unde reflectate succesiv","lumina este mai intensă","lentila are distanță focală mare"],a:0,e:"Cu cât se suprapun mai multe unde, cu atât condiția de maxim este mai strictă."},
 {q:"Ce se întâmplă cu finețea dacă reflectanța oglinzilor crește?",o:["crește","scade","nu se schimbă"],a:0,e:"F = π·√R/(1 − R) crește rapid când R se apropie de 1."},
 {q:"Prezice, apoi verifică: dacă dublezi distanța dintre oglinzi, numărul de inele din câmp…",o:["se dublează aproximativ","se înjumătățește","nu se schimbă"],a:0,e:"Panta dreptei D²(p) este invers proporțională cu d."},
 {q:"Prezice, apoi verifică: la aceeași distanță, inelele verzi ale mercurului sunt, față de cele roșii ale laserului…",o:["mai dese","mai rare","la fel de dese"],a:0,e:"Panta dreptei D²(p) este proporțională cu λ."},
 {make(){const d=qr(5,30)/10,l=qr(500,650),f=l*l/(2*d*1e6)*1000;return{q:`Calculează: intervalul spectral liber pentru d = ${qf(d,2)} mm și λ = ${l} nm (în pm).`,a:f,u:"pm",tol:0.02,e:`Δλ = λ²/(2d) = ${qf(f,3)} pm.`};}},
 {make(){const R=qr(80,95)/100,F=Math.PI*Math.sqrt(R)/(1-R);return{q:`Calculează: finețea unui etalon cu reflectanța R = ${qf(R,2)}.`,a:F,u:"",tol:0.02,e:`F = π·√R/(1 − R) = ${qf(F,3)}.`};}},
 {q:"Măsoară în aplicație: cu lampa cu sodiu, prima discordanță (inele intercalate la distanțe egale) apare la o indicație s de aproximativ…",o:["0,02–0,12 mm","1 mm","3 mm"],a:0,e:"La d = λ²/(4·Δλ) ≈ 0,145 mm, din care se scade decalajul micrometrului."},
 {q:"Măsoară în aplicație: cu laserul la s = 1,000 mm, în câmpul de 16 mm încap aproximativ…",o:["10–12 inele","3 inele","50 de inele"],a:0,e:"p ≈ d·θ²/λ, cu θ = 0,08 rad."}
];
