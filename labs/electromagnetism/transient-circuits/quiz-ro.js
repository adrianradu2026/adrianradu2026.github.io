// Întrebările quizului pentru laboratorul regimul tranzitoriu (română).
const QUIZ=[
 {q:"Un condensator se încarcă printr-un rezistor de la o sursă constantă. După un timp τ = RC, tensiunea lui a ajuns la…",o:["circa 63% din valoarea finală", "exact 50% din valoarea finală", "circa 99% din valoarea finală"],a:0,
  e:"u = E(1 − e<sup>−t/τ</sup>), iar 1 − 1/e ≈ 0,63; după 5τ este peste 99%."},
 {q:"Un circuit RLC serie răspunde la o treaptă fără oscilații (regim aperiodic) când…",o:["R > 2√(L/C)", "R < 2√(L/C)", "L = C"],a:0,
  e:"Oscilațiile cer 1/(LC) > (R/2L)²; la R = 2√(L/C) amortizarea este critică."},
 {q:"Anticipează, apoi verifică: circuit RC, rezistența schimbată de la 1 kΩ la 2,2 kΩ. Constanta de timp…",o:["aproximativ se dublează", "se înjumătățește", "rămâne aceeași"],a:0,
  e:"τ = (R + R<sub>g</sub>)C: 2250 Ω/1050 Ω ≈ 2,1."},
 {q:"Anticipează, apoi verifică: RLC serie, mărești rezistența pas cu pas. Oscilațiile…",o:["se sting din ce în ce mai repede, apoi dispar", "cresc în amplitudine", "își păstrează amplitudinea, dar își schimbă frecvența"],a:0,
  e:"Amplitudinea scade ca e<sup>−Rt/(2L)</sup>; peste rezistența critică răspunsul este aperiodic."},
 {q:`Măsoară în aplicație: RC, R = 1 kΩ, C = 100 nF, conectare. Ce constantă de timp obții?`,a:105,u:"µs",tol:0.08,e:`τ = (R + R<sub>g</sub>)C = 1050 Ω × 100 nF = 105 µs, incluzând cei 50 Ω ai generatorului (se acceptă 8%: capacitatea reală diferă cu câteva procente).`},
 {q:`Măsoară în aplicație: RL, R = 100 Ω, L = 10 mH. Ce constantă de timp obții?`,a:10e-3/158*1e6,u:"µs",tol:0.08,e:`τ = L/R<sub>tot</sub>, cu R<sub>tot</sub> = 100 Ω + 50 Ω (generator) + 8 Ω (bobină) = 158 Ω: τ ≈ 63 µs (se acceptă 8%).`},
 {make(){const R=[1,2.2,4.7,10,22,47][qr(0,5)],C=[10,22,47,100,220,470][qr(0,5)],a=R*C/1000;return{q:`Calculează: cât este constanta de timp a unui circuit cu R = ${qf(R)} kΩ și C = ${C} nF?`,a,u:"ms",tol:0.01,e:`τ = RC = ${qf(a,3)} ms.`};}},
 {make(){const L=[10,22,47,100][qr(0,3)],C=[10,22,47,100,220,470][qr(0,5)],a=2*Math.PI*Math.sqrt(L*1e-3*C*1e-9)*1e6;return{q:`Calculează: L = ${L} mH și C = ${C} nF, rezistență neglijabilă. Cât este perioada oscilațiilor?`,a,u:"µs",tol:0.01,e:`T = 2π√(LC) = ${qf(a,3)} µs.`};}}
];
