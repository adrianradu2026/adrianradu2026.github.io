// Întrebările quizului pentru laboratorul conservării momentului cinetic (română).
const QUIZ=[
 {q:"De ce se conservă momentul cinetic când inelul cade pe platformă, deși frecarea dintre ele încetinește platforma?",o:["frecarea dintre inel și platformă este o forță interioară sistemului","frecarea nu produce moment","platforma nu are frecare cu inelul"],a:0,
  e:"Doar momentele exterioare schimbă momentul cinetic total; frecarea internă îl redistribuie între inel și platformă."},
 {q:"Ce se întâmplă cu energia cinetică la cuplarea inelului?",o:["scade: K₂/K₁ = I₁/I₂","rămâne constantă","crește, pentru că inelul începe să se rotească"],a:0,
  e:"Cu L constant, K = L²/(2I) scade când I crește."},
 {q:"Prezice, apoi verifică: masele alunecă de la 5 cm la 25 cm. Viteza unghiulară…",o:["scade","crește","rămâne aceeași"],a:0,e:"Momentul de inerție crește, iar Iω rămâne constant."},
 {q:"Prezice, apoi verifică: pe aceeași platformă cade, pe rând, inelul de aluminiu și cel de oțel (aceleași dimensiuni). După care cădere viteza unghiulară scade mai mult?",o:["după inelul de oțel","după inelul de aluminiu","la fel"],a:0,e:"Inelul de oțel are momentul de inerție mai mare."},
 {q:"Măsoară în aplicație: cât este, în medie, raportul L₂/L₁ pentru căderea inelelor?",a:1,u:"",tol:0.03,e:"Momentul cinetic se conservă: raportul este 1, cu mici abateri din cauza frecării."},
 {q:"Măsoară în aplicație: determină I₀ cu greutatea de 20 g și cu cea de 100 g (același mosor). Cât este raportul celor două valori?",a:1,u:"",tol:0.04,e:"Momentul de inerție al platformei nu depinde de greutatea folosită."},
 {make(){const I1=qr(15,25)/1000,m=qr(5,15)/10,R1=0.06,R2=0.1,I2=m*(R1*R1+R2*R2)/2,w1=qr(60,120)/10,w2=I1*w1/(I1+I2);return{q:`Calculează: o platformă cu I₁ = ${qf(I1)} kg·m² se rotește cu ${qf(w1)} rad/s; pe ea cade un inel de ${qf(m)} kg cu razele 60 și 100 mm. Cu ce viteză unghiulară se rotesc împreună?`,a:w2,u:"rad/s",tol:0.01,e:`I₂ = m(R₁² + R₂²)/2 = ${qf(I2,3)} kg·m²; ω₂ = I₁ω₁/(I₁ + I₂) = ${qf(w2,3)} rad/s.`};}},
 {make(){const m=qr(20,100)/1000,r=qr(10,15)/1000,a=qr(5,30)/10,af=-qr(3,9)/100,I=m*r*(9.81-r*a)/(a-af);return{q:`Calculează: o greutate de ${qf(m*1000)} g, cu firul pe un mosor de rază ${qf(r*1000)} mm, accelerează platforma cu ε = ${qf(a)} rad/s²; după desprinderea firului ε_f = ${qf(af)} rad/s². Cât este I₀ (g = 9,81 m/s²)?`,a:I,u:"kg·m²",tol:0.01,e:`I₀ = m r(g − rε)/(ε − ε_f) = ${qf(I,3)} kg·m².`};}}
];
