// Întrebările quizului pentru laboratorul corzii vibrante (română).
const QUIZ=[
 {q:"De ce depinde viteza undelor transversale pe o coardă întinsă?",o:["de tensiune și de masa pe unitatea de lungime: v = √(T/μ)","doar de lungimea coardei","de frecvența generatorului"],a:0,
  e:"Viteza este o proprietate a coardei întinse; lungimea și frecvența aleg doar care unde staționare se formează."},
 {q:"De ce rezonează coarda doar la anumite frecvențe?",o:["capetele fixe sunt noduri, deci pe lungime trebuie să încapă un număr întreg de semilungimi de undă","generatorul nu poate produce alte frecvențe","amortizarea oprește celelalte frecvențe în călușuri"],a:0,
  e:"Din L = nλ/2 și λ = v/f rezultă fₙ = nv/(2L)."},
 {q:"Prezice, apoi verifică: muți excitatorul la mijlocul coardei. Ce rezonanțe vezi?",o:["doar cele cu număr impar de ventre","doar cele cu număr par de ventre","toate, ca înainte"],a:0,
  e:"Mijlocul este nod pentru toate modurile pare, iar sin(nπ/2) = 0 pentru n par."},
 {q:"Prezice, apoi verifică: înlocuiești masa de 1 kg cu una de 4 kg. Frecvența fundamentală…",o:["se dublează","crește de 4 ori","rămâne aceeași"],a:0,
  e:"f₁ = (1/2L)√(T/μ), iar tensiunea crește de 4 ori."},
 {q:`Măsoară în aplicație: cu excitatorul la mijloc, la ce multiplu al fundamentalei apare prima rezonanță de deasupra ei (coardă subțire)?`,a:3,u:"",abs:0.05,e:`Modul 2 lipsește, deci următoarea rezonanță este a treia armonică, la 3f₁.`},
 {q:`Măsoară în aplicație: coarda de oțel de 0,80 mm, L = 80 cm, masa 0,5 kg, excitatorul lângă căluș. Cât este raportul f₆/f₁?`,a:7.22,u:"",tol:0.03,e:`Pentru o coardă flexibilă ar fi 6; rigiditatea firului gros îl ridică la aproximativ 7,2.`},
 {make(){const L=qr(40,90,5)/100,m=qr(1,8)/2,mu=qr(3,20)/10,n=qr(1,5),f=n/(2*L)*Math.sqrt(m*9.81/(mu/1000));return{q:`Calculează: o coardă cu μ = ${qf(mu)} g/m și lungimea vibrantă ${qf(L*100)} cm este întinsă de o masă de ${qf(m)} kg. Cât este frecvența modului cu ${n} ventre?`,a:f,u:"Hz",tol:0.01,e:`fₙ = (n/2L)·√(mg/μ) = ${qf(f)} Hz.`};}},
 {make(){const L=qr(40,90,5)/100,m=qr(1,8)/2,f=qr(80,300),mu=m*9.81/(2*L*f)**2*1000;return{q:`Calculează: o coardă lungă de ${qf(L*100)} cm, întinsă de o masă de ${qf(m)} kg, are frecvența fundamentală ${f} Hz. Cât este masa ei pe unitatea de lungime?`,a:mu,u:"g/m",tol:0.01,e:`μ = mg/(2Lf)² = ${qf(mu)} g/m.`};}}
];
