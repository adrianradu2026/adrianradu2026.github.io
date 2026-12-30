// Întrebările quizului pentru laboratorul difracția pe o fantă (română).
const XK=(l,a,D,k)=>D*Math.tan(Math.asin(k*l/a));
const QUIZ=[
 {q:"Minimele figurii de difracție pe o fantă apar la…",o:["a sin θ = kλ, k = ±1, ±2, …", "a sin θ = (k + 1/2)λ", "aceleași unghiuri pentru orice lărgime a fantei"],a:0,
  e:"Când diferența de drum dintre margini este kλ, fanta se împarte în perechi de fâșii ale căror unde se anulează."},
 {q:"Un fir subțire cu diametrul d dă (principiul lui Babinet)…",o:["aceleași minime ca o fantă de lărgime d, plus fasciculul direct", "nicio difracție, doar o umbră de lărgime d", "minime la unghiuri duble față de o fantă de lărgime d"],a:0,
  e:"Fanta și firul sunt ecrane complementare: în afara fasciculului direct câmpurile lor difractate sunt egale și opuse, deci figurile de intensitate coincid."},
 {q:"Prezice, apoi verifică: îngustezi fanta de la 100 µm la 40 µm. Maximul central…",o:["devine mai lat", "devine mai îngust", "nu se schimbă"],a:0,
  e:"sin θ₁ = λ/a: o fantă mai îngustă împrăștie mai mult lumina, cum sugerează și relația de nedeterminare Δx·Δp<sub>x</sub> ≈ h."},
 {q:"Prezice, apoi verifică: aceeași fantă și aceeași distanță, laserul verde în loc de cel roșu. Minimele se mută…",o:["mai aproape de centru", "mai departe de centru", "nu se mută"],a:0,
  e:"x<sub>k</sub> ≈ kλD/a scade cu λ."},
 {make(){const a=XK(632.8e-9,100e-6,1,1)*1000;return{q:`Măsoară în aplicație: laser He-Ne, fanta de 100 µm, D = 1,0 m. La ce distanță x₁ de centru este primul minim?`,a,u:"mm",tol:0.02,e:`sin θ₁ = λ/a = 0,006328, x₁ = D tg θ₁ ≈ ${qf(a,3)} mm (se acceptă 2%). Măsoară distanța dintre cele două prime minime și împarte-o la doi.`};}},
 {make(){const a=2*XK(532e-9,60e-6,2,1)*1000;return{q:`Măsoară în aplicație: laser verde, fanta de 60 µm, D = 2,0 m. Cât este lărgimea maximului central (distanța dintre cele două prime minime)?`,a,u:"mm",tol:0.02,e:`2x₁ ≈ 2λD/a ≈ ${qf(a,3)} mm (se acceptă 2%).`};}},
 {make(){const l=[532,632.8,650][qr(0,2)],D=qr(5,30)/10,k=qr(1,3),x=qr(30,400)/10,a=k*l*1e-9*D/(x/1000)*1e6;return{q:`Calculează: cu λ = ${qf(l)} nm, minimul de ordinul k = ${k} este la x = ${qf(x)} mm de centru, pe un ecran la D = ${qf(D)} m. Cât este lărgimea fantei?`,a,u:"µm",tol:0.01,e:`a ≈ kλD/x = ${qf(a,3)} µm.`};}},
 {make(){const l=[532,632.8,650][qr(0,2)],w=qr(4,15)*10,a=l*1e-9/(w*1e-6)*1000;return{q:`Calculează: cât este semilărgimea unghiulară a maximului central (unghiul primului minim) pentru o fantă de ${w} µm și λ = ${qf(l)} nm, în mrad?`,a,u:"mrad",tol:0.01,e:`θ₁ ≈ λ/a = ${qf(a,3)} mrad.`};}}
];
