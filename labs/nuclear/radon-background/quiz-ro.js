// Întrebările quizului pentru radon și fondul natural (română).
const QUIZ=[
 {q:"De ce filtrul reține descendenții radonului, dar nu și radonul?",o:["descendenții sunt atomi de metal prinși de praf, radonul este gaz nobil","radonul este prea greu","filtrul este încărcat electric"],a:0,e:"Poloniul, plumbul și bismutul se atașează de aerosoli; radonul trece prin filtru."},
 {q:"De ce concentrația radonului este mai mare în pivniță decât afară?",o:["radonul iese din sol și nu este diluat de aerisire","pivnița este mai rece","betonul produce radon din aer"],a:0,e:"Sursa este solul, iar în spațiile închise gazul se acumulează."},
 {q:"Prezice, apoi verifică: dacă dublezi debitul pompei (același timp de aspirare), numărările…",o:["se dublează aproximativ","rămân aceleași","se înjumătățesc"],a:0,e:"Prin filtru trece un volum dublu de aer."},
 {q:"Prezice, apoi verifică: după trei ore de la aspirare, viteza de numărare a filtrului…",o:["ajunge aproape de fond","rămâne la jumătate din cea inițială","crește din nou"],a:0,e:"Trei ore înseamnă peste patru timpi de înjumătățire efectivi."},
 {make(){const r1=qr(400,900),t=qr(35,45),dt=80,r2=r1*Math.pow(0.5,dt/t);return{q:`Calculează: timpul de înjumătățire efectiv, dacă viteza de numărare fără fond scade de la ${r1} la ${qf(r2,3)} impulsuri pe minut în 80 de minute (în min).`,a:t,u:"min",tol:0.03,e:`T = ln 2·Δt/ln(R₁/R₂) = ${qf(t,3)} min.`};}},
 {make(){const C=qr(100,900,50),D=C*0.4*7000*9e-6;return{q:`Calculează: doza anuală datorată radonului pentru C = ${C} Bq/m³, F = 0,4 și 7000 h pe an (în mSv).`,a:D,u:"mSv",tol:0.02,e:`D = C·F·t·9·10⁻⁶ = ${qf(D,3)} mSv.`};}},
 {q:"Măsoară în aplicație: în primele 10 minute de numărare, curba filtrului scade…",o:["mai repede decât mai târziu","mai încet decât mai târziu","deloc"],a:0,e:"La început se dezintegrează ²¹⁸Po, cu timpul de înjumătățire de 3 minute."},
 {q:"Măsoară în aplicație: fondul gama ambiental din pivniță, față de cel din laborator, este…",o:["de circa 1,5 ori mai mare","de 10 ori mai mare","de 10 ori mai mic"],a:0,e:"Pereții și solul sunt mai aproape; diferența este mult mai mică decât la radon."}
];
