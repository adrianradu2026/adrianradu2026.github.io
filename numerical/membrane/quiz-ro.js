// Întrebările quizului pentru aplicația despre modurile membranelor (română).
const QUIZ=[
 {make(){const a=qr(20,60)/100,m=qr(1,3),n=qr(1,3);const l=(m*m+n*n)*Math.PI**2/(a*a);return{q:`Calculează valoarea proprie λ a modului (${m}, ${n}) pentru o membrană pătrată de latură ${qf(a)} m, fixată pe margine.`,a:l,u:"m⁻²",tol:0.01,
  e:`λ = (m² + n²)π²/a² = ${m*m+n*n}·π²/${qf(a)}² ≈ ${qf(l)} m⁻².`};}},
 {make(){const R=qr(10,40)/100,c=qr(50,150);const f=c*2.404826/(2*Math.PI*R);return{q:`Calculează frecvența fundamentală a unei tobe circulare cu raza ${qf(R)} m, în care undele transversale se propagă cu viteza ${c} m/s (j₀₁ = 2,405).`,a:f,u:"Hz",tol:0.01,
  e:`ω = c·j₀₁/R, deci f = c·j₀₁/(2πR) = ${c}·2,405/(2π·${qf(R)}) ≈ ${qf(f)} Hz.`};}},
 {make(){const A=qr(20,90)/100,L=qr(25,40)/10,l=qr(100,600);const N=A*l/(4*Math.PI)-L*Math.sqrt(l)/(4*Math.PI);return{q:`Calculează după legea lui Weyl numărul aproximativ de moduri cu λ < ${l} pentru o membrană cu aria ${qf(A)} și perimetrul ${qf(L)} (în aceleași unități).`,a:N,u:"",tol:0.02,
  e:`N ≈ Aλ/4π − L√λ/4π = ${qf(A*l/(4*Math.PI))} − ${qf(L*Math.sqrt(l)/(4*Math.PI))} ≈ ${qf(N)}.`};}},
 {q:"Calculează raportul f₂/f₁ pentru o membrană pătrată (modurile (1, 2) și (1, 1)).",a:Math.sqrt(2.5),u:"",tol:0.01,e:"λ₂/λ₁ = 5/2, deci f₂/f₁ = √2,5 ≈ 1,581."},
 {q:"De ce sunetul unei tobe nu are o înălțime muzicală la fel de clară ca al unei corzi?",o:["frecvențele proprii nu sunt multipli întregi ai fundamentalei","toba nu are moduri proprii","toba vibrează doar într-un singur mod"],a:0,e:"La cerc, rapoartele sunt 1,593; 2,136; 2,295 și așa mai departe, date de zerourile funcțiilor Bessel."},
 {q:"Ce sunt liniile nodale?",o:["liniile pe care membrana stă pe loc într-un mod propriu","marginile triunghiurilor rețelei","liniile de câmp"],a:0,e:"Pe ele, deplasarea este zero tot timpul; nisipul presărat se adună acolo."},
 {q:"Cum se compară valorile proprii calculate cu element finit (masă consistentă) cu cele exacte?",o:["sunt mai mari sau egale","sunt mai mici","pot fi oricum"],a:0,e:"Metoda este de tip Rayleigh–Ritz, deci dă margini superioare."},
 {q:"De ce converge mai încet λ₁ pentru forma de L decât pentru cerc?",o:["din cauza colțului intrând, unde modul are o singularitate","pentru că forma de L are arie mai mică","pentru că forma de L nu are moduri degenerate"],a:0,e:"Lângă colțul de 270°, gradientul modului devine infinit, iar elementele liniare îl aproximează mai prost."},
 {q:"Ce mărime fizică devine λ în interpretarea de punct cuantic?",o:["energia, în unități în care ħ²/2m = 1","frecvența unghiulară","sarcina electronului"],a:0,e:"Ecuația −Δψ = (2mE/ħ²)ψ are aceeași formă ca ecuația membranei."},
];
