// Întrebările quizului pentru laboratorul biprisma și oglinzile lui Fresnel (română).
const AB=(d1,A)=>2*d1*0.517*A*Math.PI/180;   // biprism, virtual source separation (m)
const QUIZ=[
 {q:"De ce sunt coerente cele două surse virtuale produse de biprismă?",o:["sunt imagini ale aceleiași surse reale", "biprisma face lumina monocromatică", "sunt două lămpi separate acordate împreună"],a:0,
  e:"Ambele fascicule provin din același front de undă, împărțit de cele două jumătăți ale biprismei; diferența lor de fază este fixă, deci pot interfera."},
 {q:"Distanța a dintre sursele virtuale se măsoară cu o lentilă în cele două poziții conjugate, ca a = √(a₁a₂). Avantajul este că…",o:["nu trebuie cunoscute nici distanța focală, nici mărirea", "lentila elimină din imagine aberațiile biprismei", "distanța a devine mai mare și se măsoară mai ușor"],a:0,
  e:"Cele două distanțe dintre imagini sunt a₁ = ma și a₂ = a/m; produsul lor este a², independent de m și de f."},
 {q:"Prezice, apoi verifică: mărești unghiul A al biprismei. Interfranja…",o:["scade", "crește", "rămâne aceeași"],a:0,
  e:"a = 2d₁(n − 1)A crește cu A, iar i = λL/a scade; franjele devin mai dese, iar zona de suprapunere mai largă."},
 {q:"Prezice, apoi verifică: muți ecranul mai departe (L mai mare). Interfranja…",o:["crește proporțional cu L", "scade proporțional cu L", "rămâne aceeași, oricare ar fi L"],a:0,
  e:"i = λL/a: distanța unghiulară λ/a este fixă, deci franjele de pe ecran se depărtează liniar cu distanța."},
 {make(){const a=589.3e-9*1/AB(0.1,0.5)*1000;return{q:`Măsoară în aplicație: biprisma Fresnel, A = 0,5°, lampa cu sodiu, d₁ = 10 cm, L = 1 m. Cât este interfranja i?`,a,u:"mm",tol:0.02,e:`a = 2d₁(n − 1)A ≈ 0,902 mm (n = 1,517), i = λL/a ≈ ${qf(a,3)} mm (se acceptă 2%). Numără cât mai multe interfranje între cursoare.`};}},
 {make(){const a=AB(0.1,0.5)*1000;return{q:`Măsoară în aplicație: același montaj (biprisma, A = 0,5°, d₁ = 10 cm). Ce distanță între sursele virtuale a = √(a₁a₂) obții cu lentila?`,a,u:"mm",tol:0.03,e:`a = 2d₁(n − 1)A ≈ ${qf(a,3)} mm (se acceptă 3%).`};}},
 {make(){const l=[532,589.3,632.8][qr(0,2)],L=qr(5,20)/10,s=qr(5,20)/10,a=l*1e-9*L/(s*1e-3)*1000;return{q:`Calculează: lungimea de undă ${qf(l)} nm, sursele la a = ${qf(s)} mm una de alta, ecranul la L = ${qf(L)} m. Cât este interfranja?`,a,u:"mm",tol:0.01,e:`i = λL/a = ${qf(a,3)} mm.`};}},
 {make(){const a1=qr(20,90)/10,a2=qr(5,30)/100,a=Math.sqrt(a1*a2);return{q:`Calculează: cu lentila, imaginile celor două surse virtuale sunt la a₁ = ${qf(a1)} mm una de alta într-o poziție și la a₂ = ${qf(a2)} mm în cealaltă. Cât este distanța dintre surse?`,a,u:"mm",tol:0.01,e:`a = √(a₁a₂) = ${qf(a,3)} mm.`};}}
];
