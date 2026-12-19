// Întrebările quizului pentru laboratorul metoda magnetronului (română).
const EM=1.7588e11,MU=4e-7*Math.PI,RA=5e-3,BC=U=>Math.sqrt(8*U/EM)/RA;
const QUIZ=[
 {q:"Peste câmpul magnetic critic, curentul anodic scade deoarece…",o:["traiectoriile electronilor sunt curbate atât de mult încât nu mai ajung la anod", "catodul nu mai emite electroni când câmpul este prea intens", "electronii își pierd energia cinetică în câmpul magnetic"],a:0,
  e:"La B = B<sub>c</sub> traiectoria doar atinge anodul; pentru B mai mare electronii se întorc spre catod."},
 {q:"Câmpul magnetic nu schimbă viteza electronilor deoarece…",o:["forța magnetică este mereu perpendiculară pe viteză și nu efectuează lucru mecanic", "câmpul magnetic al solenoidului este prea slab ca să acționeze asupra lor", "electronii se comportă în vid ca și cum nu ar avea sarcină"],a:0,
  e:"Doar câmpul electric efectuează lucru mecanic: viteza la o rază dată este fixată de potențialul de acolo, cu sau fără B."},
 {q:"Anticipează, apoi verifică: mărești tensiunea anodică. Curentul critic prin solenoid…",o:["crește, ca √U", "scade", "nu se schimbă"],a:0,
  e:"B<sub>c</sub> = √(8mU/e)/R: electronii mai rapizi au nevoie de un câmp mai intens ca să fie întorși."},
 {q:"Anticipează, apoi verifică: scăderea curentului anodic la câmpul critic este…",o:["abruptă, dar nu bruscă, rotunjită de împrăștierea vitezelor inițiale", "perfect bruscă, de la valoarea de palier direct la zero", "liniară, începând de la câmp zero și terminând la cel critic"],a:0,
  e:"Ideal, curentul ar cădea la zero la B<sub>c</sub>; de aceea I<sub>c</sub> se ia acolo unde curentul scade la jumătate din palier."},
 {make(){const a=BC(30)/(MU*6000);return{q:`Măsoară în aplicație: U = 30 V. La ce curent prin solenoid scade curentul anodic la jumătate din valoarea de palier?`,a,u:"A",tol:0.07,e:`B<sub>c</sub> = √(8mU/e)/R ≈ 7,39 mT, iar I<sub>c</sub> = B<sub>c</sub>/(μ₀n) ≈ ${qf(a,3)} A (se acceptă 7%: constanta solenoidului diferă cu câteva procente de cea nominală).`};}},
 {q:`Măsoară în aplicație: cât este raportul dintre curenții critici la 50 V și la 20 V?`,a:Math.sqrt(2.5),u:"",tol:0.04,e:`I<sub>c</sub> ∝ √U: raportul este √2,5 ≈ 1,58 (se acceptă 4%).`},
 {make(){const U=qr(10,60),a=BC(U)*1000;return{q:`Calculează: raza anodului R = 5 mm, e/m = 1,759 × 10¹¹ C/kg. Cât este câmpul critic la U = ${U} V?`,a,u:"mT",tol:0.01,e:`B<sub>c</sub> = √(8U/(e/m))/R = ${qf(a,3)} mT.`};}},
 {make(){const U=qr(15,50),B=qr(60,110)/10,a=8*U/((B*1e-3)**2*RA*RA)/1e11;return{q:`Calculează: R = 5 mm; la U = ${U} V câmpul critic este ${qf(B)} mT. Ce valoare a lui e/m rezultă?`,a,u:"× 10¹¹ C/kg",tol:0.01,e:`e/m = 8U/(B<sub>c</sub>²R²) = ${qf(a,3)} × 10¹¹ C/kg.`};}}
];
