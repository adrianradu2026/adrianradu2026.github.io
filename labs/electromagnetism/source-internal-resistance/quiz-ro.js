// Întrebările quizului pentru sursa reală de tensiune (română).
const QUIZ=[
 {q:"Ce reprezintă panta dreptei U(I) a unei surse reale?",o:["rezistența internă, cu semn schimbat","tensiunea electromotoare","rezistența sarcinii"],a:0,e:"U = E − rI."},
 {q:"Pentru ce rezistență de sarcină dă sursa puterea maximă?",o:["R = r","R = 0","R foarte mare"],a:0,e:"P_max = E²/(4r) la R = r."},
 {q:"Anticipează, apoi verifică: pentru acumulatorul cu plumb, montajul cu voltmetrul după ampermetru dă o rezistență internă…",o:["mult mai mare decât cea reală","egală cu cea reală","negativă"],a:0,e:"Se măsoară r + R_A, iar R_A este mai mare decât r."},
 {q:"Anticipează, apoi verifică: o pilă descărcată, cu K deschis, arată o tensiune…",o:["aproape normală","aproape zero","de două ori mai mare"],a:0,e:"E scade puțin; crește mult r."},
 {q:"Măsoară în aplicație: cât este, aproximativ, randamentul sursei atunci când puterea pe reostat este maximă?",a:50,u:"%",abs:5,e:"La R = r, η = R/(R + r) = 50 %."},
 {q:"Măsoară în aplicație: de câte ori este mai mare rezistența internă a pilei alcaline descărcate decât a celei noi? (aproximativ)",a:7,u:"",abs:2.5,e:"Circa 1,1 Ω față de 0,16 Ω."},
 {make(){const E=qr(140,160)/100,r=qr(5,40)/100,R=qr(2,10),I=E/(R+r),U=I*R;return{q:`Calculează: o sursă cu E = ${qf(E,3)} V și r = ${qf(r,2)} Ω alimentează un rezistor de ${R} Ω. Cât este tensiunea la borne?`,a:U,u:"V",tol:0.01,e:`U = E·R/(R + r) = ${qf(U,4)} V.`};}},
 {make(){const E=qr(15,60)/10,r=qr(1,8),P=E*E/(4*r);return{q:`Calculează: puterea maximă pe care o poate da unei sarcini o sursă cu E = ${qf(E,2)} V și r = ${r} Ω.`,a:P,u:"W",tol:0.02,e:`P_max = E²/(4r) = ${qf(P,3)} W.`};}}
];
