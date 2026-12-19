// Întrebările quizului pentru laboratorul efectul Hall (română).
const QUIZ=[
 {q:"Tensiunea Hall apare deoarece…",o:["forța magnetică împinge purtătorii spre o margine până când câmpul electric transversal o echilibrează", "câmpul magnetic mărește rezistența probei și, odată cu ea, căderea de tensiune de-a lungul ei", "proba se încălzește neuniform, iar între marginile ei apare o tensiune termoelectrică"],a:0,
  e:"La echilibru eE<sub>H</sub> = evB, de unde U<sub>H</sub> = R<sub>H</sub>IB/d, cu R<sub>H</sub> = 1/(nq), q = ±e."},
 {q:"Semnul tensiunii Hall arată…",o:["dacă curentul este purtat de electroni sau de goluri", "doar sensul curentului prin probă", "dacă proba este mai caldă sau mai rece decât camera"],a:0,
  e:"Pentru același curent și același câmp, electronii și golurile sunt împinși spre aceeași margine, dar au sarcini opuse."},
 {q:"Prezice, apoi verifică: inversezi câmpul magnetic. Tensiunea transversală…",o:["are o componentă Hall care își schimbă semnul și o tensiune de decalaj care rămâne constantă", "rămâne aceeași: nu depinde de sensul câmpului", "devine zero, oricare ar fi curentul prin probă"],a:0,
  e:"Contactele laterale nu sunt exact față în față; semidiferența citirilor pentru cele două sensuri ale câmpului elimină această tensiune."},
 {q:"Prezice, apoi verifică: germaniu p în loc de germaniu n, același curent și același câmp. Tensiunea Hall…",o:["are semn opus și este ceva mai mică", "este identică, ca semn și ca mărime", "are același semn și este mult mai mare"],a:0,
  e:"U<sub>H</sub> ∝ 1/n, iar semnul urmează semnul purtătorilor."},
 {q:`Măsoară în aplicație: germaniu n. Ce concentrație de purtători obții din coeficientul Hall?`,a:1.0,u:"× 10²¹ m⁻³",tol:0.15,e:`n = 1/(e|R<sub>H</sub>|) ≈ 1,0 × 10²¹ m⁻³ (se acceptă 15%: concentrația probei diferă cu până la 10% de la o sesiune la alta).`},
 {q:`Măsoară în aplicație: germaniu n. Ce mobilitate obții din R<sub>H</sub> și din conductivitate?`,a:0.36,u:"m²/(V·s)",tol:0.12,e:`μ = |R<sub>H</sub>|σ, cu σ = Il/(Ubd): circa 0,36 m²/(V·s) (se acceptă 12%).`},
 {make(){const n=qr(5,30)/10,I=qr(5,30),B=qr(10,28)/100,a=I*1e-3*B/(n*1e21*1.602177e-19*1e-3)*1000;return{q:`Calculează: probă cu grosimea de 1,00 mm, n = ${qf(n)} × 10²¹ m⁻³, I = ${I} mA, B = ${qf(B)} T. Care este modulul tensiunii Hall?`,a,u:"mV",tol:0.01,e:`|U<sub>H</sub>| = IB/(ned) = ${qf(a,3)} mV.`};}},
 {make(){const R=qr(20,120)/10,a=1/(R*1e-3*1.602177e-19)/1e21;return{q:`Calculează: coeficientul Hall este R<sub>H</sub> = ${qf(R)} × 10⁻³ m³/C. Cât este concentrația purtătorilor?`,a,u:"× 10²¹ m⁻³",tol:0.01,e:`n = 1/(e|R<sub>H</sub>|) = ${qf(a,3)} × 10²¹ m⁻³.`};}}
];
