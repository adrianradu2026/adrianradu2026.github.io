// Întrebările quizului pentru aplicația despre unde mecanice (română).
const QUIZ=[
 {q:"Cum se întoarce un puls reflectat la capătul fix al unei coarde?",o:["răsturnat","nerăsturnat","nu se întoarce"],a:0,
  e:"Deplasarea capătului fix trebuie să rămână zero, deci pulsul reflectat îl anulează acolo pe cel incident."},
 {q:"Ce este viteza de grup?",o:["viteza înfășurătoarei unui pachet de unde, dω/dk","viteza unei creste, ω/k","viteza particulelor mediului"],a:0,
  e:"Energia și informația se deplasează cu viteza de grup."},
 {q:"Prezice, apoi verifică: un puls trece de pe o coardă pe una de 4 ori mai grea. Pulsul reflectat este…",o:["răsturnat, cu o treime din amplitudine","nerăsturnat, cu o treime din amplitudine","răsturnat, cu aceeași amplitudine"],a:0,
  e:"c₂ = c₁/2, deci R = (c₂ − c₁)/(c₂ + c₁) = −1/3."},
 {q:"Prezice, apoi verifică: pe apă adâncă, crestele unui grup de valuri…",o:["apar în spatele grupului și îl depășesc","rămân pe loc în grup","apar în față și rămân în urmă"],a:0,
  e:"Viteza de fază este dublul vitezei de grup."},
 {q:`Citește în aplicație: frecvența fundamentală a coardei cu ambele capete fixe, la tensiunea de 100 N.`,a:50,u:"Hz",tol:0.01,e:`c = √(100/0,01) = 100 m/s, f₁ = c/2L = 50 Hz.`},
 {q:`Citește în aplicație: unghiul Mach pentru M = 2.`,a:30,u:"°",tol:0.01,e:`sin θ = 1/2, deci θ = 30°.`},
 {make(){const T=qr(20,200,10),mu=qr(2,20),c=Math.sqrt(T/(mu/1000));return{q:`Calculează: viteza undelor pe o coardă cu tensiunea ${T} N și masa ${mu} g/m.`,a:c,u:"m/s",tol:0.01,e:`c = √(T/μ) = ${qf(c)} m/s.`};}},
 {make(){const f=qr(200,1000,50),v=qr(10,60),c=340,fp=f*c/(c-v);return{q:`Calculează: o sirenă de ${f} Hz se apropie cu ${v} m/s de un observator în repaus (c = 340 m/s). Ce frecvență aude acesta?`,a:fp,u:"Hz",tol:0.005,e:`f′ = f·c/(c − v) = ${qf(fp)} Hz.`};}}
];
