// Întrebările quizului pentru aplicația despre derivata numerică (română).
const QUIZ=[
 {make(){const x=qr(1,9)/10,h=qr(1,5)/100;const d=(Math.exp(x+h)-Math.exp(x))/h;return{q:`Calculează diferența înainte (f(x+h) − f(x))/h pentru f = eˣ, x = ${qf(x)}, h = ${qf(h)}.`,a:d,u:"",tol:0.005,e:`(e^${qf(x+h)} − e^${qf(x)})/${qf(h)} ≈ ${qf(d)}; valoarea exactă este e^${qf(x)} ≈ ${qf(Math.exp(x))}.`};}},
 {make(){const x=qr(1,9)/10,h=qr(1,5)/100;const d=(Math.sin(x+h)-Math.sin(x-h))/(2*h);return{q:`Calculează diferența centrală (f(x+h) − f(x−h))/(2h) pentru f = sin x, x = ${qf(x)} rad, h = ${qf(h)}.`,a:d,u:"",tol:0.001,e:`(sin ${qf(x+h)} − sin ${qf(x-h)})/${qf(2*h)} ≈ ${qf(d)}; cos ${qf(x)} ≈ ${qf(Math.cos(x))}.`};}},
 {make(){const k=qr(2,10);return{q:`Calculează: eroarea diferenței centrale este proporțională cu h². De câte ori scade ea când pasul scade de ${k} ori (cât timp rotunjirea nu contează)?`,a:k*k,u:"",tol:0.001,e:`(${k})² = ${k*k}.`};}},
 {make(){const p=qr(1,2)===1?16:7;const e=p===16?1.1e-16:6e-8;const h=2*Math.sqrt(e);return{q:`Calculează pasul optim aproximativ h ≈ 2√ε pentru diferența înainte, cu ε = ${p===16?'1,1·10⁻¹⁶':'6·10⁻⁸'} (și |f/f″| ≈ 1).`,a:h,u:"",tol:0.03,e:`2√ε ≈ ${qf(h)}.`};}},
 {q:"De ce crește eroarea derivatei numerice la pași foarte mici?",o:["din cauza rotunjirii: f(x+h) și f(x) sunt aproape egale și cifrele lor comune se anulează la scădere","pentru că eroarea de trunchiere crește când h scade","pentru că funcția nu mai este derivabilă"],a:0,e:"Eroarea de rotunjire a diferenței, de ordinul ε|f|, este împărțită la h."},
 {q:"Care schemă are pasul optim cel mai mare, în dublă precizie?",o:["formula cu 5 puncte","diferența înainte","toate au același pas optim"],a:0,e:"O schemă mai precisă atinge mai repede nivelul rotunjirii, deci minimul ei apare la un pas mai mare."},
 {q:"Cum crește eroarea de rotunjire a derivatei a doua cu pasul h?",o:["ca 1/h²","ca 1/h","ca h²"],a:0,e:"Diferența f(x+h) − 2f(x) + f(x−h) are eroarea de ordinul ε|f| și este împărțită la h²."},
 {q:"Câte cifre zecimale corecte are, aproximativ, un număr în simplă precizie (32 de biți)?",o:["circa 7","circa 16","circa 3"],a:0,e:"Mantisa are 24 de biți: 2⁻²⁴ ≈ 6·10⁻⁸."},
 {q:"Ce ordin are eroarea de trunchiere a diferenței centrale?",o:["h²","h","h⁴"],a:0,e:"În dezvoltarea Taylor, termenii pari se anulează; primul termen rămas este h²/6·f‴(x)."},
];
