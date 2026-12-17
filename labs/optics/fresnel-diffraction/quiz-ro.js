// Întrebările quizului pentru laboratorul difracția Fresnel (română).
const BZ=(n,lam,r,a)=>1/(n*lam/(r*r)-1/a)*100;   // cm
const QUIZ=[
 {q:"Văzută dintr-un punct P de pe axă, deschiderea conține un număr impar de zone Fresnel. Centrul figurii este…",o:["luminos", "întunecat", "exact la fel de luminos ca fără ecran"],a:0,
  e:"Zonele vecine trimit unde în antifază, care se anulează aproape două câte două; la un număr impar rămâne o zonă necompensată, iar centrul este luminos. La un număr par este întunecat."},
 {q:"Raza zonei Fresnel k crește ca…",o:["√k", "k", "k²"],a:0,
  e:"r<sub>k</sub> = √(kλab/(a + b)): zonele devin tot mai înguste spre exterior, dar ariile lor sunt practic egale."},
 {q:"Prezice, apoi verifică: apropii microscopul de deschidere (b scade). Numărul de zone…",o:["crește, iar centrul alternează între luminos și întunecat", "scade, iar centrul alternează între luminos și întunecat", "rămâne același, iar centrul rămâne luminos"],a:0,
  e:"n = (ρ²/λ)(1/a + 1/b) crește când b scade; de fiecare dată când n trece de un număr întreg, centrul trece între un maxim (impar) și un minim (par)."},
 {q:"Prezice, apoi verifică: același laser și aceleași poziții, dar o deschidere mai mare (ρ de la 0,3 la 0,75 mm). Numărul de zone…",o:["crește de circa 6 ori", "crește de circa 2,5 ori", "nu se schimbă deloc"],a:0,
  e:"n ∝ ρ²: (0,75/0,3)² = 6,25."},
 {make(){const a=BZ(2,632.8e-9,0.5e-3,0.5);return{q:`Măsoară în aplicație: laser He-Ne, ρ = 0,50 mm, a = 0,5 m. La ce distanță b de deschidere centrul este cel mai întunecat pentru n = 2 (venind de departe)?`,a,u:"cm",tol:0.02,e:`1/b = nλ/ρ² − 1/a, deci b ≈ ${qf(a,4)} cm (se acceptă 2%).`};}},
 {make(){const a=BZ(3,632.8e-9,0.5e-3,0.5);return{q:`Măsoară în aplicație: același montaj (He-Ne, ρ = 0,50 mm, a = 0,5 m). La ce distanță b centrul este cel mai luminos pentru n = 3?`,a,u:"cm",tol:0.02,e:`b = 1/(3λ/ρ² − 1/a) ≈ ${qf(a,4)} cm (se acceptă 2%).`};}},
 {make(){const r=[0.3,0.5,0.75][qr(0,2)],a0=[0.3,0.5,1][qr(0,2)],b=qr(5,60)/100,a=(r*1e-3)**2/632.8e-9*(1/a0+1/b);return{q:`Calculează: laser He-Ne (632,8 nm), raza deschiderii ρ = ${qf(r)} mm, a = ${qf(a0)} m, b = ${qf(b*100)} cm. Câte zone Fresnel conține deschiderea?`,a,u:"",tol:0.01,e:`n = (ρ²/λ)(1/a + 1/b) = ${qf(a,3)}.`};}},
 {make(){const r=[0.3,0.5,0.75][qr(0,2)],s=qr(50,400)/1000,a=(r*1e-3)**2/s*1e9;return{q:`Calculează: pentru o deschidere de rază ρ = ${qf(r)} mm, dreapta n în funcție de 1/b are panta ${qf(s,3)} m. Cât este lungimea de undă?`,a,u:"nm",tol:0.01,e:`λ = ρ²/pantă = ${qf(a,4)} nm.`};}}
];
