// Întrebările quizului pentru laboratorul seria Balmer (română).
const QUIZ=[
 {q:"Liniile seriei Balmer sunt emise în tranziții ale atomului de hidrogen…",o:["de pe nivelurile n = 3, 4, 5… pe nivelul n = 2", "de pe nivelurile n = 2, 3, 4… pe nivelul n = 1", "doar între niveluri vecine"],a:0,
  e:"1/λ = R(1/2² − 1/n²); tranzițiile pe n = 1 formează seria Lyman, în ultraviolet."},
 {q:"În graficul lui 1/λ în funcție de 1/n², liniile Balmer se așază pe o dreaptă cu…",o:["panta −R și ordonata la origine R/4", "panta R și ordonata la origine zero", "panta −R/4 și ordonata la origine R"],a:0,
  e:"1/λ = R/4 − R·(1/n²): atât panta, cât și ordonata la origine dau constanta Rydberg."},
 {q:"Prezice, apoi verifică: spre lungimi de undă mai mici, liniile succesive ale hidrogenului sunt…",o:["din ce în ce mai apropiate, până la limita seriei", "din ce în ce mai depărtate, fără nicio limită", "echidistante, până la limita seriei"],a:0,
  e:"Când n crește, 1/n² tinde la zero, iar λ tinde la limita λ<sub>∞</sub> = 4/R ≈ 364,6 nm."},
 {q:"Prezice, apoi verifică: linia hidrogenului cu cea mai mare lungime de undă din vizibil este…",o:["Hα (n = 3), roșie", "Hβ (n = 4), albastru-verzuie", "Hε (n = 7), violetă"],a:0,
  e:"Cel mai mic salt de energie spre n = 2 este de pe n = 3: λ = 656,3 nm."},
 {q:`Măsoară în aplicație: din liniile hidrogenului măsurate pe placa etalonată, ce constantă Rydberg obții?`,a:1.097,u:"× 10⁷ m⁻¹",tol:0.01,e:`R ≈ 1,097 × 10⁷ m⁻¹ (se acceptă 1%).`},
 {q:`Măsoară în aplicație: ce limită a seriei λ<sub>∞</sub> rezultă din dreapta ta?`,a:364.6,u:"nm",tol:0.012,e:`λ<sub>∞</sub> = 4/R ≈ 364,6 nm (se acceptă 1,2%).`},
 {make(){const n1=qr(1,3),n2=n1+qr(1,4),a=1e9/(1.097e7*(1/(n1*n1)-1/(n2*n2)));return{q:`Calculează: cu R = 1,097 × 10⁷ m⁻¹, cât este lungimea de undă emisă de hidrogen în tranziția de pe n = ${n2} pe n = ${n1}?`,a,u:"nm",tol:0.01,e:`1/λ = R(1/${n1}² − 1/${n2}²), deci λ = ${qf(a,4)} nm.`};}},
 {make(){const n=qr(2,8),a=13.606/(n*n);return{q:`Calculează: energia de ionizare a hidrogenului din starea fundamentală este 13,606 eV. Cât este energia de legătură a electronului pe nivelul n = ${n}?`,a,u:"eV",tol:0.01,e:`E<sub>n</sub> = 13,606 eV/n² = ${qf(a,4)} eV.`};}}
];
