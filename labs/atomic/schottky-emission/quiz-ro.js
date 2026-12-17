// Întrebările quizului pentru laboratorul emisia termoelectronică (română).
const QUIZ=[
 {q:"Curentul de emisie al unui metal încălzit crește extrem de repede cu temperatura deoarece…",o:["ies doar electronii cu energia peste lucrul de extracție", "metalul se dilată și suprafața lui devine mai mare", "rezistența filamentului scade la încălzire"],a:0,
  e:"Legea Richardson–Dushman: j = AT²e<sup>−W/(kT)</sup>."},
 {q:"La saturație curentul anodic mai crește lent cu tensiunea anodică deoarece…",o:["câmpul electric de la catod coboară bariera (efectul Schottky)", "catodul este încălzit suplimentar de curentul anodic", "sarcina spațială de lângă catod continuă să crească"],a:0,
  e:"Bariera scade cu ΔW = √(e³E/(4πε₀)), deci ln I crește liniar cu √U; extrapolarea la câmp zero dă curentul de emisie adevărat."},
 {q:"Prezice, apoi verifică: wolfram toriat în loc de wolfram pur. Același curent de emisie se obține…",o:["la o temperatură mult mai mică", "la o temperatură mai mare", "la aceeași temperatură"],a:0,
  e:"Stratul de toriu coboară lucrul de extracție de la circa 4,5 eV la circa 2,6 eV."},
 {q:"Prezice, apoi verifică: în graficul lui ln(I/T²) în funcție de 1/T, punctele se așază pe…",o:["o dreaptă de pantă −W/k", "o dreaptă de pantă +W/k", "o parabolă"],a:0,
  e:"ln(I/T²) = ln(AS) − W/(kT): panta dreptei Richardson dă lucrul de extracție."},
 {q:`Măsoară în aplicație: catod de wolfram pur. Ce lucru de extracție obții din dreapta Richardson?`,a:4.52,u:"eV",tol:0.07,e:`W ≈ 4,5 eV pentru wolfram (se acceptă 7%).`},
 {q:`Măsoară în aplicație: catod de wolfram toriat. Ce lucru de extracție obții?`,a:2.63,u:"eV",tol:0.08,e:`W ≈ 2,6 eV (se acceptă 8%).`},
 {make(){const W=qr(25,50)/10,T1=qr(15,22)*100,T2=T1+qr(1,3)*100,a=(T2/T1)**2*Math.exp(-W/8.617333e-5*(1/T2-1/T1));return{q:`Calculează: W = ${qf(W)} eV. De câte ori crește curentul de emisie când temperatura crește de la ${T1} K la ${T2} K? (k = 8,617 × 10⁻⁵ eV/K)`,a,u:"",tol:0.02,e:`I₂/I₁ = (T₂/T₁)²·e<sup>−(W/k)(1/T₂ − 1/T₁)</sup> = ${qf(a,3)}.`};}},
 {make(){const E=qr(2,90)/10,a=3.7947e-5*Math.sqrt(E*1e6)*1000;return{q:`Calculează: cu cât coboară bariera un câmp de ${qf(E)} × 10⁶ V/m la catod? (ΔW = 3,795 × 10⁻⁵ eV·√(E în V/m))`,a,u:"meV",tol:0.01,e:`ΔW = ${qf(a,3)} meV.`};}}
];
