// Întrebările quizului pentru laboratorul puntea cu termistor NTC (română).
const QUIZ=[
 {q:"Rezistența unui termistor NTC scade puternic la încălzire deoarece…",o:["numărul purtătorilor liberi din semiconductor crește exponențial cu temperatura", "termistorul se dilată, deci secțiunea lui devine mai mare", "contactele cu firele de legătură se îmbunătățesc la încălzire"],a:0,
  e:"R = R₂₅·e<sup>B(1/T − 1/T₂₅)</sup>; într-un metal, dimpotrivă, rezistența crește lent cu temperatura."},
 {q:"La echilibru, citirea unei punți nu depinde de…",o:["tensiunea de alimentare", "rezistența termistorului", "temperatură"],a:0,
  e:"O metodă de zero compară rezistențe: indicatorul arată zero când raportul brațelor este cel potrivit, oricare ar fi tensiunea de alimentare."},
 {q:"Prezice, apoi verifică: mărești temperatura băii. Rezistența la care puntea se echilibrează…",o:["scade, cu circa 4% pe kelvin în jurul temperaturii camerei", "crește, cu circa 4% pe kelvin în jurul temperaturii camerei", "nu se schimbă: puntea compensează temperatura"],a:0,
  e:"dR/R = −B·dT/T²: pentru B = 3950 K la 298 K rezultă −4,4% pe kelvin."},
 {q:"Prezice, apoi verifică: în graficul lui ln R în funcție de 1/T, punctele se așază pe…",o:["o dreaptă de pantă pozitivă B", "o dreaptă de pantă negativă", "o curbă care se aplatizează"],a:0,
  e:"ln R = ln R₂₅ + B(1/T − 1/T₂₅)."},
 {q:`Măsoară în aplicație: termistorul B la 25 °C. Ce rezistență echilibrează puntea?`,a:10,u:"kΩ",tol:0.04,e:`R₂₅ = 10 kΩ pentru termistorul B (se acceptă 4%).`},
 {q:`Măsoară în aplicație: termistorul B. Ce constantă B obții din panta lui ln R în funcție de 1/T?`,a:3950,u:"K",tol:0.04,e:`B ≈ 3950 K (se acceptă 4%).`},
 {make(){const R=[5,10,15][qr(0,2)],B=qr(30,45)*100,t=qr(1,17)*5,a=R*Math.exp(B*(1/(273.15+t)-1/298.15));return{q:`Calculează: un termistor are R₂₅ = ${R} kΩ și B = ${B} K. Cât este rezistența lui la ${t} °C?`,a,u:"kΩ",tol:0.01,e:`R = R₂₅·e<sup>B(1/T − 1/298,15 K)</sup> = ${qf(a,3)} kΩ, cu T = ${qf(t+273.15,5)} K.`};}},
 {make(){const B0=qr(30,45)*100,t1=qr(1,5)*5,t2=t1+qr(4,10)*5,R1=qr(50,300)/10,R2=Math.round(R1*Math.exp(B0*(1/(273.15+t2)-1/(273.15+t1)))*1000)/1000,a=Math.log(R1/R2)/(1/(273.15+t1)-1/(273.15+t2));return{q:`Calculează: un termistor are ${qf(R1)} kΩ la ${t1} °C și ${qf(R2,4)} kΩ la ${t2} °C. Cât este B?`,a,u:"K",tol:0.01,e:`B = ln(R₁/R₂)/(1/T₁ − 1/T₂) = ${qf(a,4)} K, cu temperaturile în kelvini.`};}}
];
