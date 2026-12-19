// Întrebările quizului pentru formarea imaginii după Abbe (română).
const QUIZ=[
 {q:"Ce se vede în planul focal al lentilei când obiectul este o rețea?",o:["maximele de difracție ale rețelei","imaginea micșorată a rețelei","o pată uniformă"],a:0,e:"Planul focal conține transformata Fourier a obiectului."},
 {"q": "Ce pereche de ordine reproduce în imagine perioada fundamentală a rețelei A?", "o": ["0 și +1", "−1 și +1", "0 și +2"], "a": 0, "e": "Perioada franjelor este perioada rețelei mărite împărțită la diferența în modul dintre ordine."},
 {q:"Prezice, apoi verifică: cu sita B și o fantă orizontală îngustă (trece doar rândul central de puncte), pe ecran se văd…",o:["numai linii verticale","numai linii orizontale","aceeași sită"],a:0,e:"Rândul orizontal de puncte conține doar periodicitatea pe direcția x, adică linii verticale."},
 {q:"Prezice, apoi verifică: cu rețeaua A și inelul reglat astfel încât să treacă numai ordinele ±1, perioada imaginii…",o:["se înjumătățește","se dublează","nu se schimbă"],a:0,e:"Ordinele +1 și −1 diferă prin două unități, deci interferența lor are perioada p/2."},
 {make(){const p=qr(30,90),d=632.8e-6*100/(p*1e-3);return{q:`Calculează: distanța dintre maximele vecine în planul focal (f = 100 mm, λ = 632,8 nm) pentru o rețea cu p = ${p} µm (în mm).`,a:d,u:"mm",tol:0.02,e:`Δ = λ·f/p = ${qf(d,3)} mm.`};}},
 {make(){const d=qr(80,200)/100,p=632.8e-6*100/d*1000;return{q:`Calculează: perioada unei rețele pentru care maximele vecine sunt la ${qf(d,3)} mm (f = 100 mm, λ = 632,8 nm), în µm.`,a:p,u:"µm",tol:0.02,e:`p = λ·f/Δ = ${qf(p,3)} µm.`};}},
 {q:"Măsoară în aplicație: pentru sita B, maximele sunt mai apropiate pe direcția…",o:["y (verticală)","x (orizontală)","la fel pe ambele"],a:0,e:"Perioada pe verticală este mai mare, deci pasul λ·f/p este mai mic."},
 {q:"Măsoară în aplicație: cu rețeaua A și diafragma circulară, liniile dispar din imagine când raza scade sub…",o:["distanța Δ dintre maxime vecine","jumătate din Δ","dublul lui Δ"],a:0,e:"Atunci diafragma taie ordinele ±1 și rămâne doar ordinul zero."}
];
