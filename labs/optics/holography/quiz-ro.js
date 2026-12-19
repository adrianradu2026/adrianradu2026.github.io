// Întrebările quizului pentru holografie (română).
const QUIZ=[
 {q:"Ce înregistrează o hologramă în plus față de o fotografie?",o:["faza undei obiect","culoarea obiectului","timpul de expunere"],a:0,e:"Faza este codificată în poziția franjelor de interferență cu unda de referință."},
 {q:"De ce este nevoie de lumină laser la înregistrarea unei holograme?",o:["cele două fascicule trebuie să fie coerente","laserul este mai puternic","laserul are o singură direcție"],a:0,e:"Franjele de interferență stabile cer o diferență de fază constantă între fascicule."},
 {q:"Prezice, apoi verifică: reconstruind cu laserul verde în loc de cel roșu, la incidență normală, ordinul 1 apare la un unghi…",o:["mai mic","mai mare","același"],a:0,e:"sin β = λ′/Λ, iar λ′ este mai mică."},
 {q:"Prezice, apoi verifică: dacă expui placa de trei ori mai mult decât timpul optim, intensitatea ordinului 1…",o:["scade","crește de trei ori","rămâne maximă"],a:0,e:"Eficiența J₁²(φ) scade după maximul de la φ = 1,84 rad."},
 {make(){const a=qr(15,35),b=qr(8,25),L=0.6328/(Math.sin(a*Math.PI/180)+Math.sin(b*Math.PI/180));return{q:`Calculează: perioada franjelor pentru două fascicule de 632,8 nm care cad la ${a}° și la ${b}° de o parte și de alta a normalei (în µm).`,a:L,u:"µm",tol:0.02,e:`Λ = λ/(sin θ₁ + sin θ₂) = ${qf(L,3)} µm.`};}},
 {make(){const N=qr(20,90)/10,w=N*0.6328/2;return{q:`Calculează: deplasarea unui punct în care se numără N = ${qf(N,2)} franje, pentru λ = 632,8 nm (în µm).`,a:w,u:"µm",tol:0.02,e:`w = N·λ/2 = ${qf(w,3)} µm.`};}},
 {q:"Măsoară în aplicație: cu θ<sub>R</sub> = 25°, raport 1 : 1 și 15 s, ordinul 1 conține aproximativ…",o:["30–34 % din lumină","5 %","80 %"],a:0,e:"Este aproape de maximul de 33,9 % al unei holograme subțiri de fază."},
 {q:"Măsoară în aplicație: în interferometrie, franjele de pe bară sunt mai dese…",o:["spre capătul liber","spre încastrare","peste tot la fel"],a:0,e:"Panta săgeții w(x) crește spre capătul liber."}
];
