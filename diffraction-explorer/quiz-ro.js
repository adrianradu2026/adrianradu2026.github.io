// Întrebările quizului pentru exploratorul de difracție (română).
const QUIZ=[
 {q:"Ce este figura de difracție Fraunhofer a unui ecran?",o:["pătratul modulului transformatei Fourier a transmisiei ecranului","umbra geometrică a ecranului","imaginea micșorată a ecranului"],a:0,e:"Departe, amplitudinea este transformata Fourier a deschiderii."},
 {q:"Ce se vede în centrul umbrei unui disc opac mic, luminat coerent?",o:["o pată luminoasă (pata lui Poisson)","întuneric complet","o pată de două ori mai întunecată decât restul umbrei"],a:0,e:"Toate zonele Fresnel rămase contribuie în fază pe axă."},
 {q:"Prezice, apoi verifică: dacă îngustezi fanta de la 200 µm la 100 µm, figura de la 1 m…",o:["se lărgește de două ori","se îngustează de două ori","nu se schimbă"],a:0,e:"Primul minim este la λ·z/a."},
 {q:"Prezice, apoi verifică: dacă apropii cele două fante una de alta, franjele…",o:["se răresc","se îndesesc","rămân la fel"],a:0,e:"Pasul franjelor este λ·z/d."},
 {q:"Măsoară în aplicație cu cursorul: unde este primul minim pentru fanta de 200 µm, la 550 nm și 1 m (în mm)?",a:2.75,u:"mm",tol:0.08,e:"x = λ·z/a = 550 nm · 1 m / 200 µm = 2,75 mm."},
 {q:"Măsoară în aplicație: care este numărul Fresnel pentru orificiul circular de 400 µm, la 550 nm și 100 mm?",a:0.727,u:"",tol:0.03,e:"N_F = a²/(λ·z) = (200 µm)²/(550 nm · 0,1 m)."},
 {make(){const a=qr(50,300,10),l=qr(450,650,10),z=qr(5,20)/10,x=l*1e-9*z/(a*1e-6)*1000;return{q:`Calculează: poziția primului minim pentru o fantă de ${a} µm, la λ = ${l} nm și distanța ${qf(z,2)} m (în mm).`,a:x,u:"mm",tol:0.03,e:`x = λ·z/a = ${qf(x,3)} mm.`};}},
 {make(){const D=qr(100,500,20),l=qr(450,650,10),z=qr(5,20)/10,x=1.22*l*1e-9*z/(D*1e-6)*1000;return{q:`Calculează: raza primului inel întunecat al discului Airy pentru un orificiu cu diametrul ${D} µm, la λ = ${l} nm și ${qf(z,2)} m (în mm).`,a:x,u:"mm",tol:0.03,e:`r = 1,22·λ·z/D = ${qf(x,3)} mm.`};}}
];
