// Întrebările quizului pentru aplicația cu două sarcini punctiforme (română).
const KE=8.9875517923e9;
const QUIZ=[
 {q:'Într-un mediu cu permitivitatea relativă ε<sub>r</sub>, câmpul unei sarcini punctiforme, față de vid, este…',o:['de ε<sub>r</sub> ori mai mic','de ε<sub>r</sub> ori mai mare','același; se schimbă doar potențialul'],a:0,
  e:'Mediul polarizat ecranează parțial sarcina: E = q/(4πε<sub>0</sub>ε<sub>r</sub>r²). Și potențialul, și forța dintre sarcini se împart la ε<sub>r</sub>.'},
 {q:'În fiecare punct, liniile de câmp și curbele echipotențiale sunt…',o:['perpendiculare între ele','paralele între ele','la 45° una față de alta'],a:0,
  e:'Deplasându-te de-a lungul unei echipotențiale, V nu se schimbă, deci câmpul nu efectuează lucru mecanic: E este perpendicular pe deplasare. De aceea liniile de câmp taie echipotențialele în unghi drept.'},
 {q:'Prezice, apoi verifică (trage P între sarcini): două sarcini pozitive egale; în mijlocul distanței dintre ele…',o:['E = 0, dar V ≠ 0','V = 0, dar E ≠ 0','atât E, cât și V sunt nule'],a:0,
  e:'Cele două câmpuri sunt egale și opuse, deci se anulează; potențialele sunt mărimi scalare de același semn și se adună: V = 2kq/(ε<sub>r</sub> d/2).'},
 {q:'Prezice, apoi verifică: sarcinile +q și −q (folosește butoanele ±). Pe mediatoarea segmentului care le unește…',o:['V = 0 peste tot, iar E ≠ 0 și este paralel cu axa','E = 0 peste tot, iar V ≠ 0 și este constant','atât E, cât și V sunt nule peste tot pe mediatoare'],a:0,
  e:'Fiecare punct al mediatoarei este la aceeași distanță de +q și de −q, deci potențialele se anulează. Câmpurile nu se anulează: componentele lor de-a lungul mediatoarei se anulează, iar cele de-a lungul lui Ox (de la + spre −) se adună.'},
 {q:'Măsoară în aplicație: q<sub>1</sub> = q<sub>2</sub> = +1 nC, d = 10 cm, ε<sub>r</sub> = 1, P în x<sub>P</sub> = 0, y<sub>P</sub> = 5 cm. Cât este |E| în P?',a:2*KE*1e-9/0.005*Math.SQRT1_2,u:'V/m',tol:0.01,
  e:'Fiecare sarcină este la r = 5√2 cm și dă kq/r² ≈ 1798 V/m, la 45° față de axă; componentele după Ox se anulează, iar cele după Oy se adună: |E| ≈ 2542 V/m (se acceptă 1%).'},
 {q:'Măsoară în aplicație, cu aceeași configurație (q<sub>1</sub> = q<sub>2</sub> = +1 nC, d = 10 cm, ε<sub>r</sub> = 1, P în (0, 5 cm)): cât este potențialul V în P?',a:2*KE*1e-9/(0.05*Math.SQRT2),u:'V',tol:0.01,
  e:'V = 2kq/r = 2 × 8,988 × 10⁹ × 10⁻⁹ / 0,0707 ≈ 254,2 V (se acceptă 1%).'},
 {make(){const q1=qr(1,9),q2=qr(1,9),d=qr(2,20),er=[1,2,4,10,25,80][qr(0,5)],F=KE*q1*q2*1e-18/(er*(d/100)**2);return{q:`Calculează: q<sub>1</sub> = ${q1} nC și q<sub>2</sub> = ${q2} nC se află la d = ${d} cm una de alta, într-un mediu cu ε<sub>r</sub> = ${er}. Cât este modulul forței dintre ele, în µN?`,a:F*1e6,u:'µN',tol:0.01,
  e:`F = q<sub>1</sub>q<sub>2</sub>/(4πε<sub>0</sub>ε<sub>r</sub>d²) = ${qf(F*1e6)} µN.`};}},
 {make(){const q=qr(1,9),d=qr(2,20),er=[1,2,4,10,25,80][qr(0,5)],E=8*KE*q*1e-9/(er*(d/100)**2);return{q:`Calculează: sarcinile +${q} nC și −${q} nC se află la d = ${d} cm una de alta, într-un mediu cu ε<sub>r</sub> = ${er}. Cât este câmpul în mijlocul distanței dintre ele?`,a:E,u:'V/m',tol:0.01,
  e:`Ambele câmpuri sunt orientate de la + spre − și se adună: E = 2 · kq/(ε<sub>r</sub>(d/2)²) = 8kq/(ε<sub>r</sub>d²) = ${qf(E)} V/m.`};}}
];
