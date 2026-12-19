// Întrebările quizului pentru laboratorul răcirii corpurilor (română).
const QUIZ=[
 {q:"Ce reprezintă constanta de timp τ din legea lui Newton a răcirii?",o:["timpul în care diferența de temperatură scade de e ori","timpul până la răcirea completă","timpul în care temperatura scade la jumătate"],a:0,e:"T − T_a = (T₀ − T_a)e^(−t/τ), cu τ = mc/(hA)."},
 {q:"De ce se răcește un corp lustruit aproape deloc într-un clopot vidat?",o:["în vid nu există convecție, iar emisivitatea lui este foarte mică","vidul izolează prin conducție","în vid căldura specifică crește"],a:0,e:"Radiația este proporțională cu ε, de câteva sutimi pentru o suprafață lustruită; conducția prin suport este și ea redusă."},
 {q:"Prezice, apoi verifică: în aer liniștit, cilindrul de aluminiu negru față de cel lustruit, pornind de la aceeași temperatură, se răcește…",o:["mai repede","mai încet","la fel"],a:0,e:"Radiația adaugă la h un termen comparabil cu convecția naturală."},
 {q:"Prezice, apoi verifică: la ventilator, exponentul n al legii de răcire este, față de aerul liniștit…",o:["mai aproape de 1","mai mare","egal cu 4"],a:0,e:"În convecția forțată, h aproape nu depinde de ΔT."},
 {q:"Măsoară în aplicație: în aer liniștit, cu suprafață neagră, cât este exponentul n pentru cilindrul de aluminiu, de la 120 °C? (aproximativ)",a:1.2,u:"",abs:0.12,e:"Convecția naturală dă n ≈ 1,25, radiația îl modifică puțin."},
 {q:"Măsoară în aplicație: de câte ori este mai mare h la ventilator 4 m/s decât în aer liniștit, pentru cilindrul negru? (aproximativ)",a:3.2,u:"",abs:0.8,e:"Convecția forțată crește h de câteva ori."},
 {make(){const m=qr(100,400),c=qr(380,900,10),A=qr(50,150),tau=qr(600,2000,10),h=m/1000*c/(A*1e-4*tau);return{q:`Calculează: un corp cu m = ${m} g, c = ${c} J/(kg·K) și A = ${A} cm² are constanta de răcire τ = ${tau} s. Cât este h (W·m⁻²·K⁻¹)?`,a:h,u:"W·m⁻²·K⁻¹",tol:0.02,e:`h = mc/(Aτ) = ${qf(h,3)} W·m⁻²·K⁻¹.`};}},
 {make(){const e=qr(50,95)/100,T=qr(320,380),h=4*e*5.67e-8*T**3;return{q:`Calculează: coeficientul de transfer prin radiație h_r ≈ 4εσT³ pentru ε = ${qf(e,2)} și T = ${T} K.`,a:h,u:"W·m⁻²·K⁻¹",tol:0.02,e:`h_r = ${qf(h,3)} W·m⁻²·K⁻¹.`};}}
];
