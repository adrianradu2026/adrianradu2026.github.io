// Întrebările quizului pentru laboratorul legea puterii 3/2 (română).
const GP=(ra,l)=>8*Math.PI*8.8541878e-12*l/(9*ra)*Math.sqrt(2*1.75882e11)*1000;   // perveance (mA/V^1.5), ra and l in m
const QUIZ=[
 {q:"La tensiuni anodice mici, curentul unei diode cu vid este limitat de…",o:["sarcina spațială: norul de electroni de lângă catod", "rezistența anodului și a firelor de legătură", "temperatura anodului, care este prea mică"],a:0,
  e:"Norul micșorează câmpul la catod până când trece doar o parte din electronii emiși: I ∝ U<sup>3/2</sup>, oricare ar fi temperatura catodului."},
 {q:"La saturație, curentul anodic…",o:["este întregul curent de emisie al catodului și depinde de temperatura lui", "continuă să crească ca U<sup>3/2</sup> și nu depinde de temperatura catodului", "este zero, deoarece sarcina spațială oprește toți electronii"],a:0,
  e:"Când anodul colectează toți electronii emiși, creșterea tensiunii aproape că nu mai schimbă curentul."},
 {q:"Prezice, apoi verifică: treci la o treaptă de încălzire mai mare. În regiunea de sarcină spațială (tensiuni mici) curentul…",o:["aproape nu se schimbă; crește doar curentul de saturație", "crește proporțional cu încălzirea, la fel ca și curentul de saturație", "scade, deoarece lângă catod se îngrămădesc mai mulți electroni"],a:0,
  e:"Legea 3/2 conține doar geometria și constante universale; temperatura catodului fixează doar nivelul de saturație."},
 {q:"Prezice, apoi verifică: în reprezentare dublu logaritmică, punctele din regiunea de sarcină spațială se așază pe o dreaptă de pantă…",o:["3/2", "1", "2"],a:0,
  e:"ln I = ln G + (3/2) ln U."},
 {make(){const a=window.diodeCurrent(25,4,'a');return{q:`Selectează dioda cu r<sub>a</sub> = 5 mm și l = 20 mm. Alege treapta de încălzire 4, tensiunea U = 25 V și domeniul de 10 mA. Ce curent anodic indică miliampermetrul?`,a,u:"mA",abs:0.25,e:`Modelul dă ${qf(a,3)} mA. Pe domeniul de 10 mA, toleranța de citire este ±0,25 mA (2,5 % din valoarea de capăt de scară).`};}},
 {q:`O diodă cu vid ideală respectă legea Child–Langmuir atât la 10 V, cât și la 40 V. Ce valoare prezice legea pentru raportul I(40 V)/I(10 V)?`,a:8,u:"",abs:0,e:`I ∝ U<sup>3/2</sup>, deci I(40 V)/I(10 V) = (40/10)<sup>3/2</sup> = 8. Tensiunea suplimentară din simulare și incertitudinea de citire a miliampermetrului pot modifica raportul măsurat.`},
 {make(){const U1=qr(5,20),I1=qr(10,60)/10,U2=U1*[2,3,4,5][qr(0,3)],a=I1*Math.pow(U2/U1,1.5);return{q:`Calculează: în regiunea de sarcină spațială curentul este ${qf(I1)} mA la ${U1} V. Cât este la ${U2} V?`,a,u:"mA",tol:0.01,e:`I₂ = I₁(U₂/U₁)<sup>3/2</sup> = ${qf(a,3)} mA.`};}},
 {make(){const ra=[4,5,6,8,10][qr(0,4)],l=[15,20,25,30][qr(0,3)],U=qr(10,60),a=GP(ra/1000,l/1000)*Math.pow(U,1.5);return{q:`Calculează: diodă cilindrică cu r<sub>a</sub> = ${ra} mm și l = ${l} mm, catod subțire. Cât este curentul limitat de sarcina spațială la U = ${U} V? (ε₀ = 8,854 × 10⁻¹² F/m, e/m = 1,759 × 10¹¹ C/kg)`,a,u:"mA",tol:0.01,e:`I = (8πε₀l/(9r<sub>a</sub>))·√(2e/m)·U<sup>3/2</sup> = ${qf(a,3)} mA.`};}}
];
