// Întrebările quizului pentru absorbția radiației beta (română).
const QUIZ=[
 {q:"De ce au electronii beta un spectru continuu de energii?",o:["energia se împarte între electron și antineutrin","electronii pierd energie în sursă","nucleul emite mai mulți electroni deodată"],a:0,e:"Dezintegrarea beta are trei produse; electronul primește o parte variabilă din energie."},
 {q:"Ce reprezintă palierul care rămâne dincolo de parcursul maxim?",o:["fotoni de frânare și radiație X, plus fondul","electroni foarte rapizi","particule alfa"],a:0,e:"Fotonii sunt mult mai penetranți decât electronii și trec prin toți absorbanții."},
 {q:"Prezice, apoi verifică: care sursă are nevoie de mai mult aluminiu pentru a fi oprită?",o:["Sr-90/Y-90","Tl-204","amândouă la fel"],a:0,e:"Y-90 are E<sub>max</sub> = 2,28 MeV, de trei ori mai mult decât Tl-204."},
 {q:"Prezice, apoi verifică: mutând sursa de pe raftul 1 pe raftul 2, panta dreptei ln n(x)…",o:["rămâne practic aceeași","se dublează","se înjumătățește"],a:0,e:"Se schimbă unghiul solid, deci n₀, dar nu coeficientul de atenuare."},
 {q:"Măsoară în aplicație: cu sursa de Tl-204 pe raftul 1, de câte ori scade viteza de numărare când pui absorbantul de 54 mg/cm²? (aproximativ)",a:3.35,u:"",tol:0.15,e:"exp(μ·x) cu μ ≈ 23 cm²/g și x = 0,054 g/cm² dă circa 3,4, cu tot cu abaterea de la exponențială."},
 {q:"Măsoară în aplicație: ce grosime de aluminiu (mm) are absorbantul de 270 mg/cm²?",a:1,u:"mm",tol:0.03,e:"270 mg/cm² împărțit la 2,70 g/cm³ înseamnă 1 mm."},
 {make(){const E=qr(9,25)/10,R=(0.542*E-0.133)*1000;return{q:`Calculează: parcursul maxim în aluminiu al radiației beta cu E<sub>max</sub> = ${qf(E,2)} MeV (în mg/cm²).`,a:R,u:"mg/cm²",tol:0.01,e:`R (mg/cm²) = 1000 × (0,542·E − 0,133) = ${qf(R,4)} mg/cm².`};}},
 {make(){const m=qr(5,30),x=qr(20,200,10),T=Math.exp(-m*x/1000);return{q:`Calculează: ce fracțiune din electroni trece printr-un absorbant de ${x} mg/cm², dacă μ = ${m} cm²/g?`,a:T,u:"",tol:0.02,e:`exp(−μ·x) = exp(−${qf(m*x/1000,3)}) = ${qf(T,3)}.`};}}
];
