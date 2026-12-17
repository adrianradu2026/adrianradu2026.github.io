// Întrebările quizului pentru aplicația cu oscilatori cuplați (română).
const QUIZ=[
 {q:'Într-un mod normal al sistemului de oscilatori cuplați…',o:['toate corpurile oscilează cu aceeași frecvență, în fază sau în antifază','fiecare corp oscilează cu frecvența lui proprie, independent de celelalte','se mișcă un singur corp, iar toate celelalte stau pe loc'],a:0,
  e:'Un mod normal este o soluție η = U cos ωt: toate deplasările sunt proporționale cu același cosinus, deci toate corpurile trec prin echilibru și prin pozițiile extreme în aceleași momente.'},
 {q:'Orice mișcare a sistemului (pornit din repaus, din poziții oarecare) este…',o:['o suprapunere a modurilor normale','întotdeauna un singur mod normal','o mișcare neperiodică, ce nu poate fi descrisă prin moduri'],a:0,
  e:'Coordonatele normale q = U<sup>T</sup>Mη decuplează ecuațiile: fiecare q<sub>n</sub> este un cosinus pur, iar deplasările sunt combinații liniare ale lor. Când sunt prezente mai multe moduri, ele produc bătăi.'},
 {q:'Prezice, apoi verifică: N = 2, mase egale și resorturi egale. În ce mod se mișcă cele două corpuri în fază (în același sens în același timp)?',o:['în modul 1, cel cu frecvența mai mică','în modul 2, cel cu frecvența mai mare','în niciunul'],a:0,
  e:'În modul 1 corpurile se mișcă împreună, iar resortul din mijloc nu se deformează niciodată, deci frecvența este mai mică, ω = √(k/m). În modul 2 se mișcă în antifază și lucrează și resortul din mijloc: ω = √(3k/m).'},
 {q:'Prezice, apoi verifică: N = 2, mase și resorturi egale. Dublezi ambele mase, păstrând resorturile. Frecvențele normale…',o:['scad de √2 ori','se reduc la jumătate','nu se schimbă'],a:0,
  e:'Toate frecvențele sunt proporționale cu √(k/m): dublarea maselor le împarte la √2 (și înmulțește perioadele cu √2).'},
 {q:'Măsoară în aplicație: N = 1, m<sub>1</sub> = 0,5 kg, k<sub>1</sub> = k<sub>2</sub> = 10 N/m. Cât este pulsația ω a (singurului) mod normal?',a:Math.sqrt(40),u:'rad/s',tol:0.01,
  e:'Ambele resorturi trag corpul înapoi, deci constanta efectivă este k<sub>1</sub> + k<sub>2</sub> și ω = √((k<sub>1</sub> + k<sub>2</sub>)/m) = √40 ≈ 6,325 rad/s (se acceptă 1%).'},
 {q:'Măsoară în aplicație: N = 2, m<sub>1</sub> = m<sub>2</sub> = 0,5 kg, k<sub>1</sub> = k<sub>2</sub> = k<sub>3</sub> = 10 N/m. Cât este pulsația modului 2?',a:Math.sqrt(60),u:'rad/s',tol:0.01,
  e:'În antifază fiecare corp este tras de resortul de la perete și de resortul din mijloc, întins de două ori mai mult: ω = √(3k/m) = √60 ≈ 7,746 rad/s (se acceptă 1%).'},
 {make(){const N=qr(2,5),n=qr(1,N),k=qr(2,20),m=qr(5,100)/100,w=2*Math.sqrt(k/m)*Math.sin(n*Math.PI/(2*N+2));return{q:`Calculează: N = ${N} corpuri egale, de câte m = ${qf(m)} kg, legate prin ${N+1} resorturi egale, k = ${k} N/m, între doi pereți. Cât este pulsația modului n = ${n}?`,a:w,u:'rad/s',tol:0.01,
  e:`ω<sub>n</sub> = 2√(k/m) sin[nπ/(2N + 2)] = ${qf(w)} rad/s. O poți verifica în aplicație cu aceiași parametri.`};}},
 {make(){const m=qr(5,100)/100,k1=qr(2,20),k2=qr(2,20),T=2*Math.PI*Math.sqrt(m/(k1+k2));return{q:`Calculează: un corp, m = ${qf(m)} kg, între două resorturi cu k<sub>1</sub> = ${k1} N/m și k<sub>2</sub> = ${k2} N/m, prinse de pereți ficși. Cât este perioada oscilațiilor?`,a:T,u:'s',tol:0.01,
  e:`Resorturile acționează în paralel: T = 2π√(m/(k<sub>1</sub> + k<sub>2</sub>)) = ${qf(T)} s.`};}}
];
