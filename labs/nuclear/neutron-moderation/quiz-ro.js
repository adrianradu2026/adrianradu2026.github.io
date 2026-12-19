// Întrebările quizului pentru moderarea neutronilor (română).
const QUIZ=[
 {q:"De ce hidrogenul este cel mai eficient la încetinirea neutronilor?",o:["nucleul lui are aproape aceeași masă ca neutronul","are sarcină electrică mică","absoarbe neutronii rapizi"],a:0,e:"La ciocnirea a două corpuri de mase egale se poate transfera toată energia."},
 {q:"De ce numărările scad din nou când stratul de parafină este prea gros?",o:["neutronii termici sunt absorbiți de hidrogen înainte de a ajunge la detector","neutronii se accelerează din nou","detectorul se saturează"],a:0,e:"După termalizare, neutronii difuzează doar câțiva centimetri până la captură."},
 {q:"Prezice, apoi verifică: cu ecranul de cadmiu pe detector, la maximul parafinei, numărările…",o:["scad de multe ori","nu se schimbă","cresc"],a:0,e:"Cadmiul absoarbe neutronii termici, care dau aproape tot semnalul."},
 {q:"Prezice, apoi verifică: pentru grafit, maximul apare la o grosime, față de parafină…",o:["de câteva ori mai mare","mai mică","egală"],a:0,e:"Carbonul are nevoie de circa 115 ciocniri pentru termalizare, față de 18 pentru hidrogen."},
 {make(){const n=18,E0=qr(2,6);const E=E0*1e6*Math.pow(0.5,n);return{q:`Calculează: energia unui neutron de ${E0} MeV după 18 ciocniri cu hidrogenul, dacă la fiecare pierde jumătate din energie (în eV).`,a:E,u:"eV",tol:0.02,e:`E = E₀/2¹⁸ = ${qf(E,3)} eV.`};}},
 {make(){const l=qr(70,120)/10,x=qr(15,35),f=Math.exp(-x/l)*100;return{q:`Calculează: fracțiunea din flux care rămâne după ${x} cm, pentru o lungime de relaxare de ${qf(l,3)} cm (în %).`,a:f,u:"%",tol:0.03,e:`exp(−x/λ) = ${qf(f,3)} %.`};}},
 {q:"Măsoară în aplicație: fără moderator, detectorul fără cadmiu numără…",o:["sub 1 impuls pe secundă","zeci de impulsuri pe secundă","la fel ca la maxim"],a:0,e:"Neutronii rapizi aproape că nu sunt detectați; rămâne fondul camerei."},
 {q:"Măsoară în aplicație: maximul numărărilor cu parafină apare la aproximativ…",o:["4–7 cm","1 cm","25 cm"],a:0,e:"Este compromisul dintre încetinire și absorbție."}
];
