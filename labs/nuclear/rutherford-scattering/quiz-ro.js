// Întrebările quizului pentru împrăștierea Rutherford (română).
const QUIZ=[
 {q:"Ce a arătat observarea particulelor alfa împrăștiate la unghiuri mari?",o:["sarcina pozitivă a atomului este concentrată într-un nucleu foarte mic","atomul este o sferă uniformă de sarcină pozitivă","particulele alfa sunt absorbite de electroni"],a:0,e:"Numai un câmp electric foarte intens, lângă o sarcină concentrată, poate întoarce o particulă alfa."},
 {q:"De ce, sub circa 10°, punctele se abat de la legea 1/sin⁴(θ/2)?",o:["domină împrăștierea multiplă la unghiuri mici și lărgimea fasciculului","nucleul este prea mare","detectorul este saturat"],a:0,e:"Multe devieri mici pe atomi diferiți se compun statistic și lărgesc fasciculul."},
 {q:"Prezice, apoi verifică: de la 15° la 30°, viteza de numărare scade de aproximativ…",o:["15 ori","2 ori","4 ori"],a:0,e:"[sin(15°)/sin(7,5°)]⁴ ≈ 15,5."},
 {q:"Prezice, apoi verifică: la același unghi, foița de aur de 1 µm dă față de cea de 2 µm o viteză de numărare…",o:["cam la jumătate","de patru ori mai mică","egală"],a:0,e:"Numărul de nuclee întâlnite este proporțional cu grosimea."},
 {q:"Măsoară în aplicație: cu aur de 2 µm și colimatorul larg, câte impulsuri pe secundă se numără la 15° de centrul fasciculului? (aproximativ)",a:0.17,u:"s⁻¹",tol:0.45,e:"Circa 0,17 s⁻¹: câteva sute de impulsuri într-o jumătate de oră."},
 {q:"Măsoară în aplicație: fără foiță, cât este lărgimea totală la jumătatea înălțimii a fasciculului larg (grade)? (aproximativ)",a:6.3,u:"°",tol:0.25,e:"Profilul măsurat (fascicul și diafragma detectorului) are circa 6°."},
 {make(){const E=qr(40,80)/10,Z=[79,47,29,13][qr(0,3)],D=2*Z*1.44/E;return{q:`Calculează: distanța minimă de apropiere pentru o particulă alfa de ${qf(E,2)} MeV și un nucleu cu Z = ${Z} (în fm).`,a:D,u:"fm",tol:0.01,e:`D = 2·Z·1,44/E = ${qf(D,4)} fm.`};}},
 {make(){const a=qr(10,30),b=qr(40,90),r=Math.pow(Math.sin(b*Math.PI/360)/Math.sin(a*Math.PI/360),4);return{q:`Calculează: de câte ori este mai mare viteza de numărare la ${a}° decât la ${b}°, după legea lui Rutherford?`,a:r,u:"",tol:0.02,e:`[sin(${b}°/2)/sin(${a}°/2)]⁴ = ${qf(r,4)}.`};}}
];
