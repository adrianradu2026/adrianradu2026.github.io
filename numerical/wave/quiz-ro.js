// Întrebările quizului pentru aplicația despre ecuația undelor și condiția CFL (română).
const QUIZ=[
 {make(){const c=qr(1,9)*100,n=qr(2,10)*10;const v=1/(n*c)*1e6;return{q:`O undă cu viteza c = ${c} m/s se simulează pe o grilă cu Δx = 1/${n} m. Calculează pasul de timp maxim permis de condiția CFL, în microsecunde.`,a:v,u:"μs",tol:0.002,e:`Δt ≤ Δx/c = 1/(${n}·${c}) s = ${qf(v)} μs.`};}},
 {make(){const dt=qr(1,9)/1000,n=qr(20,200);const v=dt*n;return{q:`Calculează numărul Courant C = cΔt/Δx pentru c = 1, Δt = ${qf(dt)} și Δx = 1/${n}.`,a:v,u:"",tol:0.001,e:`C = ${qf(dt)}·${n} = ${qf(v)}${v>1?' > 1: schema explicită este instabilă.':'.'}`};}},
 {make(){const p=qr(4,20);const th=2*Math.PI/p,C=1;return{q:`Câte noduri ale grilei cuprinde o lungime de undă pentru care kΔx = 2π/${p}?`,a:p,u:"",tol:0.001,e:`λ/Δx = 2π/(kΔx) = ${p}.`};}},
 {make(){const C=qr(2,9)/10,p=qr(4,12),th=2*Math.PI/p;const v=2*Math.asin(C*Math.sin(th/2))/(C*th);return{q:`Calculează viteza de fază numerică v/c a schemei leapfrog pentru C = ${qf(C)} și ${p} puncte pe lungimea de undă: v/c = 2·arcsin(C·sin(kΔx/2))/(C·kΔx).`,a:v,u:"",tol:0.001,e:`kΔx = 2π/${p}; v/c = ${qf(v)} < 1: unda rămâne în urmă.`};}},
 {make(){const k=qr(2,4);return{q:`Cu C fix, de câte ori crește numărul de pași în timp dacă Δx se micșorează de ${k} ori?`,a:k,u:"",tol:0.001,e:`Δt = CΔx/c scade de ${k} ori, deci pașii cresc de ${k} ori (nu de ${k*k}, ca la ecuația căldurii).`};}},
 {q:"Ce spune condiția Courant–Friedrichs–Lewy?",o:["conul de dependență al grilei trebuie să conțină conul fizic","pasul de timp trebuie să fie egal cu pasul în spațiu","schema trebuie să fie implicită"],a:0,e:"Pentru ecuația undelor, C = cΔt/Δx ≤ 1."},
 {q:"De ce rămâne în urmă un pachet de unde scurte pe grilă?",o:["viteza de fază și cea de grup numerice sunt mai mici decât c pentru kΔx mare","pentru că schema pierde energie","pentru că C > 1"],a:0,e:"Este dispersia numerică."},
 {q:"Ce se întâmplă pentru C = 1 cu schema leapfrog în 1D?",o:["devine exactă: valorile se mută cu un nod pe pas","devine instabilă","devine implicită"],a:0,e:"Conul grilei coincide cu conul fizic."},
];
