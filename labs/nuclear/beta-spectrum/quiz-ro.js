// Întrebările quizului pentru laboratorul spectroscopia beta (română).
const QPT=t=>Math.sqrt(t*t+2*t*511.0),QTK=p=>Math.sqrt(p*p+511.0*511.0)-511.0;   // pc from T and T from pc (keV)
const QUIZ=[
 {q:"Spectrul de energie al electronilor emiși în dezintegrarea β este continuu deoarece…",o:["energia de dezintegrare se împarte între electron și un antineutrin", "electronii pierd cantități diferite de energie în interiorul sursei", "nucleele sursei au mase puțin diferite"],a:0,
  e:"Doar suma celor două energii este fixă; electronul poate lua orice valoare până la energia maximă T₀."},
 {q:"Spectrometrul magnetic sortează electronii după…",o:["impuls: doar cei cu p = eBρ ajung la contor", "sarcină: doar cei cu sarcina −e ajung la contor", "timpul de zbor: doar cei mai rapizi ajung la contor"],a:0,
  e:"Pentru ρ = 50 mm, pc (keV) = 14,99·B (mT); energia cinetică rezultă din T = √(p²c² + m²c⁴) − mc²."},
 {q:"Prezice, apoi verifică: sursa ²⁰⁴Tl, curentul electromagnetului mărit pas cu pas. Viteza de numărare…",o:["crește, trece printr-un maxim, apoi scade la fond", "crește nelimitat, proporțional cu curentul", "rămâne constantă, oricare ar fi curentul electromagnetului"],a:0,
  e:"Spectrul este o cocoașă largă care se termină la impulsul maxim, corespunzător lui T₀."},
 {q:"Prezice, apoi verifică: în spectrul lui ¹³⁷Cs apar, pe lângă spectrul continuu,…",o:["picuri înguste: electronii de conversie internă", "nicio altă structură, ca la ²⁰⁴Tl", "un al doilea spectru continuu de aceeași înălțime"],a:0,
  e:"Nucleul excitat de ¹³⁷Ba își poate ceda cei 661,7 keV direct unui electron K sau L, care pleacă cu o energie bine definită (624,2 keV pentru K)."},
 {q:`Măsoară în aplicație: ²⁰⁴Tl. Ce energie maximă T₀ obții?`,a:763.4,u:"keV",tol:0.07,e:`T₀ = 763 keV pentru ²⁰⁴Tl (se acceptă 7%).`},
 {q:`Măsoară în aplicație: ¹³⁷Cs. Cât este energia cinetică a electronilor din picul principal de conversie?`,a:624.2,u:"keV",tol:0.04,e:`Linia de conversie K: T = 661,7 keV − 37,4 keV (energia de legătură) ≈ 624 keV (se acceptă 4%).`},
 {make(){const B=qr(20,180),a=14.99*B;return{q:`Calculează: raza orbitei 50 mm, B = ${B} mT. Cât este pc pentru electronii care ajung la contor? (pc în keV = 14,99·B în mT)`,a,u:"keV",tol:0.01,e:`pc = 14,99 × ${B} = ${qf(a,4)} keV.`};}},
 {make(){const p=qr(30,250)*10,a=QTK(p);return{q:`Calculează: un electron are pc = ${p} keV. Cât este energia lui cinetică? (mc² = 511,0 keV)`,a,u:"keV",tol:0.01,e:`T = √((pc)² + (mc²)²) − mc² = ${qf(a,4)} keV.`};}}
];
