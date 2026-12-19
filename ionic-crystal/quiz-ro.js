// Întrebările quizului pentru aplicația despre energia cristalului ionic (română).
const KQ=1389.3546,MNa=1.747565,NAQ=6.02214076e23;
const QUIZ=[
 {q:"De ce depinde constanta Madelung a unei rețele ionice?",o:["numai de geometria rețelei","de sarcina ionilor","de distanța r<sub>0</sub> dintre vecini"],a:0,
  e:"M este definită după normarea sarcinilor la sarcina ionului de referință și a distanțelor la r<sub>0</sub>: rămân numai sarcini relative (±1) și distanțe relative, adică așezarea ionilor. Sarcina și r<sub>0</sub> apar separat, în factorul z²e²/(4πε<sub>0</sub>r<sub>0</sub>)."},
 {q:"Prezice, apoi verifică: pentru NaCl aduni contribuțiile ionilor pe sfere tot mai mari, centrate pe ionul de referință. Sumele parțiale…",o:["sar mereu cu valori mari și nu converg","converg repede la 1,7476","cresc fără limită"],a:0,
  e:"Fiecare strat sferic nou aduce o sarcină netă mare, de un semn sau de altul. Seria este doar condiționat convergentă, iar pentru NaCl s-a demonstrat că suma pe sfere nu converge."},
 {q:"De ce, în metoda Evjen, ionii de pe fețele cubului intră cu 1/2 din sarcină, cei de pe muchii cu 1/4 și cei din colțuri cu 1/8?",o:["ca fiecare regiune să fie neutră și fără dipol","ca să se țină cont de vibrațiile ionilor","pentru că ionii de la suprafață au sarcina mai mică"],a:0,
  e:"Fiecare ion de pe frontieră este împărțit între cuburile vecine. Regiunea neutră și simetrică nu mai are nici sarcină, nici dipol. Momentul de ordinul doi poate rămâne însă diferit de zero (CsCl, ZnS), și atunci este nevoie de o corecție."},
 {q:"Prezice, apoi verifică: pentru CsCl, sumele pe cuburi neutre (Evjen), fără corecție, converg…",o:["spre o valoare greșită, din cauza momentului de ordinul doi al celulei","exact spre 1,7627","nu converg deloc"],a:0,
  e:"Celula neutră a CsCl are Σqr² ≠ 0. O regiune mare formată din astfel de celule are la suprafață un strat dublu de sarcină, care adaugă un potențial constant în interior; sumele tind spre aproximativ 0,402. După scăderea acestui termen, ele se apropie de 1,7627, care este limita, nu valoarea fiecărui cub finit."},
 {q:"Care este ordinea corectă a constantelor Madelung?",o:["lanț 1D < rețea pătrată < NaCl < CsCl","CsCl < NaCl < rețea pătrată < lanț 1D","toate sunt egale cu 1,7476"],a:0,
  e:"1,386 < 1,616 < 1,748 < 1,763: în acest set, constanta crește cu numărul de vecini apropiați de semn opus (2, 4, 6, 8), dar mult mai încet decât acesta. Este o tendință, nu o regulă generală: ZnS, cu 4 vecini, are 1,638, mai mult decât rețeaua pătrată."},
 {q:"Calculează: constanta Madelung a lanțului infinit de ioni +e și −e alternanți, la distanțe egale.",a:2*Math.LN2,u:"",tol:0.005,
  e:"M = 2(1 − 1/2 + 1/3 − 1/4 + …) = 2 ln 2 = 1,386."},
 {make(){const r=qr(200,330)/100,U=-KQ*MNa/r;return{q:`Calculează: energia Madelung pe mol de unități de formulă AB (perechi de ioni) a unui cristal cu structura NaCl (M = 1,7476), cu ioni ±e și distanța dintre vecini r<sub>0</sub> = ${qf(r)} Å, în kJ/mol (cu semn: energia este negativă).`,a:U,u:"kJ/mol",tol:0.02,
  e:`U = −N<sub>A</sub>Me²/(4πε<sub>0</sub>r<sub>0</sub>) = −1389,4 kJ·Å/mol · 1,7476 / ${qf(r)} Å = ${qf(U)} kJ/mol.`};}},
 {make(){const r1=qr(270,290)/100,r2=qr(200,215)/100,k=4*r1/r2;return{q:`Calculează: de câte ori este mai mare, în modul, energia Madelung a unui cristal ipotetic cu ioni ±2e și r<sub>0</sub> = ${qf(r2)} Å decât a unuia cu ioni ±e și r<sub>0</sub> = ${qf(r1)} Å? Ambele au structura NaCl (valorile lui r<sub>0</sub> sunt apropiate de cele ale MgO și NaCl).`,a:k,u:"",tol:0.02,
  e:`Modulul energiei este proporțional cu z²/r<sub>0</sub>: raportul este 2² · ${qf(r1)}/${qf(r2)} = ${qf(k)}.`};}},
 {make(){const r=qr(200,330)/100,rho=qr(28,36)/100,U=-KQ*MNa/r*(1-rho/r);return{q:`Calculează: energia rețelei pe mol de perechi de ioni AB în modelul Born–Mayer, la minimul local r<sub>0</sub>, pentru un cristal cu structura NaCl, ioni ±e, r<sub>0</sub> = ${qf(r)} Å și ρ = ${qf(rho)} Å, în kJ/mol.`,a:U,u:"kJ/mol",tol:0.02,
  e:`U(r<sub>0</sub>) = −(1389,4 · 1,7476/${qf(r)}) · (1 − ${qf(rho)}/${qf(r)}) = ${qf(U)} kJ/mol. Formula este valabilă la minimul local (r<sub>0</sub> &gt; 2ρ); modelul nu descrie distanțele foarte mici.`};}},
 {q:"De ce un cristal ionic nu se prăbușește sub atracția electrostatică dintre ionii de semn opus?",o:["norii electronici suprapuși se resping puternic (un efect cuantic, legat de principiul lui Pauli)","atracțiile și respingerile electrostatice se anulează exact","gravitația ține ionii la distanță"],a:0,
  e:"Numai cu forțe electrostatice nu există echilibru stabil (teorema lui Earnshaw): energia Madelung scade nelimitat la apropierea ionilor. Respingerea de scurtă distanță creează un minim local la r<sub>0</sub>; la distanțe mult mai mici, modelul Born–Mayer nu mai este valabil."},
 {q:"Prezice, apoi verifică: un cub finit de NaCl, cu câteva mii de ioni. Energia lui pe ion, comparată cu a cristalului infinit, este…",o:["mai puțin negativă: ionii de la suprafață au mai puțini vecini","mai negativă: suprafața adaugă legături","exact aceeași"],a:0,
  e:"Ionii de la suprafață sunt legați mai slab; fracțiunea lor scade ca 1/L, așa că energia pe ion se apropie de −M/2 aproximativ liniar în 1/L."},
 {make(){const a=qr(400,650)/100,mu=qr(25,150),d=4*mu/(NAQ*Math.pow(a*1e-8,3));return{q:`Calculează: densitatea unui cristal ipotetic cu structura NaCl (4 perechi de ioni în celula cubică), cu constanta rețelei a = ${qf(a)} Å și masa molară ${mu} g/mol, în g/cm³.`,a:d,u:"g/cm³",tol:0.02,
  e:`ρ = 4μ/(N<sub>A</sub>a³) = 4 · ${mu} / (6,022·10²³ · (${qf(a)}·10⁻⁸ cm)³) = ${qf(d)} g/cm³.`};}}
];
