// Întrebările quizului pentru aplicația despre metoda puterii (română).
const qsup=n=>String(n).replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);   // digits as superscripts
const QUIZ=[
 {make(){const a=qr(1,5),b=qr(1,3),d=qr(1,5);const tr=a+d,dt=a*d-b*b,l=tr/2+Math.sqrt(tr*tr/4-dt);return{q:`Calculează cea mai mare valoare proprie a matricei simetrice [[${a}, ${b}], [${b}, ${d}]].`,a:l,u:"",tol:0.002,e:`λ = (a + d)/2 + √(((a − d)/2)² + b²) ≈ ${qf(l)}.`};}},
 {make(){const r=qr(2,9)/10,t=qr(6,12);const k=Math.ceil(t/-Math.log10(r));return{q:`Calculează: raportul |λ₂/λ₁| este ${qf(r)}. Aproximativ câți pași ai metodei puterii reduc eroarea vectorului de 10^${t} ori?`,a:k,u:"",tol:0.06,e:`r^k = 10⁻${qsup(t)} ⇒ k = ${t}/(−log₁₀ ${qf(r)}) ≈ ${k}.`};}},
 {make(){const l1=qr(2,9),l2=qr(10,20),s=qr(1,9)+.5;const a=Math.abs(l1-s),b=Math.abs(l2-s);const tgt=a<b?l1:l2;return{q:`Calculează: o matrice are valorile proprii ${l1} și ${l2}. Spre ce valoare proprie converge puterea inversă cu deplasarea σ = ${qf(s)}?`,a:tgt,u:"",tol:0.001,e:`Converge spre valoarea proprie cea mai apropiată de σ: |${l1} − ${qf(s)}| = ${qf(a)}, |${l2} − ${qf(s)}| = ${qf(b)}.`};}},
 {q:"Calculează pătratul pulsației fundamentale pentru 6 mase egale legate între pereți: ω² = 2 − 2cos(π/7).",a:2-2*Math.cos(Math.PI/7),u:"",tol:0.002,e:"cos(π/7) ≈ 0,90097, deci ω² ≈ 0,19806 (în unități k/m)."},
 {q:"Ce valoare proprie găsește metoda puterii?",o:["pe cea cu modulul cel mai mare","pe cea cu modulul cel mai mic","pe cea mai apropiată de zero"],a:0,e:"Componenta pe direcția lui λ₁ crește cel mai repede la înmulțirea repetată cu A."},
 {q:"Ce valoare proprie găsește puterea inversă (fără deplasare)?",o:["pe cea cu modulul cel mai mic","pe cea cu modulul cel mai mare","media lor"],a:0,e:"A⁻¹ are valorile proprii 1/λᵢ; cea mai mare dintre ele vine din cel mai mic |λᵢ|."},
 {q:"Ce ordin de convergență are iterația câtului Rayleigh pentru matrice simetrice?",o:["cubic","liniar","pătratic"],a:0,e:"Numărul de cifre corecte se triplează la fiecare pas."},
 {q:"De ce nu converge metoda puterii pentru matricea de rotație cu 90°?",o:["valorile proprii sunt complexe, ±i, și nu există o direcție reală care să rămână fixă","matricea nu este inversabilă","vectorul de start este zero"],a:0,e:"Cele două valori proprii au același modul, iar vectorul se rotește la nesfârșit."},
];
