// Întrebările quizului pentru parcursul particulelor alfa (română).
const QUIZ=[
 {q:"De ce au particulele alfa de aceeași energie aproape același parcurs?",o:["pierd energia în foarte multe ciocniri mici, aproape fără deviere","sunt absorbite de primul atom întâlnit","nu interacționează cu aerul"],a:0,e:"Numărul mare de ciocniri face ca fluctuațiile relative ale drumului să fie de circa 1 %."},
 {q:"De ce se variază presiunea, și nu distanța, pentru a schimba grosimea de aer?",o:["unghiul solid al detectorului rămâne neschimbat","aerul rarefiat este mai rece","sursa emite mai mult în vid"],a:0,e:"La distanță fixă, viteza de numărare depinde doar de absorbție, nu și de geometrie."},
 {q:"Prezice, apoi verifică: când crești presiunea, picul din spectru…",o:["se deplasează spre canale mai mici și se lărgește","se deplasează spre canale mai mari","rămâne pe loc, dar scade"],a:0,e:"Particulele ajung la detector cu energie mai mică și mai împrăștiată."},
 {q:"Prezice, apoi verifică: viteza de numărare în funcție de presiune…",o:["rămâne constantă, apoi cade brusc","scade exponențial de la început","crește liniar"],a:0,e:"Până la parcurs ajung toate particulele; dincolo de el, niciuna."},
 {q:"Măsoară în aplicație: la d = 50 mm, la ce presiune scade la jumătate viteza de numărare pentru sursa de Am-241 închisă (mbar)? (aproximativ)",a:795,u:"mbar",tol:0.07,e:"Parcursul de circa 3,7 cm corespunde la 50 mm cu circa 790 mbar."},
 {q:"Măsoară în aplicație: câte picuri are spectrul sursei triple în vid?",a:3,u:"",abs:0,e:"Pu-239, Am-241 și Cm-244 dau câte un pic."},
 {make(){const E=qr(40,70)/10,R=0.318*Math.pow(E,1.5);return{q:`Calculează: parcursul în aer (condiții de referință) al unei particule alfa de ${qf(E,2)} MeV (în cm).`,a:R,u:"cm",tol:0.01,e:`R = 0,318·E<sup>3/2</sup> = ${qf(R,3)} cm.`};}},
 {make(){const d=qr(30,60),p=qr(300,900,50),t=qr(18,28),x=d/10*p/1013.25*288.15/(273.15+t);return{q:`Calculează: grosimea echivalentă de aer pentru d = ${d} mm, p = ${p} mbar și ${t} °C (în cm, la 1013 mbar și 15 °C).`,a:x,u:"cm",tol:0.01,e:`x (cm) = (d/10)·(p/1013,25)·(288,15/T) = ${qf(x,3)} cm.`};}}
];
