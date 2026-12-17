// Întrebările quizului pentru laboratorul timpul mort (română).
const QUIZ=[
 {q:"Din cauza timpului mort, contorul înregistrează…",o:["mai puține impulsuri decât particulele care ajung la el, cu atât mai puține cu cât viteza de numărare este mai mare", "mai multe impulsuri decât particulele care ajung la el, cu atât mai multe cu cât viteza de numărare este mai mare", "exact atâtea impulsuri câte particule, oricare ar fi viteza de numărare"],a:0,
  e:"Pentru un contor neparalizabil m = n/(1 + nτ): fracțiunea pierdută, mτ, crește cu viteza de numărare."},
 {q:"În metoda celor două surse, timpul mort rezultă din faptul că…",o:["viteza măsurată cu A și B împreună este mai mică decât suma vitezelor măsurate separat", "cele două surse au aceeași activitate, deci vitezele lor trebuie să fie egale", "fondul se dublează când sub contor se așază două surse"],a:0,
  e:"Vitezele adevărate se adună, cele măsurate nu: τ ≈ (m<sub>A</sub> + m<sub>B</sub> − m<sub>AB</sub> − m<sub>f</sub>)/(2m<sub>A</sub>m<sub>B</sub>)."},
 {q:"Prezice, apoi verifică: adaugi surse etalon identice una câte una. Viteza măsurată…",o:["crește mai încet decât proporțional cu numărul de surse", "crește exact proporțional cu numărul de surse", "crește mai repede decât proporțional cu numărul de surse"],a:0,
  e:"n = kn₀ este proporțională cu numărul de surse, dar m = n/(1 + nτ) se curbează spre limita 1/τ."},
 {q:"Prezice, apoi verifică: aceleași surse măsurate cu tubul C (timp mort mai mare) în locul tubului A dau…",o:["o viteză măsurată mai mică", "o viteză măsurată mai mare", "aceeași viteză măsurată"],a:0,
  e:"Cu cât timpul mort este mai lung, cu atât mai multe particule sosesc cât contorul este orb."},
 {q:`Măsoară în aplicație: tubul B, metoda celor două surse. Ce timp mort obții?`,a:250,u:"µs",tol:0.22,e:`τ ≈ 250 µs pentru tubul B (se acceptă 22%: diferă cu până la 10% de la o sesiune la alta, iar metoda este sensibilă la statistica numărării, deci folosește timpi lungi).`},
 {q:`Măsoară în aplicație: tubul C. Ce timp mort obții?`,a:400,u:"µs",tol:0.2,e:`τ ≈ 400 µs pentru tubul C (se acceptă 20%).`},
 {make(){const m=qr(20,200)*10,t=qr(10,40)*10,a=m/(1-m*t*1e-6);return{q:`Calculează: un contor cu τ = ${t} µs înregistrează ${m} impulsuri pe secundă. Cât este viteza adevărată?`,a,u:"s⁻¹",tol:0.01,e:`n = m/(1 − mτ) = ${qf(a,4)} s⁻¹.`};}},
 {make(){const n=qr(50,500)*10,t=qr(10,40)*10,a=n/(1+n*t*1e-6);return{q:`Calculează: la un contor neparalizabil cu τ = ${t} µs ajung ${n} particule pe secundă. Ce viteză înregistrează?`,a,u:"s⁻¹",tol:0.01,e:`m = n/(1 + nτ) = ${qf(a,4)} s⁻¹.`};}}
];
