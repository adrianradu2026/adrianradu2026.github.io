// Întrebările quizului pentru laboratorul fotorezistența (română).
const QUIZ=[
 {q:"Lumina micșorează rezistența unui semiconductor deoarece…",o:["fotonii absorbiți creează electroni și goluri libere", "îl încălzește", "micșorează distanța dintre electrozi"],a:0,
  e:"Este efectul fotoelectric intern: purtătorii sunt eliberați în interiorul materialului, nu scoși din el."},
 {q:"La iluminare constantă, curentul prin fotorezistență este…",o:["proporțional cu tensiunea aplicată (comportare ohmică)", "independent de tensiunea aplicată (saturație)", "proporțional cu pătratul tensiunii"],a:0,
  e:"Iluminarea fixează concentrația purtătorilor, deci rezistența; dispozitivul este atunci un rezistor obișnuit."},
 {q:"Prezice, apoi verifică: înjumătățești distanța până la lampă (iluminare de patru ori mai mare). Rezistența fotorezistenței CdS…",o:["scade de circa 2,8 ori, mai puțin decât de patru ori", "scade exact de patru ori, la fel ca iluminarea", "crește de circa 2,8 ori, mai puțin decât de patru ori"],a:0,
  e:"R ∝ E<sup>−γ</sup> cu γ < 1, deoarece recombinarea devine mai rapidă când concentrația purtătorilor crește."},
 {q:"Prezice, apoi verifică: în reprezentare dublu logaritmică a lui R în funcție de E, punctele se așază pe…",o:["o dreaptă de pantă −γ", "o dreaptă de pantă +1", "o curbă exponențială"],a:0,
  e:"ln R = ln R₁₀₀ − γ ln(E/100 lx)."},
 {q:`Măsoară în aplicație: fotorezistența CdS. Ce exponent γ obții din dreapta ln R în funcție de ln E?`,a:0.75,u:"",tol:0.06,e:`γ ≈ 0,75 pentru CdS (se acceptă 6%).`},
 {q:`Măsoară în aplicație: CdS, lampa la 77,5 cm (E = 100 lx). Ce rezistență obții?`,a:2.0,u:"kΩ",tol:0.11,e:`E = 60 cd/(0,775 m)² ≈ 100 lx și R(100 lx) ≈ 2,0 kΩ (se acceptă 11%: diferă cu până la 7% de la o sesiune la alta).`},
 {make(){const R1=qr(8,30)/10,g=qr(60,95)/100,E=qr(2,20)*50,a=R1*Math.pow(E/100,-g);return{q:`Calculează: o fotorezistență are R(100 lx) = ${qf(R1)} kΩ și γ = ${qf(g)}. Cât este rezistența ei la ${E} lx?`,a,u:"kΩ",tol:0.01,e:`R = R₁₀₀(E/100 lx)<sup>−γ</sup> = ${qf(a,3)} kΩ.`};}},
 {make(){const g0=qr(60,95)/100,E1=qr(5,20)*10,k=[2,4,5,10][qr(0,3)],R1=qr(10,40)/10,R2=Math.round(R1*Math.pow(k,-g0)*1000)/1000,a=Math.log(R1/R2)/Math.log(k);return{q:`Calculează: rezistența este ${qf(R1)} kΩ la ${E1} lx și ${qf(R2,4)} kΩ la ${E1*k} lx. Cât este exponentul γ?`,a,u:"",tol:0.01,e:`γ = ln(R₁/R₂)/ln(E₂/E₁) = ${qf(a,3)}.`};}}
];
