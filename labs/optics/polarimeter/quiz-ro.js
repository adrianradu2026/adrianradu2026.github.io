// Întrebările quizului pentru laboratorul polarimetrul (română).
const SP={su:[66.5,78.4],gl:[52.7,62.0]};
const QUIZ=[
 {q:"Rotația planului de polarizare de către o soluție de zahăr este proporțională cu…",o:["concentrația și lungimea tubului", "pătratul concentrației", "intensitatea luminii"],a:0,
  e:"α = [α]·L·c: fiecare strat de soluție rotește planul cu aceeași cantitate mică, deci efectul se adună de-a lungul tubului."},
 {q:"De ce polarimetrul folosește un dispozitiv cu penumbră, în loc să caute întunericul maxim?",o:["ochiul compară două jumătăți alăturate mult mai precis decât găsește un minim", "dispozitivul cu penumbră dublează unghiul de rotație, deci se citește mai ușor", "dispozitivul cu penumbră face monocromatică lumina lămpii"],a:0,
  e:"În jurul stingerii luminozitatea variază foarte încet cu unghiul; egalizarea a două jumătăți la luminozitate mică este o metodă de zero sensibilă."},
 {q:"Prezice, apoi verifică: aceeași soluție de zaharoză, cu linia verde a mercurului (546 nm) în loc de lumina sodiului (589 nm). Rotația…",o:["este mai mare", "este mai mică", "este aceeași"],a:0,
  e:"Rotația optică crește spre lungimi de undă mai mici (dispersie rotatorie): [α] al zaharozei este 78,4 în loc de 66,5 °·ml/(g·dm)."},
 {q:"Prezice, apoi verifică: dublezi lungimea tubului, la aceeași concentrație. Rotația…",o:["se dublează", "rămâne aceeași", "se înjumătățește"],a:0,
  e:"α ∝ L."},
 {q:`Măsoară în aplicație: lumina sodiului, tub de 2 dm, zaharoză 10 g/100 ml. Ce rotație α obții (scăzând citirea de zero cu apă)?`,a:66.5*2*0.1,u:"°",abs:0.2,e:`α = [α]Lc = 66,5 × 2 × 0,10 = 13,30° (se acceptă ±0,2°).`},
 {q:`Măsoară în aplicație: linia verde a mercurului, tub de 1 dm, glucoză 20 g/100 ml. Ce rotație α obții (după scăderea citirii zero)?`,a:62.0*1*0.2,u:"°",abs:0.2,e:`α = 62,0 × 1 × 0,20 = 12,40° (se acceptă ±0,2°).`},
 {make(){const al=qr(20,300)/20,L=qr(1,2),a=al/(66.5*L)*100;return{q:`Calculează: o soluție de zaharoză într-un tub de ${L} dm rotește lumina sodiului cu ${qf(al)}°; [α] = 66,5 °·ml/(g·dm). Cât este concentrația ei?`,a,u:"g/100 ml",tol:0.01,e:`c = α/([α]L) = ${qf(a,3)} g/100 ml.`};}},
 {make(){const i=qr(0,1),N=["zaharoză", "glucoză"][i],k=["su","gl"][i],c=qr(2,25),L=qr(1,2),a=SP[k][0]*L*c/100;return{q:`Calculează: ce rotație produce o soluție de ${N} de ${c} g/100 ml într-un tub de ${L} dm, cu lumina sodiului ([α] = ${qf(SP[k][0])} °·ml/(g·dm))?`,a,u:"°",tol:0.01,e:`α = [α]Lc = ${qf(a,3)}°.`};}}
];
