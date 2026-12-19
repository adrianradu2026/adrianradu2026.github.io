// Întrebările quizului pentru efectul Pockels (română).
const QUIZ=[
 {q:"Cum depinde defazajul electrooptic de tensiune în efectul Pockels?",o:["liniar","pătratic","nu depinde"],a:0,e:"Efectul Pockels este efectul electrooptic liniar; cel pătratic este efectul Kerr."},
 {q:"De ce se pune polarizorul la 45° față de axa optică?",o:["ca unda ordinară și cea extraordinară să aibă amplitudini egale","ca lumina să nu fie absorbită","ca fasciculul să nu fie deviat"],a:0,e:"Numai cu amplitudini egale interferența după analizor dă contrast maxim."},
 {q:"Prezice, apoi verifică: trecând de la analizor încrucișat la analizor paralel, la aceeași tensiune, un minim devine…",o:["maxim","tot minim","jumătate din maxim"],a:0,e:"sin²(Γ/2) și cos²(Γ/2) sunt complementare."},
 {q:"Prezice, apoi verifică: cu tensiunea continuă într-un minim al curbei și o modulație mică, semnalul luminos are…",o:["frecvența dublă","aceeași frecvență și amplitudine maximă","amplitudine zero și nicio variație"],a:0,e:"Într-un extrem, curba este simetrică: ambele alternanțe cresc intensitatea."},
 {make(){const L=qr(20,40),d=qr(1,3),rc=qr(200,240),u=632.8e-9*d*1e-3/(L*1e-3*rc*1e-12);return{q:`Calculează: tensiunea de semiundă la 632,8 nm pentru L = ${L} mm, d = ${d} mm și r<sub>c</sub> = ${rc} pm/V (în V).`,a:u,u:"V",tol:0.02,e:`U<sub>π</sub> = λ·d/(L·r<sub>c</sub>) = ${qf(u,3)} V.`};}},
 {make(){const up=qr(200,400),u=qr(20,180),I=100*Math.sin(Math.PI*u/up/2)**2;return{q:`Calculează: transmisia între polarizori încrucișați pentru U = ${u} V, dacă U<sub>π</sub> = ${up} V și Γ₀ = 0 (în %).`,a:I,u:"%",tol:0.03,e:`I = sin²(π·U/(2·U<sub>π</sub>)) = ${qf(I,3)} %.`};}},
 {q:"Măsoară în aplicație: tensiunea de semiundă pentru laserul He–Ne este între…",o:["170 și 310 V","20 și 60 V","800 și 1000 V"],a:0,e:"U<sub>π</sub> = λ·d/(L·r<sub>c</sub>), cu L între 20 și 30 mm."},
 {q:"Măsoară în aplicație: în minimele curbei, fotodetectorul arată…",o:["1–4 %","exact 0 %","peste 20 %"],a:0,e:"Extincția polarizorilor nu este perfectă."}
];
