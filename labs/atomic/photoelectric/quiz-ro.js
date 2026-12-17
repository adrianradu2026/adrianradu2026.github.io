// Întrebările quizului pentru laboratorul efectul fotoelectric (română).
const QUIZ=[
 {q:"Tensiunea de frânare care anulează fotocurentul depinde de…",o:["frecvența luminii și de fotocatod, nu de intensitate", "intensitatea luminii, nu de frecvența ei", "aria anodului și de distanța lui față de catod"],a:0,
  e:"eU₀ = hν − W: fiecare electron preia energia unui singur foton."},
 {q:"Lumina cu frecvența sub pragul fotocatodului…",o:["nu scoate electroni, oricât de intensă ar fi", "scoate electroni dacă este destul de intensă", "scoate electroni după o expunere destul de lungă"],a:0,
  e:"Un foton cu hν < W nu poate elibera un electron, iar fotonii nu își însumează energiile."},
 {q:"Prezice, apoi verifică: deschizi irisul (mai multă lumină), același filtru. Fotocurentul la tensiune zero și tensiunea de stopare…",o:["curentul crește, tensiunea de stopare rămâne aceeași", "cresc amândouă", "curentul rămâne același, tensiunea de stopare crește"],a:0,
  e:"Mai mulți fotoni scot mai mulți electroni, dar fiecare electron are aceeași energie maximă."},
 {q:"Prezice, apoi verifică: schimbi filtrul de la galben (578 nm) la ultraviolet (365 nm). Tensiunea de stopare…",o:["crește", "scade", "rămâne aceeași"],a:0,
  e:"Lungime de undă mai mică înseamnă frecvență mai mare: U₀ = (hν − W)/e crește cu mai mult de 1 V."},
 {q:`Măsoară în aplicație: din panta dreptei U₀(ν) pentru un fotocatod, ce valoare a constantei lui Planck obții?`,a:6.626,u:"× 10⁻³⁴ J·s",tol:0.06,e:`h = e·pantă ≈ 6,63 × 10⁻³⁴ J·s (se acceptă 6%).`},
 {q:`Măsoară în aplicație: fotocatod de sodiu. Ce lucru de extracție obții din ordonata la origine a dreptei?`,a:2.29,u:"eV",tol:0.06,e:`W ≈ 2,29 eV pentru sodiu (se acceptă 6%).`},
 {make(){const l=[365.0,404.7,435.8,546.1][qr(0,3)],W=qr(140,220)/100,a=1239.84/l-W;return{q:`Calculează: lumină cu λ = ${qf(l,4)} nm cade pe un fotocatod cu W = ${qf(W)} eV. Ce tensiune de frânare anulează fotocurentul?`,a,u:"V",tol:0.015,e:`U₀ = (hc/λ − W)/e = ${qf(a,3)} V, cu hc = 1239,84 eV·nm.`};}},
 {make(){const W=qr(140,480)/100,a=1239.84/W;return{q:`Calculează: cât este lungimea de undă de prag a unui metal cu lucrul de extracție W = ${qf(W)} eV?`,a,u:"nm",tol:0.01,e:`λ₀ = hc/W = ${qf(a,4)} nm.`};}}
];
