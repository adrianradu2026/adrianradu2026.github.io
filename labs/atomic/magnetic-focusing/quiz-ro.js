// Întrebările quizului pentru laboratorul focalizarea magnetică (română).
const QIF=(U,L)=>2*Math.PI/L*Math.sqrt(2*U/1.75882e11)/(4e-7*Math.PI*5000);   // focusing current (A), first focus
const QUIZ=[
 {q:"Într-un câmp magnetic paralel cu fasciculul, toți electronii revin pe aceeași linie de câmp după o rotație deoarece…",o:["perioada de rotație T = 2πm/(eB) nu depinde de viteza lor transversală", "au toți aceeași viteză transversală, dată de plăcile de deflexie", "câmpul magnetic le oprește mișcarea transversală după o rotație"],a:0,
  e:"Un electron mai rapid descrie un cerc mai mare în același timp; toți își închid cercurile simultan."},
 {q:"Linia de pe ecran se strânge într-un punct atunci când…",o:["timpul de zbor de la plăci la ecran este un număr întreg de perioade de rotație", "curentul prin solenoid este zero și electronii merg în linie dreaptă", "tensiunea de accelerare este egală cu tensiunea de pe plăcile de deflexie"],a:0,
  e:"L/v = nT dă e/m = 8π²n²U/(B²L²)."},
 {q:"Prezice, apoi verifică: mărești curentul prin solenoid de la zero. Linia luminoasă…",o:["se rotește și se scurtează până devine un punct", "se lungește continuu, fără să se rotească", "se deplasează lateral fără să își schimbe lungimea"],a:0,
  e:"Fiecare electron s-a rotit cu același unghi (2φ) la sosire; linia se rotește cu jumătate din acest unghi (φ), iar lungimea ei variază ca |sin φ|/φ."},
 {q:"Prezice, apoi verifică: mărești tensiunea de accelerare. Curentul de focalizare…",o:["crește, ca √U", "scade", "nu se schimbă"],a:0,
  e:"Electronii mai rapizi ajung mai repede la ecran, deci este nevoie de o perioadă mai scurtă, adică de un câmp mai intens."},
 {make(){const a=QIF(1000,0.150);return{q:`Măsoară în aplicație: plăcile Y (L = 150 mm), U = 1000 V. La ce curent prin solenoid se strânge prima dată linia într-un punct?`,a,u:"A",tol:0.05,e:`B = (2π/L)√(2U/(e/m)) ≈ 4,47 mT și I = B/(μ₀N) ≈ ${qf(a,3)} A (se acceptă o abatere de 5 %).`};}},
 {make(){const a=QIF(1000,0.120);return{q:`Măsoară în aplicație: plăcile X (L = 120 mm), U = 1000 V. Cât este primul curent de focalizare?`,a,u:"A",tol:0.05,e:`Drumul mai scurt cere un câmp mai intens: I ≈ ${qf(a,3)} A (se acceptă o abatere de 5 %).`};}},
 {make(){const I=qr(30,200)/100,a=4e-7*Math.PI*5000*I*1000;return{q:`Calculează: solenoidul are N = 5000 de spire pe metru. Cât este câmpul la I = ${qf(I)} A?`,a,u:"mT",tol:0.01,e:`B = μ₀NI = ${qf(a,3)} mT.`};}},
 {make(){const U=qr(10,30)*50,L=[120,150][qr(0,1)],B=Math.round(2e5*Math.PI/(L/1000)*Math.sqrt(2*U/1.75882e11)*(1+qr(-30,30)/1000))/100,a=8*Math.PI**2*U/((B*1e-3)**2*(L/1000)**2)/1e11;return{q:`Calculează: prima focalizare la U = ${U} V, L = ${L} mm și B = ${qf(B)} mT. Ce valoare a lui e/m rezultă?`,a,u:"× 10¹¹ C/kg",tol:0.01,e:`e/m = 8π²U/(B²L²) = ${qf(a,3)} × 10¹¹ C/kg.`};}}
];
