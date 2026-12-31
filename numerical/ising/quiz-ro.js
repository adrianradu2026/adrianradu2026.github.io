// Întrebările quizului pentru aplicația despre algoritmul Metropolis și modelul Ising (română).
const QUIZ=[
 {make(){const s=qr(0,4)*2-4,h=qr(-5,5)/10,mn=x=>String(x).replace('-','−');const v=2*(s+h);return{q:`Un spin sᵢ = +1 are suma vecinilor Σsⱼ = ${mn(s)} și câmpul h = ${mn(qf(h))}. Calculează ΔE = 2sᵢ(J·Σsⱼ + h) pentru întoarcerea lui, cu J = 1.`,a:Math.round((v)*1e9)/1e9,u:"",abs:0.002,e:`ΔE = 2·(${mn(s)} + ${mn(qf(h))}) = ${mn(qf(v))}.`};}},
 {make(){const d=[4,8][qr(0,1)],t=qr(15,40)/10;const v=Math.exp(-d/t);return{q:`Calculează probabilitatea de acceptare Metropolis e^(−ΔE/T) pentru ΔE = ${d} și T = ${qf(t)}.`,a:v,u:"",tol:0.002,e:`e^(−${d}/${qf(t)}) = ${qf(v)}.`};}},
 {q:"Calculează temperatura critică Tc = 2/ln(1 + √2) a modelului Ising pe rețeaua pătrată (J = k_B = 1).",a:2.2692,u:"",tol:0.001,e:"Tc ≈ 2,269."},
 {make(){const t=qr(10,22)/10;const v=Math.pow(1-Math.pow(Math.sinh(2/t),-4),1/8);return{q:`Calculează magnetizarea spontană exactă m = [1 − sinh⁻⁴(2/T)]^(1/8) pentru T = ${qf(t)}.`,a:v,u:"",tol:0.002,e:`m = ${qf(v)}.`};}},
 {make(){const t=qr(15,40)/10;const v=1-Math.exp(-2/t);return{q:`Calculează probabilitatea de a adăuga un vecin paralel la cluster în algoritmul Wolff, p = 1 − e^(−2J/T), pentru T = ${qf(t)}.`,a:v,u:"",tol:0.002,e:`p = 1 − e^(−2/${qf(t)}) = ${qf(v)}.`};}},
 {q:"Când se acceptă întoarcerea unui spin în algoritmul Metropolis?",o:["întotdeauna dacă ΔE ≤ 0, altfel cu probabilitatea e^(−ΔE/T)","doar dacă ΔE < 0","cu probabilitatea 1/2"],a:0,e:"Regula asigură echilibrul detaliat cu ponderea Boltzmann."},
 {q:"Ce este încetinirea critică?",o:["lângă Tc, configurațiile se schimbă foarte încet prin întoarceri individuale","sistemul se oprește la Tc","calculatorul lucrează mai încet la Tc"],a:0,e:"Domeniile sunt foarte mari și se schimbă greu; algoritmii de clustere o reduc."},
 {q:"De ce rămâne rețeaua magnetizată în sus după ce câmpul devine slab negativ, la temperatură joasă?",o:["starea este metastabilă: trebuie să apară întâi un nucleu destul de mare","pentru că algoritmul este greșit","pentru că energia nu depinde de câmp"],a:0,e:"Așa apare histerezisul."},
];
