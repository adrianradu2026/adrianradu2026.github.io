// Întrebările quizului pentru laboratorul experimentul lui Millikan (română).
const QMK=18*Math.PI*5e-3*Math.pow(1e-3,1.5)*Math.sqrt(Math.pow(1.81e-5,3)/(2*873.8*9.81));   // K = 5.26e-15 C·V·s^1.5
const QUIZ=[
 {q:"Experimentul lui Millikan arată că sarcina electrică este cuantificată deoarece…",o:["sarcinile tuturor picăturilor sunt multipli întregi ai aceleiași valori", "toate picăturile au exact aceeași sarcină, oricare ar fi mărimea lor", "toate picăturile cad cu aceeași viteză când nu este tensiune"],a:0,
  e:"q = ne, cu n = 1, 2, 3…; nicio picătură nu poartă o fracțiune din e."},
 {q:"De ce o picătură cade cu viteză constantă aproape imediat?",o:["frecarea cu aerul, proporțională cu viteza, îi echilibrează greutatea aparentă", "este atât de mică, încât greutatea ei este practic nulă", "o reține câmpul electric dintre plăci"],a:0,
  e:"Stokes: 6πηrv = (4/3)πr³(ρ − ρ<sub>a</sub>)g, deci viteza de cădere dă raza picăturii."},
 {q:"Prezice, apoi verifică: aceeași picătură, aceeași polaritate, tensiunea dublată. Viteza de urcare…",o:["crește de mai mult de două ori", "se dublează exact", "crește de mai puțin de două ori"],a:0,
  e:"v↑ ∝ |q|U/d − (ρ − ρ<sub>a</sub>)Vg: greutatea aparentă se scade dintr-o forță electrică dublată."},
 {q:"Prezice, apoi verifică: schimbi sarcina picăturii cu sursa ionizantă. Timpul ei de cădere fără tensiune…",o:["nu se schimbă când sarcina se schimbă", "se dublează când sarcina se dublează", "se înjumătățește când sarcina se dublează"],a:0,
  e:"Fără câmp acționează doar greutatea, forța arhimedică și frecarea; se schimbă doar timpul de urcare, în trepte care corespund unor sarcini elementare întregi."},
 {q:`Măsoară în aplicație: din sarcinile mai multor picături, ce sarcină elementară obții?`,a:1.602,u:"× 10⁻¹⁹ C",tol:0.06,e:`e ≈ 1,60 × 10⁻¹⁹ C (se acceptă 6%).`},
 {q:`Măsoară în aplicație: măsoară sarcina q a unei picături și împarte-o la 1,602 × 10⁻¹⁹ C. Cât de departe este raportul de cel mai apropiat număr întreg? (scrie diferența în modul)`,a:0,u:"",abs:0.3,e:`Ideal zero: q = ne. Se acceptă diferențe până la circa 0,3, deoarece mișcarea browniană perturbă cronometrarea.`},
 {make(){const td=qr(150,400)/10,tu=qr(80,400)/10,unitVoltage=QMK*(1/td+1/tu)/(1.602176634e-19*Math.sqrt(td));
  const n=qr(Math.max(1,Math.ceil(unitVoltage/600)),Math.min(5,Math.floor(unitVoltage/100)));
  const U=Math.round(unitVoltage/n),a=QMK*(1/td+1/tu)/(U*Math.sqrt(td))/1e-19;return{q:`Calculează: o picătură cade 1 mm în ${qf(td)} s fără tensiune și urcă 1 mm în ${qf(tu)} s la U = ${U} V. Cât este sarcina ei? Folosește q = K(1/t↓ + 1/t↑)/(U√t↓), cu K = 5,26 × 10⁻¹⁵ C·V·s<sup>3/2</sup>.`,a,u:"× 10⁻¹⁹ C",tol:0.015,e:`q = ${qf(a,3)} × 10⁻¹⁹ C, adică aproximativ ${Math.round(a/1.602)} sarcini elementare.`};}},
 {make(){const td=qr(150,400)/10,a=Math.sqrt(9*1.81e-5*(1e-3/td)/(2*873.8*9.81))*1e6;return{q:`Calculează: o picătură cade 1,00 mm în ${qf(td)} s. Cât este raza ei? (η = 1,81 × 10⁻⁵ Pa·s, ρ = 873,8 kg/m³ după corecția de forță arhimedică, g = 9,81 m/s²)`,a,u:"µm",tol:0.01,e:`r = √(9ηv/(2ρg)) = ${qf(a,3)} µm.`};}}
];
