// Întrebările quizului pentru laboratorul conductivitatea electrică și termică a metalelor (română).
const QUIZ=[
 {q:"În metoda celor patru sonde, tensiunea se măsoară cu sonde separate deoarece…",o:["rezistențele de contact și ale firelor nu mai intră atunci în rezultat", "curentul prin probă devine atunci mai mare", "proba se încălzește atunci mai puțin în timpul măsurătorii"],a:0,
  e:"Prin sondele de tensiune aproape că nu trece curent, deci pe contactele lor nu apare cădere de tensiune."},
 {q:"Legea Wiedemann–Franz afirmă că, pentru metale,…",o:["raportul dintre conductivitatea termică și cea electrică este proporțional cu temperatura", "conductivitatea termică și cea electrică sunt egale la orice temperatură", "conductivitatea termică este aceeași pentru toate metalele la o temperatură dată"],a:0,
  e:"Aceiași electroni liberi transportă și sarcina, și căldura; L₀ = 2,44 × 10⁻⁸ W·Ω/K²."},
 {q:"Prezice, apoi verifică: inversezi curentul. Indicația voltmetrului…",o:["își schimbă semnul, cu excepția unui mic decalaj constant", "rămâne aceeași, ca semn și ca mărime", "devine zero, oricare ar fi curentul"],a:0,
  e:"Decalajele termoelectrice și cele ale aparatului nu se inversează odată cu curentul; panta lui U(I) sau semidiferența celor două citiri le elimină."},
 {q:"Prezice, apoi verifică: același metal la 350 K în loc de 280 K, același curent și aceeași lungime. Tensiunea…",o:["crește: rezistivitatea unui metal crește cu temperatura", "scade: rezistivitatea unui metal scade cu temperatura", "nu se schimbă: rezistivitatea depinde doar de metal"],a:0,
  e:"ρ = ρ₂₀[1 + α(T − 293 K)], cu α ≈ 0,004 K⁻¹."},
 {q:`Măsoară în aplicație: cupru la 300 K. Ce rezistivitate obții din panta lui U(I)? (secțiunea barei este 1 mm²)`,a:1.68*(1+0.0039*(300-293.15)),u:"× 10⁻⁸ Ω·m",tol:0.04,e:`ρ = pantă·S/L ≈ 1,72 × 10⁻⁸ Ω·m pentru cupru la 300 K (se acceptă 4%).`},
 {q:`Măsoară în aplicație: aluminiu la 300 K. Ce conductivitate termică rezultă din legea Wiedemann–Franz?`,a:2.44e-8*300/(2.82e-8*(1+0.004*(300-293.15))),u:"W/(m·K)",tol:0.04,e:`κ = L₀T/ρ = 2,44 × 10⁻⁸ × 300/(2,90 × 10⁻⁸) ≈ 253 W/(m·K) (se acceptă 4%).`},
 {make(){const r=qr(15,100)/10,T=[280,300,320,350][qr(0,3)],a=2.44e-8*T/(r*1e-8);return{q:`Calculează: un metal are ρ = ${qf(r)} × 10⁻⁸ Ω·m la T = ${T} K. Ce conductivitate termică dă legea Wiedemann–Franz? (L₀ = 2,44 × 10⁻⁸ W·Ω/K²)`,a,u:"W/(m·K)",tol:0.01,e:`κ = L₀T/ρ = ${qf(a,3)} W/(m·K).`};}},
 {make(){const r=qr(15,100)/10,L=[10,20,30,40][qr(0,3)],I=qr(5,30)/10,a=r*1e-8*L/100/1e-6*I*1000;return{q:`Calculează: o bară cu ρ = ${qf(r)} × 10⁻⁸ Ω·m și secțiunea de 1 mm² este parcursă de I = ${qf(I)} A. Cât este tensiunea dintre două sonde aflate la ${L} cm una de alta?`,a,u:"mV",tol:0.01,e:`U = ρLI/S = ${qf(a,3)} mV.`};}}
];
