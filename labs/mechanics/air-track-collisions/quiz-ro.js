// Întrebările quizului pentru laboratorul ciocnirilor pe pista cu pernă de aer (română).
const QUIZ=[
 {q:"De ce se conservă impulsul total al celor două cărucioare chiar și într-o ciocnire plastică?",o:["forțele din ciocnire sunt interioare, iar pe orizontală nu acționează forțe exterioare","energia cinetică se conservă și ea","cărucioarele au mase egale"],a:0,
  e:"Doar o forță exterioară poate schimba impulsul total; energia cinetică, în schimb, se pierde în tampoane."},
 {q:"Ce arată un coeficient de restituire e = 0?",o:["cărucioarele rămân împreună după ciocnire","cărucioarele se opresc amândouă","energia cinetică se conservă"],a:0,
  e:"e = (v₂′ − v₁′)/(v₁ − v₂) = 0 înseamnă viteze finale egale: ciocnirea plastică."},
 {q:"Prezice, apoi verifică: căruciorul 1 lovește căruciorul 2, aflat în repaus, de aceeași masă, cu tampoane elastice. Ce face căruciorul 1?",o:["aproape se oprește","se întoarce cu aceeași viteză","continuă cu jumătate din viteză"],a:0,
  e:"Pentru e ≈ 1 și mase egale, v₁′ = v₁(1 − e)/2 ≈ 0: viteza trece aproape toată la căruciorul 2."},
 {q:"Prezice, apoi verifică: la separarea cu arc, căruciorul 1 are de două ori masa căruciorului 2. Viteza lui este…",o:["jumătate din a căruciorului 2, în sens opus","egală cu a căruciorului 2, în sens opus","dublă față de a căruciorului 2"],a:0,
  e:"Impulsul total rămâne zero: m₁v₁′ = −m₂v₂′."},
 {q:`Măsoară în aplicație: citește cu șublerul lățimea stegulețului. Cât este (de ordinul a 25 mm)?`,a:25,u:"mm",tol:0.08,e:`Stegulețul are în jur de 25 mm; valoarea exactă diferă de la un student la altul, cu o rezoluție de 0,05 mm.`},
 {q:`Măsoară în aplicație: cu pista nivelată, lansatorul mediu și fără mase adăugate, cât este viteza căruciorului 1 la prima poartă?`,a:0.4,u:"m/s",tol:0.08,e:`v = d/Δt ≈ 0,40 m/s pentru lansatorul mediu.`},
 {make(){const m1=qr(20,40)*10,m2=qr(15,40)*10,v=qr(25,60)/100,vf=m1*v/(m1+m2);return{q:`Calculează: un cărucior de ${m1} g, cu viteza ${qf(v)} m/s, se prinde de unul de ${m2} g aflat în repaus. Cu ce viteză pleacă împreună?`,a:vf,u:"m/s",tol:0.01,e:`v′ = m₁v/(m₁ + m₂) = ${qf(vf,3)} m/s.`};}},
 {make(){const v1=qr(30,60)/100,r=[1.5,2,2.5,3][qr(0,3)],ee=qr(50,90)/100,v1p=Math.round(v1*(1-ee*r)/(1+r)*100)/100,v2p=Math.round(v1*(1+ee)/(1+r)*100)/100,e=(v2p-v1p)/v1;return{q:`Calculează: căruciorul 1 lovește cu ${qf(v1)} m/s căruciorul 2 în repaus; după ciocnire v₁′ = ${qf(v1p)} m/s și v₂′ = ${qf(v2p)} m/s. Cât este coeficientul de restituire?`,a:e,u:"",tol:0.01,e:`e = (v₂′ − v₁′)/v₁ = ${qf(e,3)}.`};}}
];
