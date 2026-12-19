// Întrebările quizului pentru legea Beer–Lambert (română).
const QUIZ=[
 {q:"Ce înseamnă o absorbanță A = 2?",o:["trece 1 % din lumină","trece 2 % din lumină","trece jumătate din lumină"],a:0,e:"T = 10^(−A) = 0,01."},
 {q:"De ce se face etalonarea la maximul benzii de absorbție?",o:["sensibilitatea este maximă, iar lărgimea fantei contează cel mai puțin","acolo lampa este cea mai intensă","acolo soluția nu absoarbe"],a:0,e:"La maxim spectrul este plat, iar ε este cel mai mare."},
 {q:"Prezice, apoi verifică: dacă dublezi grosimea cuvei, transmitanța de 50 % devine…",o:["25 %","0 %","12,5 %"],a:0,e:"T = 10^(−εcl): absorbanța se dublează, transmitanța se ridică la pătrat."},
 {q:"Prezice, apoi verifică: cu fanta de 20 nm în loc de 2 nm, absorbanța măsurată la maximul îngust al albastrului de metilen…",o:["scade","crește","nu se schimbă"],a:0,e:"Fanta largă amestecă lungimi de undă mai slab absorbite."},
 {q:"Măsoară în aplicație: la ce lungime de undă este cel mai înalt maxim al permanganatului (nm)? (aproximativ)",a:526,u:"nm",abs:5,e:"Banda permanganatului are maximul principal la circa 525 nm."},
 {q:"Măsoară în aplicație: cât este absorbanța soluției de KMnO₄ de 0,20 mmol/L, în cuva de 1 cm, la 525 nm? (aproximativ)",a:0.5,u:"",tol:0.1,e:"A = ε·c·l ≈ 2500 · 2·10⁻⁴ · 1."},
 {make(){const T=qr(5,90),A=-Math.log10(T/100);return{q:`Calculează: absorbanța unei probe cu transmitanța de ${T} %.`,a:A,u:"",tol:0.01,e:`A = −lg(T) = ${qf(A,4)}.`};}},
 {make(){const e=qr(10,80)*100,l=[1,2,5][qr(0,2)],A=qr(20,90)/100,c=A/(e*l)*1000;return{q:`Calculează: o soluție cu ε = ${e} L·mol⁻¹·cm⁻¹ are A = ${qf(A,3)} într-o cuvă de ${l} cm. Cât este concentrația (mmol/L)?`,a:c,u:"mmol/L",tol:0.01,e:`c = A/(ε·l) = ${qf(c,4)} mmol/L.`};}}
];
