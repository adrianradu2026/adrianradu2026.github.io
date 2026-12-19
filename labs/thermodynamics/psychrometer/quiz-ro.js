// Întrebările quizului pentru umiditatea aerului (română).
const QUIZ=[
 {q:"De ce termometrul umed arată mai puțin decât cel uscat?",o:["evaporarea apei din fitil consumă căldură","apa din fitil este mai rece","ventilatorul răcește numai fitilul"],a:0,e:"Căldura latentă de vaporizare este luată de la rezervorul termometrului."},
 {q:"Ce arată cele două termometre în aer saturat (φ = 100 %)?",o:["aceeași temperatură","umedul cu 5 °C mai puțin","umedul mai mult decât uscatul"],a:0,e:"În aer saturat apa nu se mai evaporă, deci nu există răcire."},
 {q:"Prezice, apoi verifică: fără ventilator, termometrul umed arată, față de cazul cu ventilator…",o:["mai mult","mai puțin","la fel"],a:0,e:"Aerul stătător din jurul fitilului se umezește și evaporarea slăbește."},
 {q:"Prezice, apoi verifică: diferența t − t′ în pivniță, față de laborator, este…",o:["mai mică","mai mare","egală"],a:0,e:"Aerul din pivniță este mai aproape de saturație."},
 {make(){const t=qr(18,28),h=qr(30,80),es=6.112*Math.exp(17.62*t/(243.12+t)),e=h/100*es;return{q:`Calculează: presiunea vaporilor la t = ${t} °C și φ = ${h} % (în hPa).`,a:e,u:"hPa",tol:0.02,e:`e = φ·e_s(t) = ${qf(e,3)} hPa, cu e_s = ${qf(es,3)} hPa.`};}},
 {make(){const t=qr(15,28),h=qr(30,90),e=Math.round(h/100*6.112*Math.exp(17.62*t/(243.12+t))*100)/100,a=216.7*e/(t+273.15);return{q:`Calculează: umiditatea absolută pentru e = ${qf(e,3)} hPa la ${t} °C (în g/m³).`,a:a,u:"g/m³",tol:0.02,e:`a = 216,7·e/T = ${qf(a,3)} g/m³.`};}},
 {q:"Măsoară în aplicație: după udarea fitilului, cu ventilatorul pornit, temperatura umedă se stabilizează în aproximativ…",o:["1–2 minute","2 secunde","o oră"],a:0,e:"Constanta de timp a termometrului ventilat este de circa 15 s."},
 {q:"Măsoară în aplicație: când oglinda este mult sub punctul de rouă, reflexia scade spre…",o:["circa 40 %","0 %","rămâne 100 %"],a:0,e:"Condensul împrăștie cea mai mare parte a luminii, dar nu toată."}
];
