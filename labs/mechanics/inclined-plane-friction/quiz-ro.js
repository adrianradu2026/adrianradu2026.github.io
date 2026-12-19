// Întrebările quizului pentru laboratorul frecării pe plan înclinat (română).
const QUIZ=[
 {q:"De ce unghiul de alunecare nu depinde de masa corpului?",o:["atât componenta greutății de-a lungul planului, cât și frecarea statică maximă sunt proporționale cu masa","corpurile grele au întotdeauna coeficient de frecare mai mare","frecarea statică nu depinde de forța normală"],a:0,
  e:"mg sin θ ≤ μs mg cos θ: masa se simplifică și rămâne tg θs = μs."},
 {q:"De ce forța de frecare nu depinde (în bună aproximație) de aria aparentă de contact?",o:["aria reală de contact, formată din vârfurile asperităților, crește proporțional cu forța de apăsare","pe o arie mai mare presiunea crește","frecarea depinde doar de viteză"],a:0,
  e:"O arie aparentă mai mare înseamnă presiune mai mică, deci asperități mai puțin turtite: aria reală rămâne aceeași la aceeași forță normală."},
 {q:"Prezice, apoi verifică: unghiul planului este puțin mai mic decât unghiul de alunecare, dar mai mare decât θk (tg θk = μk). Ce face corpul după un bobârnac?",o:["alunecă în jos tot mai repede","se oprește imediat","alunecă cu viteză constantă"],a:0,
  e:"Odată pornit contează doar frecarea cinetică: a↓ = g(sin θ − μk cos θ) > 0 pentru tg θ > μk."},
 {q:"Prezice, apoi verifică: corpul lansat în sus se întoarce. Cum este accelerația la urcare față de cea la coborâre?",o:["mai mare: la urcare greutatea și frecarea au același sens","egală, pentru că planul este același","mai mică, pentru că frecarea ajută urcarea"],a:0,
  e:"a↑ = g(sin θ + μk cos θ), a↓ = g(sin θ − μk cos θ); diferența lor este 2μk g cos θ."},
 {q:"Măsoară în aplicație: pentru talpa de lemn, determină μs din unghiul de alunecare pe fața mare și pe cea îngustă (câte cinci încercări fiecare). Cât este raportul mediilor μs(îngustă)/μs(mare)?",a:1,u:"",tol:0.06,
  e:"Raportul iese 1 în limita împrăștierii: frecarea nu depinde de aria de contact."},
 {q:"Măsoară în aplicație: pe plan orizontal, cu senzorul tarat, trage corpul de lemn fără masă adăugată și apoi cu 500 g adăugate. Cât este raportul F_k/(mg) din a doua înregistrare împărțit la cel din prima?",a:1,u:"",tol:0.05,
  e:"μk = F_k/(mg) nu depinde de masă: raportul este 1 în limita incertitudinii."},
 {make(){const h=qr(250,520),mu=h/800;return{q:`Calculează: corpul începe să alunece când rigla stâlpului arată h = ${h} mm (X = 800 mm). Cât este μs?`,a:mu,u:"",tol:0.01,e:`μs = tg θs = h/X = ${qf(mu,3)}.`};}},
 {make(){const h=qr(350,600),th=Math.atan(h/800),mk=qr(20,40)/100,au=9.81*(Math.sin(th)+mk*Math.cos(th)),ad=9.81*(Math.sin(th)-mk*Math.cos(th)),A=Math.round(au*100)/100,D=Math.round(ad*100)/100,r=(A-D)/(2*9.81*Math.cos(th));
   return{q:`Calculează: pe planul cu tg θ = ${h}/800, corpul lansat în sus încetinește cu a↑ = ${qf(A,3)} m/s², iar la întoarcere accelerează cu a↓ = ${qf(D,3)} m/s². Cât este μk (g = 9,81 m/s²)?`,a:r,u:"",tol:0.015,e:`μk = (a↑ − a↓)/(2g cos θ) = ${qf(r,3)}.`};}}
];
