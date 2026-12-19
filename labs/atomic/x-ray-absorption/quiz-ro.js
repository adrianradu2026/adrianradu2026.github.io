// Întrebările quizului pentru spectrul și absorbția razelor X (română).
const QUIZ=[
 {q:"De ce spectrul continuu are o lungime de undă minimă?",o:["un foton nu poate avea mai multă energie decât electronul care îl produce","cristalul nu reflectă lungimi de undă mici","contorul nu vede fotonii energici"],a:0,e:"h·c/λ<sub>min</sub> = e·U."},
 {q:"De ce absorbția crește brusc la muchia K când lungimea de undă scade?",o:["fotonii pot ioniza și electronii din stratul K","folia devine mai groasă","electronii liberi încep să absoarbă"],a:0,e:"Se deschide un nou canal de absorbție fotoelectrică."},
 {q:"Prezice, apoi verifică: dacă mărești tensiunea tubului, limita scurtă a spectrului se mută spre unghiuri…",o:["mai mici","mai mari","nu se mută"],a:0,e:"λ<sub>min</sub> scade ca 1/U."},
 {q:"Prezice, apoi verifică: sub 20 kV, liniile Kα și Kβ ale molibdenului…",o:["dispar","devin mai intense","se mută la alte unghiuri"],a:0,e:"Electronii nu mai au energia de 20,0 keV necesară pentru a ioniza stratul K al molibdenului."},
 {make(){const U=qr(20,40),l=1239.84/U;return{q:`Calculează: lungimea de undă minimă a spectrului la U = ${U} kV (în pm).`,a:l,u:"pm",tol:0.01,e:`λ<sub>min</sub> = 1239,8/U = ${qf(l,4)} pm.`};}},
 {make(){const l=qr(400,1500)/10,t=Math.asin(l/564.02)*180/Math.PI;return{q:`Calculează: unghiul Bragg de ordinul 1 pentru λ = ${qf(l,4)} pm pe NaCl (d = 282,01 pm), în grade.`,a:t,u:"°",tol:0.01,e:`sin θ = λ/(2d); θ = ${qf(t,4)}°.`};}},
 {q:"Măsoară în aplicație: la 35 kV, linia Kα a molibdenului apare în ordinul 1 la o indicație de aproximativ…",o:["6,9°–7,6°","3,5°","14,6°"],a:0,e:"Unghiul Bragg este 7,24°, la care se adaugă abaterea de zero."},
 {q:"La 35 kV și 1,0 mA, măsoară ratele de numărare la maximele Kβ și Kα ale molibdenului în ordinul I. Față de spectrul fără absorbant, raportul Kβ/Kα măsurat cu folia de zirconiu…",o:["scade mult","crește","nu se schimbă"],a:0,e:"Muchia K a zirconiului (68,9 pm) se află între cele două linii și absoarbe puternic linia Kβ."}
];
