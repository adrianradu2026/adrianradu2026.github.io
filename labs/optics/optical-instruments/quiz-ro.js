// Întrebările quizului pentru microscop și lunetă (română).
const QUIZ=[
 {q:"Ce fixează cel mai mic detaliu pe care îl poate reda un obiectiv de microscop?",o:["apertura numerică și lungimea de undă","mărirea ocularului","zoomul camerei"],a:0,e:"d<sub>min</sub> = λ/(2·NA)."},
 {q:"De ce depinde puterea separatoare a unei lunete?",o:["de diametrul obiectivului","de distanța focală a ocularului","de lungimea tubului"],a:0,e:"Unghiul minim este de ordinul λ/D."},
 {q:"Prezice, apoi verifică: dacă treci de la filtrul roșu la cel albastru, cea mai fină perioadă rezolvată…",o:["scade","crește","nu se schimbă"],a:0,e:"d<sub>min</sub> este proporțional cu λ."},
 {q:"Prezice, apoi verifică: dacă închizi diafragma lunetei la jumătate, pupila de ieșire…",o:["se micșorează la jumătate","se dublează","nu se schimbă"],a:0,e:"d′ = D/M."},
 {q:"Măsoară în aplicație: cu obiectivul de 10×, câți micrometri reprezintă o diviziune a micrometrului ocular? (aproximativ)",a:100/window._t.OB[10].M,u:"µm",tol:0.03,e:"k = 100 µm/M<sub>ob</sub> ≈ "+qf(100/window._t.OB[10].M,3)+" µm."},
 {q:"Măsoară în aplicație: care este mărirea lunetei cu f₁ = 500 mm și f₂ = 25 mm? (aproximativ)",a:window._t.F1[500]/window._t.F2[25],u:"",tol:0.05,e:"M = f₁/f₂ ≈ "+qf(window._t.F1[500]/window._t.F2[25],3)+"."},
 {make(){const l=[450,550,650][qr(0,2)],NA=[0.1,0.25,0.4,0.65,0.95,1.25][qr(0,5)],d=l/1000/(2*NA);return{q:`Calculează: perioada minimă redată de un obiectiv cu NA = ${qf(NA,3)} în lumină de ${l} nm (în µm).`,a:d,u:"µm",tol:0.01,e:`d<sub>min</sub> = λ/(2·NA) = ${qf(d,3)} µm.`};}},
 {make(){const D=qr(4,20)*5,l=550,th=1.22*l*1e-9/(D/1000)*206265;return{q:`Calculează: unghiul minim dintre două stele separate (criteriul lui Rayleigh) de un obiectiv cu D = ${D} mm, la λ = 550 nm (în secunde de arc).`,a:th,u:"″",tol:0.01,e:`θ = 1,22λ/D = ${qf(th,3)}″.`};}}
];
