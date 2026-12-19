// Întrebările quizului pentru aplicația despre titirez și giroscop (română).
const QUIZ=[
 {q:"De ce un titirez care se rotește repede nu cade sub acțiunea greutății?",o:["momentul greutății rotește momentul cinetic în loc să-l mărească pe direcția căderii","forța centrifugă îl ține drept","greutatea lui scade când se rotește"],a:0,e:"dL/dt = M este perpendicular pe L, deci L își schimbă doar direcția: precesie."},
 {q:"În jurul cărei axe principale este instabilă rotația liberă a unui corp?",o:["axa cu momentul de inerție intermediar","axa cu momentul de inerție cel mai mare","axa cu momentul de inerție cel mai mic"],a:0,e:"Perturbațiile cresc exponențial numai pentru axa intermediară."},
 {q:"Prezice, apoi verifică: dacă dublezi rotația proprie a titirezului, viteza de precesie…",o:["se înjumătățește","se dublează","nu se schimbă"],a:0,e:"Ω = m·g·l/(I₃·ω₃)."},
 {q:"Prezice, apoi verifică: pentru un disc liber (I₃/I₁ = 2), conul spațial se află…",o:["în interiorul conului corpului","în exteriorul conului corpului","nu există"],a:0,e:"Pentru corpuri turtite, ω este între axă și L de cealaltă parte: conul corpului îl înconjoară pe cel spațial."},
 {q:"Măsoară în aplicație: care este precesia titirezului rapid la 20 rot/s (în rad/s)?",a:4.337,u:"rad/s",tol:0.02,e:"Ω = m·g·l/(I₃·ω₃) = 0,02453/(4,5·10⁻⁵·125,7)."},
 {q:"Măsoară în aplicație: pentru corpul liber cu I₃/I₁ = 2, unghi de 15° și 1 rot/s, care este precesia lui ω în sistemul corpului (în rad/s)?",a:6.069,u:"rad/s",tol:0.02,e:"Ω_c = (I₃/I₁ − 1)·ω·cos 15°."},
 {make(){const f=qr(20,100),w=2*Math.PI*f,O=0.1*9.81*0.025/(4.5e-5*w);return{q:`Calculează: viteza de precesie a unui titirez cu m·g·l = 0,02453 N·m și I₃ = 4,5·10⁻⁵ kg·m², care se rotește cu ${f} rot/s (în rad/s).`,a:O,u:"rad/s",tol:0.02,e:`Ω = m·g·l/(I₃·ω₃) = ${qf(O,3)} rad/s.`};}},
 {make(){const k=qr(12,20)/10,w3=qr(5,20),O=(k-1)*w3;return{q:`Calculează: precesia lui ω în sistemul corpului pentru I₃/I₁ = ${qf(k,2)} și ω₃ = ${w3} rad/s (în rad/s).`,a:O,u:"rad/s",tol:0.02,e:`Ω_c = (I₃/I₁ − 1)·ω₃ = ${qf(O,3)} rad/s.`};}}
];
