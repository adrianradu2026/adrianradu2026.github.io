// Întrebările quizului pentru laboratorul sarcina specifică a electronului (română).
const EM=1.7588e11,KN=0.716*4e-7*Math.PI*130/0.15*1e3;   // C/kg; Helmholtz constant (mT/A)
const QUIZ=[
 {q:"De ce traiectoria electronilor în câmpul magnetic uniform este un cerc?",o:["forța Lorentz este perpendiculară pe viteză și are modul constant", "electronii sunt atrași înapoi de anodul tunului electronic", "gazul din balon îi frânează și le curbează traiectoria"],a:0,
  e:"evB = mv²/r, deci r = mv/(eB); forța nu efectuează lucru mecanic, iar viteza rămâne constantă în modul."},
 {q:"Din eU = mv²/2 și evB = mv²/r, sarcina specifică este…",o:["e/m = 2U/(B²r²)", "e/m = 2U/(Br)", "e/m = U/(2B²r²)"],a:0,
  e:"Se elimină viteza v între cele două relații."},
 {q:"Anticipează, apoi verifică: tensiune fixă, curentul prin bobine dublat. Diametrul cercului…",o:["se înjumătățește", "se dublează", "rămâne același"],a:0,
  e:"r = mv/(eB) ∝ 1/B ∝ 1/I."},
 {q:"Anticipează, apoi verifică: curent fix prin bobine, tensiunea mărită de la 100 V la 300 V. Diametrul…",o:["crește de circa 1,7 ori (√3)", "crește de trei ori", "scade de circa 1,7 ori (√3)"],a:0,
  e:"v ∝ √U, deci r ∝ √U."},
 {make(){const a=Math.sqrt(2*200/EM)/0.04/(KN*1e-3);return{q:`Măsoară în aplicație: U = 200 V. Ce curent prin bobine dă un cerc cu diametrul de 8 cm?`,a,u:"A",tol:0.06,e:`B = √(2U/(e/m))/r ≈ 1,19 mT și I = B/(0,780 mT/A) ≈ ${qf(a,3)} A (se acceptă 6%: constanta reală a bobinelor și un mic câmp parazit îl deplasează cu câteva procente).`};}},
 {q:`Măsoară în aplicație: tensiune fixă. Cât este raportul dintre curenții care dau diametre de 6 cm și de 10 cm?`,a:10/6,u:"",tol:0.04,e:`I ∝ 1/r: raportul este 10/6 ≈ 1,67 (se acceptă 4%).`},
 {make(){const U=qr(4,12)*25,I=qr(100,250)/100,B=KN*I*1e-3,a=Math.sqrt(2*U/EM)/B*100;return{q:`Calculează: U = ${U} V, I = ${qf(I)} A, constanta bobinelor 0,780 mT/A, e/m = 1,759 × 10¹¹ C/kg. Cât este raza orbitei?`,a,u:"cm",tol:0.01,e:`B = ${qf(B*1000,3)} mT, r = √(2U/(e/m))/B = ${qf(a,3)} cm.`};}},
 {make(){const U=qr(4,12)*25,d=qr(6,10),B=qr(90,180)/100,a=2*U/((B*1e-3)**2*(d/200)**2)/1e11;return{q:`Calculează: U = ${U} V, B = ${qf(B)} mT și un cerc cu diametrul de ${d} cm. Ce valoare a lui e/m rezultă?`,a,u:"× 10¹¹ C/kg",tol:0.01,e:`e/m = 2U/(B²r²) = ${qf(a,3)} × 10¹¹ C/kg, cu r = d/2.`};}}
];
