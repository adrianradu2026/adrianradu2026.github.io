// Întrebările quizului pentru laboratorul distribuția după viteze a electronilor (română).
const QKQ=1.319e5;   // m·α²/(2k_B), K/A²
const QUIZ=[
 {q:"Fără tensiune anodică, prin anod trece totuși un curent mic deoarece…",o:["electronii părăsesc catodul fierbinte cu viteze termice proprii", "anodul îi atrage chiar și atunci când nu i se aplică tensiune", "câmpul magnetic al bobinei îi împinge spre anod"],a:0,
  e:"Electronii emiși formează un gaz cu distribuție Maxwell la temperatura catodului."},
 {q:"Câmpul magnetic al bobinei lasă să ajungă la anod doar electronii…",o:["cu viteza transversală peste pragul v₀ proporțională cu curentul prin bobină", "mai lenți decât o viteză de prag v₀ proporțională cu curentul prin bobină", "emiși exact de-a lungul axei, oricare ar fi viteza lor"],a:0,
  e:"Electronii mai lenți se mișcă pe cercuri prea mici ca să ajungă la anod; v₀ = α·I<sub>B</sub>."},
 {q:"Prezice, apoi verifică: graficul lui ln I<sub>A</sub> în funcție de I<sub>B</sub>² este…",o:["o dreaptă cu pantă negativă", "o dreaptă cu pantă pozitivă", "o parabolă"],a:0,
  e:"I<sub>A</sub> = I₀·e<sup>−mv₀²/(2kT)</sup>, cu v₀ ∝ I<sub>B</sub>: panta este −mα²/(2kT)."},
 {q:"Prezice, apoi verifică: mărești tensiunea de filament de la 5 V la 7 V. Dreapta ln I<sub>A</sub>(I<sub>B</sub>²)…",o:["pornește de mai sus și coboară mai lent", "pornește de mai sus și coboară mai abrupt", "pornește de mai jos și coboară mai lent"],a:0,
  e:"Un catod mai fierbinte emite mai mulți electroni, iar o fracțiune mai mare dintre ei sunt rapizi."},
 {q:`Măsoară în aplicație: tensiunea de filament 6 V. Ce temperatură a gazului de electroni obții din pantă?`,a:1300,u:"K",tol:0.07,e:`T = −(mα²/2k)/pantă, cu mα²/(2k) = 1,319 × 10⁵ K/A²: circa 1300 K (se acceptă 7%).`},
 {make(){const a=Math.exp(-QKQ*0.01/1300);return{q:`Măsoară în aplicație: tensiunea de filament 6 V. Cât este raportul I<sub>A</sub>(I<sub>B</sub> = 100 mA)/I<sub>A</sub>(0)?`,a,u:"",tol:0.08,e:`e<sup>−1,319 × 10⁵ × 0,01/1300</sup> ≈ ${qf(a,3)} (se acceptă 8%).`};}},
 {make(){const T=qr(100,180)*10,a=Math.sqrt(2*1.380649e-23*T/9.1093837e-31)/1e5;return{q:`Calculează: cât este viteza cea mai probabilă v<sub>p</sub> = √(2kT/m) a electronilor la T = ${T} K?`,a,u:"× 10⁵ m/s",tol:0.01,e:`v<sub>p</sub> = ${qf(a,4)} × 10⁵ m/s.`};}},
 {make(){const s=-qr(80,130),a=QKQ/(-s);return{q:`Calculează: dreapta ln I<sub>A</sub> în funcție de I<sub>B</sub>² are panta ${s} A⁻². Cât este temperatura? (mα²/(2k) = 1,319 × 10⁵ K/A²)`,a,u:"K",tol:0.01,e:`T = 1,319 × 10⁵/|pantă| = ${qf(a,4)} K.`};}}
];
