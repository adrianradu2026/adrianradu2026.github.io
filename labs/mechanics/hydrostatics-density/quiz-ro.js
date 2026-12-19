// Întrebările quizului pentru densitatea solidelor și a lichidelor (română).
const QUIZ=[
 {q:"De ce balanța indică mai puțin când corpul este scufundat?",o:["lichidul împinge corpul în sus","corpul pierde din masă","firul se scurtează"],a:0,e:"Forța arhimedică, egală cu greutatea lichidului dezlocuit, preia o parte din greutate."},
 {q:"De ce are dopul picnometrului un capilar?",o:["ca volumul de lichid să fie mereu același","ca lichidul să se evapore mai repede","ca să intre aer în balon"],a:0,e:"Surplusul iese prin capilar, iar balonul plin până în vârful lui conține un volum bine definit."},
 {q:"Prezice, apoi verifică: același cilindru cântărit în etanol, față de cel cântărit în apă, arată…",o:["mai mult","mai puțin","la fel"],a:0,e:"Etanolul este mai puțin dens, deci forța arhimedică este mai mică."},
 {q:"Prezice, apoi verifică: la balanța Mohr–Westphal, pentru glicerină…",o:["este nevoie și de al doilea călăreț mare","ajung călăreții mici","nu se poate obține echilibrul"],a:0,e:"Densitatea glicerinei este de circa 1,26 g/cm³, deci citirea depășește 1."},
 {make(){const m=qr(600,1200)/10,r=qr(25,85)/10,mp=m*(1-0.998/r);return{q:`Calculează: un corp are ${qf(m,4)} g în aer și ${qf(mp,4)} g în apă (ρ = 0,998 g/cm³). Densitatea lui (g/cm³)?`,a:r,u:"g/cm³",tol:0.01,e:`ρ = m·ρ_apă/(m − m′) = ${qf(r,3)} g/cm³.`};}},
 {make(){const m0=qr(280,340)/10,V=50,rl=qr(80,120)/100,mw=m0+V*0.998,ml=m0+V*rl;return{q:`Calculează: picnometrul are ${qf(m0,4)} g gol, ${qf(mw,4)} g cu apă (ρ = 0,998 g/cm³) și ${qf(ml,4)} g cu un lichid. Densitatea lichidului (g/cm³)?`,a:rl,u:"g/cm³",tol:0.005,e:`ρ = 0,998·(m_L − m_gol)/(m_apă − m_gol) = ${qf(rl,3)} g/cm³.`};}},
 {q:"Măsoară în aplicație: cu cârligul gol, balanța hidrostatică indică…",o:["o valoare diferită de zero","exact 0,00 g","masa firului, 5 g"],a:0,e:"Balanța are o abatere de zero de câteva zecimi de gram, care trebuie scăzută."},
 {q:"Măsoară în aplicație: picnometrul plin cu apă cântărește aproximativ…",o:["78–85 g","50 g","150 g"],a:0,e:"Circa 30 g sticla și 50 g apa."}
];
