// Întrebările quizului pentru laboratorul motorul Stirling (română).
const QUIZ=[
 {q:"Ce reprezintă aria buclei din diagrama p–V a motorului?",o:["lucrul mecanic efectuat de gaz într-un ciclu","căldura primită de gaz într-un ciclu","energia internă a gazului"],a:0,
  e:"W = ∮p dV. Energia internă revine la aceeași valoare după un ciclu, deci lucrul net este diferența căldurilor schimbate."},
 {q:"De ce randamentul motorului demonstrativ este mult sub limita Carnot?",o:["pierderi de căldură spre aer, conducție, regenerare și schimb de căldură imperfecte, frecări","pentru că gazul nu este ideal","pentru că limita Carnot se aplică doar motoarelor cu abur"],a:0,
  e:"Limita Carnot este atinsă doar de un ciclu reversibil; toate procesele ireversibile o micșorează."},
 {q:"Prezice, apoi verifică: strângi treptat frâna Prony. Puterea măsurată la frână…",o:["crește, atinge un maxim, apoi scade când motorul încetinește mult","crește continuu până la oprirea motorului","scade de la început"],a:0,
  e:"P = 2πf·F·r: la forță mică f e mare dar F mic, la forță mare F e mare dar f scade spre zero."},
 {q:"Prezice, apoi verifică: în regimul de frigider, cu încălzitorul din cap oprit, temperatura capului…",o:["scade sub temperatura camerei","rămâne egală cu temperatura camerei","crește"],a:0,
  e:"Antrenată, mașina pompează căldură din cap spre apa de răcire."},
 {q:`Măsoară în aplicație: la 200 W încălzire, fără frână, în regim staționar, ce lucru mecanic pe ciclu obții din aria buclei?`,a:0.78,u:"J",tol:0.3,e:`Aria buclei este de ordinul a 30 de pătrate de 25 mJ, adică în jur de 0,75 J; depinde de temperatura capului și de turație.`},
 {q:`Măsoară în aplicație: ce randament Carnot η<sub>C</sub> corespunde temperaturilor la 200 W încălzire?`,a:45,u:"%",tol:0.15,e:`η<sub>C</sub> = 1 − T<sub>c</sub>/T<sub>h</sub>, cu T<sub>h</sub> ≈ 530 K și T<sub>c</sub> ≈ 294 K: în jur de 45%.`},
 {make(){const f=qr(50,110)/10,F=qr(30,150)/100,a=2*Math.PI*f*F*0.05;return{q:`Calculează: motorul are ${qf(f)} Hz, iar dinamometrul frânei, cu brațul de 5,0 cm, arată ${qf(F)} N. Cât este puterea la frână?`,a,u:"W",tol:0.01,e:`P = 2πf·F·r = ${qf(a,3)} W.`};}},
 {make(){const Th=qr(450,650),Tc=qr(285,305),a=100*(1-Tc/Th);return{q:`Calculează: capul are ${qf(Th-273.15,5)} °C, zona răcită ${qf(Tc-273.15,5)} °C. Cât este randamentul Carnot?`,a,u:"%",tol:0.01,e:`η<sub>C</sub> = 1 − T<sub>c</sub>/T<sub>h</sub> = 1 − ${Tc}/${Th} = ${qf(a,3)} %.`};}}
];
