// Întrebările quizului pentru aberațiile lentilelor (română).
const QUIZ=[
 {q:"Unde taie axa razele de la marginea unei lentile convergente, față de cele de lângă axă?",o:["mai aproape de lentilă","mai departe de lentilă","în același punct"],a:0,e:"Suprafața sferică deviază razele marginale mai mult decât ar trebui pentru un focar unic."},
 {q:"De ce focarul albastru este mai aproape de lentilă decât cel roșu?",o:["indicele de refracție este mai mare în albastru","lumina albastră are viteză mai mare în sticlă","filtrul albastru este mai gros"],a:0,e:"f = R/(n − 1), iar n crește spre lungimi de undă mici."},
 {q:"Prezice, apoi verifică: întorcând lentila cu fața convexă spre sursă, distanța dintre focarele zonelor de 5 și 20 mm…",o:["scade de aproape 4 ori","crește de 4 ori","nu se schimbă"],a:0,e:"Devierea se împarte între cele două fețe și aberația sferică scade."},
 {q:"Prezice, apoi verifică: trecând de la irisul de 40 mm la cel de 10 mm, pata minimă de lumină…",o:["devine mult mai mică","devine mai mare","rămâne la fel"],a:0,e:"Rămân doar razele apropiate de axă, cu focare foarte apropiate."},
 {make(){const R=qr(60,100),n=qr(150,170)/100,f=R/(n-1);return{q:`Calculează: distanța focală paraxială a unei lentile plan-convexe cu R = ${R} mm și n = ${qf(n,3)} (în mm).`,a:f,u:"mm",tol:0.01,e:`f = R/(n − 1) = ${qf(f,4)} mm.`};}},
 {make(){const f=qr(120,180),v=qr(30,65),d=f/v;return{q:`Calculează: diferența f<sub>ro</sub>șu − f<sub>albastru</sub> pentru o lentilă cu f = ${f} mm din sticlă cu numărul Abbe ${v} (în mm).`,a:d,u:"mm",tol:0.02,e:`Δf = f/ν = ${qf(d,3)} mm.`};}},
 {q:"Măsoară în aplicație: pentru lentila A cu fața plană spre sursă, în verde, focarul zonei h = 20 mm este față de cel al zonei h = 5 mm…",o:["cu 9–13 mm mai aproape de lentilă","cu 1 mm mai aproape","cu 10 mm mai departe"],a:0,e:"Aberația sferică longitudinală este de ordinul a 10 mm."},
 {q:"Măsoară în aplicație: cu irisul de 40 mm și lumină albă, înainte de pata minimă marginea petei este…",o:["roșiatică","albăstruie","albă"],a:0,e:"Înaintea focarului, razele roșii, mai puțin deviate, sunt la exterior."}
];
