// Întrebările quizului pentru laboratorul puntea Wheatstone (română).
const QUIZ=[
 {q:"De ce rezultatul unei punți echilibrate nu depinde de tensiunea sursei?",o:["la echilibru contează doar raportul rezistențelor, iar prin galvanometru nu trece curent","pentru că sursa este stabilizată","pentru că galvanometrul compensează variațiile tensiunii"],a:0,
  e:"Condiția de echilibru R<sub>x</sub>/R<sub>s</sub> = l/(L − l) nu conține tensiunea."},
 {q:"De ce se alege Rₛ astfel încât echilibrul să fie aproape de mijlocul firului?",o:["eroarea relativă dată de citirea poziției este minimă acolo","acolo firul este mai uniform","pentru ca galvanometrul să nu se ardă"],a:0,
  e:"ΔR/R = L·Δl/[l(L − l)], minim pentru l = L/2."},
 {q:"Anticipează, apoi verifică: dublezi lungimea firului de constantan (același diametru). Rezistența lui…",o:["se dublează","se înjumătățește","crește de patru ori"],a:0,
  e:"R = ρL/A ∝ L."},
 {q:"Anticipează, apoi verifică: treci de la firul de 0,3 mm la cel de 0,5 mm, aceeași lungime. Rezistența scade aproximativ de…",o:["2,8 ori","1,7 ori","5 ori"],a:0,
  e:"R ∝ 1/d²: (0,5/0,3)² ≈ 2,8."},
 {q:`Măsoară în aplicație: ce rezistivitate a constantanului obții?`,a:0.49,u:"Ω·mm²/m",tol:0.06,e:`Constantanul are ρ ≈ 0,49 Ω·mm²/m = 4,9·10⁻⁷ Ω·m.`},
 {q:`Măsoară în aplicație: ce coeficient termic α obții pentru cupru (raportat la 0 °C)?`,a:4.27,u:"× 10⁻³ K⁻¹",tol:0.05,e:`Pentru cupru α ≈ 4,3·10⁻³ K⁻¹ față de 0 °C.`},
 {make(){const Rs=[10,100,1000][qr(0,2)],l=qr(2500,7500)/10,a=Rs*l/(1000-l);return{q:`Calculează: cu R<sub>s</sub> = ${Rs} Ω, puntea este echilibrată la l = ${qf(l)} mm pe un fir de 1000 mm. Cât este R<sub>x</sub>?`,a,u:"Ω",tol:0.005,e:`R<sub>x</sub> = R<sub>s</sub>·l/(1000 − l) = ${qf(a,4)} Ω.`};}},
 {make(){const R0=qr(80,120)/10,t=qr(40,90),a=R0*(1+0.00427*t);return{q:`Calculează: o bobină de cupru are ${qf(R0)} Ω la 0 °C. Ce rezistență are la ${t} °C (α = 4,27·10⁻³ K⁻¹)?`,a,u:"Ω",tol:0.005,e:`R = R₀(1 + αt) = ${qf(a,4)} Ω.`};}}
];
