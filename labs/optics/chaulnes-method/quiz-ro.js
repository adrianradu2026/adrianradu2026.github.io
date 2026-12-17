// Întrebările quizului pentru laboratorul metoda Duc de Chaulnes (română).
const QUIZ=[
 {q:"Văzut de sus, printr-o placă cu indicele de refracție n și grosimea d, un reper aflat sub placă pare să fie la adâncimea…",o:["d/n, mai aproape decât este", "n·d, mai adânc decât este", "d, fiindcă placa este plană"],a:0,
  e:"Razele se depărtează de normală când ies din placă; prelungite înapoi, par să vină dintr-un punct mai înalt. Pentru raze apropiate de normală, d′ = d/n."},
 {q:"De ce formula simplă d′ = d/n este precisă în acest experiment?",o:["obiectivul microscopului primește doar raze apropiate de normală, pentru care tg ≈ sin", "plăcile sunt foarte subțiri, deci razele aproape că nu se deplasează în ele", "lumina este monocromatică, deci indicele de refracție are o singură valoare"],a:0,
  e:"Doar la unghiuri mici tg i/tg r este egal cu sin i/sin r = n; apertura mică a obiectivului selectează tocmai astfel de raze."},
 {q:"Prezice, apoi verifică: plăci din același material, groase de 2 mm și de 6 mm. Care dă indicele mai precis?",o:["placa de 6 mm", "placa de 2 mm", "sunt la fel de precise"],a:0,
  e:"Incertitudinea de focalizare și citire (circa 0,02 mm) este aceeași, deci contribuția ei relativă Δd/d + Δd′/d′ este de trei ori mai mică la placa mai groasă."},
 {q:"Prezice, apoi verifică: plăci de sticlă crown și flint de aceeași grosime. Prin care dintre ele reperul pare mai sus (mai aproape de fața de sus)?",o:["prin flint", "prin crown", "la fel prin amândouă"],a:0,
  e:"d′ = d/n este mai mic pentru indicele mai mare: flintul (n ≈ 1,62) arată reperul mai sus decât crownul (n ≈ 1,52)."},
 {q:`Măsoară în aplicație: placa de sticlă flint. Ce indice de refracție obții din n = (h₃ − h₁)/(h₃ − h₂)?`,a:1.620,u:"",abs:0.03,e:`Flintul folosit în aplicație are n ≈ 1,620 (se acceptă ±0,03, incertitudinea de focalizare). Fă media mai multor seturi de citiri, cu placa cea mai groasă.`},
 {q:`Măsoară în aplicație: stratul de apă din cuvă. Ce indice de refracție obții?`,a:1.333,u:"",abs:0.03,e:`Apa are n ≈ 1,333 (se acceptă ±0,03).`},
 {make(){const h1=qr(300,500)/100,d=qr(200,600)/100,n=1.4+qr(0,30)/100,h3=h1+d,h2=Math.round((h3-d/n)*100)/100,a=(h3-h1)/(h3-h2);return{q:`Calculează: citirile h₁ = ${qf(h1)} mm (reperul fără placă), h₂ = ${qf(h2)} mm (reperul prin placă), h₃ = ${qf(h3)} mm (suprafața plăcii). Cât este indicele de refracție?`,a,u:"",tol:0.005,e:`n = (h₃ − h₁)/(h₃ − h₂) = ${qf(a)}.`};}},
 {make(){const d=qr(20,80)/10,n=[1.333,1.491,1.517,1.62][qr(0,3)],a=d/n;return{q:`Calculează: o placă groasă de ${qf(d)} mm are n = ${qf(n)}. Cât este grosimea ei aparentă?`,a,u:"mm",tol:0.01,e:`d′ = d/n = ${qf(a,3)} mm.`};}}
];
