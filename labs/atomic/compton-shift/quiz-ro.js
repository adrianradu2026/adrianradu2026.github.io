// Întrebările quizului pentru laboratorul efectul Compton (română).
const ESC=t=>661.7/(1+661.7/511.0*(1-Math.cos(t*Math.PI/180)));   // scattered photon energy (keV)
const QUIZ=[
 {q:"La împrăștierea Compton, fotonul împrăștiat are, față de cel incident,…",o:["energie mai mică, cu atât mai mult cu cât unghiul de împrăștiere este mai mare", "aceeași energie la orice unghi, doar altă direcție", "energie mai mare, cu atât mai mult cu cât unghiul de împrăștiere este mai mare"],a:0,
  e:"O parte din energie este luată de electronul de recul: Δλ = λ<sub>C</sub>(1 − cos θ)."},
 {q:"Deplasarea Δλ a lungimii de undă la împrăștierea Compton depinde…",o:["doar de unghiul de împrăștiere", "de materialul împrăștietorului", "de lungimea de undă a fotonului incident"],a:0,
  e:"Δλ = (h/m₀c)(1 − cos θ): conține doar constante universale și unghiul."},
 {q:"Prezice, apoi verifică: mărești unghiul de împrăștiere de la 40° la 120°. Picul fotonilor împrăștiați se deplasează…",o:["spre canale mai mici (energie mai mică)", "spre canale mai mari (energie mai mare)", "nicăieri: i se schimbă doar înălțimea"],a:0,
  e:"E′ = E₀/[1 + (E₀/m₀c²)(1 − cos θ)] scade când θ crește."},
 {q:"Prezice, apoi verifică: cilindru de aluminiu în loc de fier, același unghi. Picul fotonilor împrăștiați…",o:["rămâne la aceeași energie; se schimbă doar intensitatea", "se mută la o energie mai mare, deoarece aluminiul este mai ușor", "se mută la o energie mai mică, deoarece aluminiul are mai puțini electroni"],a:0,
  e:"Fotonii se împrăștie pe electroni aproape liberi, aceiași în orice material; numărul de electroni din fascicul fixează doar intensitatea."},
 {make(){const a=ESC(90);return{q:`Măsoară în aplicație: împrăștiere la θ = 90° (după etalonarea în energie). Cât este energia fotonilor împrăștiați?`,a,u:"keV",tol:0.04,e:`E′ = E₀/[1 + (E₀/m₀c²)(1 − cos θ)] = 661,7/(1 + 1,295) ≈ ${qf(a,4)} keV (se acceptă 4%).`};}},
 {q:`Măsoară în aplicație: din dreapta 1/E′ în funcție de (1 − cos θ), ce energie de repaus a electronului obții?`,a:511,u:"keV",tol:0.07,e:`1/E′ = 1/E₀ + (1 − cos θ)/(m₀c²): panta dă m₀c² ≈ 511 keV (se acceptă 7%).`},
 {make(){const t=qr(4,28)*5,a=ESC(t);return{q:`Calculează: un foton de 661,7 keV este împrăștiat la θ = ${t}°. Cât este energia fotonului împrăștiat? (m₀c² = 511,0 keV)`,a,u:"keV",tol:0.01,e:`E′ = E₀/[1 + (E₀/m₀c²)(1 − cos θ)] = ${qf(a,4)} keV.`};}},
 {make(){const t=qr(4,34)*5,a=2.4263*(1-Math.cos(t*Math.PI/180));return{q:`Calculează: cât este deplasarea Compton a lungimii de undă la θ = ${t}°? (λ<sub>C</sub> = 2,4263 pm)`,a,u:"pm",tol:0.01,e:`Δλ = λ<sub>C</sub>(1 − cos θ) = ${qf(a,4)} pm.`};}}
];
