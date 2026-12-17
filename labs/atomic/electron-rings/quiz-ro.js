// Întrebările quizului pentru laboratorul difracția electronilor (română).
const LAM=u=>1226.43/Math.sqrt(u*1000)/Math.sqrt(1+u*1000/1.022e6),DIA=(d,u)=>2*13.5*Math.tan(2*Math.asin(LAM(u)/(2*d)));   // λ (pm) for U in kV; ring diameter (cm)
const QUIZ=[
 {q:"Inelele de pe ecran arată că electronii…",o:["se comportă ca o undă, cu lungimea de undă de Broglie λ = h/p", "sunt deviați de câmpul electric al anodului", "pierd energie în folie"],a:0,
  e:"Particulele clasice ar da o singură pată; inelele sunt maxime de difracție, ca ale razelor X."},
 {q:"De ce apar inele, și nu pete izolate?",o:["folia este policristalină: cristalitele ei sunt orientate la întâmplare", "fasciculul de electroni se rotește rapid în jurul axei tubului", "ecranul fluorescent este curbat și întinde fiecare pată într-un cerc"],a:0,
  e:"Pentru fiecare familie de plane, cristalitele care satisfac legea lui Bragg trimit electroni pe un con cu semiunghiul 2θ, care taie ecranul după un cerc."},
 {q:"Prezice, apoi verifică: mărești tensiunea de accelerare. Inelele…",o:["se micșorează: lungimea de undă scade ca 1/√U", "se măresc", "își păstrează diametrul și doar devin mai luminoase"],a:0,
  e:"λ = h/√(2meU), iar diametrul este aproape proporțional cu λ."},
 {q:"Prezice, apoi verifică: grafit. Inelul interior corespunde…",o:["distanței mai mari dintre plane (213 pm)", "distanței mai mici dintre plane (123 pm)", "grosimii foliei"],a:0,
  e:"sin θ = λ/(2d): o distanță mai mare dă un unghi mai mic."},
 {make(){const a=DIA(213,4);return{q:`Măsoară în aplicație: grafit, U = 4,0 kV. Cât este diametrul inelului interior?`,a,u:"cm",tol:0.04,e:`λ ≈ 19,4 pm, sin θ = λ/(2d) cu d = 213 pm, D = 2L tg 2θ ≈ ${qf(a,3)} cm (se acceptă 4%).`};}},
 {q:`Măsoară în aplicație: grafit, din dreapta inelului interior. Ce distanță între plane d₁ obții?`,a:213,u:"pm",tol:0.04,e:`d₁ ≈ 213 pm (se acceptă 4%).`},
 {make(){const U=qr(20,100)*100,a=1226.43/Math.sqrt(U);return{q:`Calculează: cât este lungimea de undă de Broglie a electronilor accelerați la ${U} V? (nerelativist: λ = 1226,43 pm/√U)`,a,u:"pm",tol:0.01,e:`λ = ${qf(a,4)} pm.`};}},
 {make(){const U=qr(25,50)*100,d=[213,123,233.8,202.5,143.2][qr(0,4)],l=1226.43/Math.sqrt(U),a=2*13.5*l/d;return{q:`Calculează: electroni accelerați la ${U} V, distanța dintre plane d = ${qf(d,4)} pm, distanța folie–ecran L = 13,5 cm. Cât este diametrul inelului în aproximația unghiurilor mici?`,a,u:"cm",tol:0.01,e:`λ = ${qf(l,4)} pm și D ≈ 2Lλ/d = ${qf(a,3)} cm.`};}}
];
