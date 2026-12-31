// Întrebările quizului pentru laboratorul lentile subțiri (română).
const QUIZ=[
 {q:"O lentilă convergentă dă o imagine reală pe ecran doar dacă…",o:["obiectul este mai departe de lentilă decât distanța focală", "obiectul este între lentilă și focarul ei", "ecranul este mai aproape de lentilă decât distanța focală"],a:0,
  e:"1/s₂ = 1/f − 1/s₁ este pozitiv doar pentru s₁ > f; în interiorul distanței focale imaginea este virtuală."},
 {q:"De ce metoda Bessel elimină eroarea indicatorului suportului lentilei?",o:["folosește doar distanțele l și d, ambele neafectate de decalajul indicatorului", "folosește două lentile diferite, ale căror erori de indicator se compensează", "măsoară mărimea imaginii, care nu depinde de poziția lentilei"],a:0,
  e:"f = (l² − d²)/(4l): un decalaj constant al indicatorului se simplifică în d, iar l nu implică deloc lentila."},
 {q:"Prezice, apoi verifică: lentila se depărtează de obiect (s₁ crește, tot > f). Imaginea clară…",o:["se apropie de lentilă și devine mai mică", "se îndepărtează de lentilă și devine mai mare", "rămâne în același loc și își păstrează mărimea"],a:0,
  e:"Când s₁ crește, s₂ = s₁f/(s₁ − f) scade spre f, iar mărirea s₂/s₁ scade."},
 {q:"Prezice, apoi verifică: distanța obiect–ecran l = 35 cm cu lentila f = 10 cm. Câte poziții ale lentilei dau o imagine clară?",o:["niciuna, fiindcă l < 4f", "una, fiindcă l < 4f", "două, fiindcă l < 4f"],a:0,
  e:"Două poziții există doar pentru l > 4f; pentru l = 4f ele se contopesc într-una, la mijloc; sub 4f nicio imagine reală nu poate ajunge pe ecran."},
 {q:`Măsoară în aplicație: lentila f = 15 cm, obiectul la reperul 5,0 cm, indicatorul suportului la 35,0 cm. La ce citire a ecranului imaginea este clară?`,a:65,u:"cm",abs:0.8,e:`s₁ = 30 cm, deci s₂ = s₁f/(s₁ − f) = 30 cm: ecranul la circa 65 cm (se acceptă ±0,8 cm, fiindcă indicatorul suportului poate fi decalat, iar claritatea se apreciază cu ochiul).`},
 {q:`Măsoară în aplicație: metoda Bessel, lentila f = 10 cm, distanța obiect–ecran l = 60 cm. Cât este distanța d dintre cele două poziții ale lentilei?`,a:Math.sqrt(60*20),u:"cm",abs:0.5,e:`d = √(l(l − 4f)) = √(60 × 20) ≈ 34,6 cm (se acceptă ±0,5 cm).`},
 {make(){const s1=qr(15,60),s2=qr(15,90),a=s1*s2/(s1+s2);return{q:`Calculează: obiectul la s₁ = ${s1} cm, imaginea clară la s₂ = ${s2} cm în spatele lentilei. Cât este distanța focală?`,a,u:"cm",tol:0.01,e:`f = s₁s₂/(s₁ + s₂) = ${qf(a,3)} cm.`};}},
 {make(){const l=qr(60,140),f0=qr(8,l/4.5),d=Math.round(Math.sqrt(l*(l-4*f0))*10)/10,a=(l*l-d*d)/(4*l);return{q:`Calculează: metoda Bessel, distanța obiect–ecran l = ${l} cm, cele două poziții ale lentilei sunt la d = ${qf(d)} cm una de alta. Cât este f?`,a,u:"cm",tol:0.01,e:`f = (l² − d²)/(4l) = ${qf(a,3)} cm.`};}}
];
