// Întrebările quizului pentru rezonanța magnetică nucleară (română).
const QUIZ=[
 {q:"Ce se întâmplă la rezonanță?",o:["energia fotonului este egală cu distanța dintre nivelurile nucleului în câmp","nucleul se dezintegrează","câmpul magnetic se anulează"],a:0,e:"h·f = g·μ_N·B."},
 {q:"De ce linia de rezonanță a apei este mult mai îngustă decât a polistirenului?",o:["mișcarea rapidă a moleculelor mediază câmpurile locale","apa are mai mulți protoni","polistirenul nu are protoni"],a:0,e:"În solide, câmpurile dipolare ale vecinilor nu se mediază și lărgesc linia."},
 {q:"Prezice, apoi verifică: la aceeași frecvență, teflonul are rezonanța, față de apă, la un câmp…",o:["mai mare","mai mic","egal"],a:0,e:"Raportul giromagnetic al fluorului este mai mic decât al protonului."},
 {q:"Prezice, apoi verifică: dacă dublezi frecvența, câmpul de rezonanță…",o:["se dublează","se înjumătățește","rămâne același"],a:0,e:"f este proporțională cu B."},
 {make(){const B=qr(200,500),f=42.577*B/1000;return{q:`Calculează: frecvența de rezonanță a protonilor la B = ${B} mT (în MHz).`,a:f,u:"MHz",tol:0.005,e:`f = 42,577 MHz/T · B = ${qf(f,4)} MHz.`};}},
 {make(){const f=qr(80,180)/10,B=qr(300,600),g=f/(B/1000)/7.6226;return{q:`Calculează: factorul g al unui nucleu care rezonează la ${qf(f,3)} MHz în câmpul de ${B} mT.`,a:g,u:"",tol:0.01,e:`g = (f/B)/(7,6226 MHz/T) = ${qf(g,4)}.`};}},
 {q:"Măsoară în aplicație: la curent zero, teslametrul arată…",o:["o valoare nenulă, de câțiva mT","exact 0,0 mT","peste 100 mT"],a:0,e:"Sonda Hall are un decalaj de zero care trebuie corectat."},
 {q:"Măsoară în aplicație: pentru apă la 18 MHz, rezonanța apare la un curent de aproximativ…",o:["2,8–3,4 A","0,5 A","4,9 A"],a:0,e:"Câmpul necesar este de 423 mT, iar electromagnetul dă 130–150 mT/A."}
];
