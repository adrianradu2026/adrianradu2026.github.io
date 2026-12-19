// Întrebările quizului pentru laboratorul circuite de curent alternativ (română).
const QUIZ=[
 {q:"La rezonanța unui circuit RLC serie, tensiunea pe rezistor este…",o:["maximă și în fază cu tensiunea generatorului", "minimă", "nulă, fiindcă toată tensiunea este pe L și C"],a:0,
  e:"La ω₀ = 1/√(LC) reactanțele se compensează, Z = R este minimă, iar curentul, deci și U<sub>R</sub>, este maxim și în fază."},
 {q:"Reactanța unui condensator, când frecvența se dublează…",o:["se înjumătățește", "se dublează", "nu se schimbă"],a:0,
  e:"X<sub>C</sub> = 1/(ωC); bobina face invers, X<sub>L</sub> = ωL."},
 {q:"Anticipează, apoi verifică: RLC serie la rezonanță. Tensiunea reactivă pe inductanța ideală și tensiunea pe condensator…",o:["sunt egale, opuse și pot fi mult mai mari decât tensiunea generatorului", "sunt amândouă nule, fiindcă reactanțele se compensează", "sunt egale, în fază și dau prin adunare tensiunea generatorului"],a:0,
  e:"U<sub>L,reactiv</sub> = U<sub>C</sub> = QU₀ la rezonanță; ele se compensează în sumă, deci rămân doar tensiunile rezistive."},
 {q:"Anticipează, apoi verifică: circuit RC serie. Când frecvența crește, tensiunea pe condensator…",o:["scade", "crește", "rămâne aceeași"],a:0,
  e:"X<sub>C</sub> scade cu frecvența, deci condensatorul preia o parte mai mică din tensiune: un filtru trece-jos RC, cu frecvența de tăiere f = 1/(2πR<sub>tot</sub>C), incluzând rezistența generatorului."},
 {q:`Măsoară în aplicație: RLC serie, R = 100 Ω, L = 10 mH, C = 100 nF. La ce frecvență U<sub>R</sub> este maximă?`,a:1/(2*Math.PI*Math.sqrt(10e-3*100e-9)),u:"Hz",tol:0.05,e:`f₀ = 1/(2π√(LC)) ≈ 5,03 kHz (se acceptă 5%: inductanța reală diferă puțin de valoarea nominală).`},
 {q:`Măsoară în aplicație: RC serie, R = 1 kΩ, C = 100 nF. La ce frecvență tensiunile pe R și pe C sunt egale?`,a:1/(2*Math.PI*1000*100e-9),u:"Hz",tol:0.05,e:`U<sub>R</sub> = U<sub>C</sub> când R = 1/(ωC): f = 1/(2πRC) ≈ 1,59 kHz (se acceptă 5%).`},
 {make(){const R=[100,220,470,1000][qr(0,3)],L=[10,47][qr(0,1)],C=[47,100,470][qr(0,2)],f=qr(2,100)*100,w=2*Math.PI*f,a=Math.hypot(R,w*L*1e-3-1/(w*C*1e-9));return{q:`Calculează: RLC serie cu R = ${R} Ω, L = ${L} mH, C = ${C} nF, la f = ${f} Hz. Cât este impedanța?`,a,u:"Ω",tol:0.01,e:`Z = √(R² + (ωL − 1/(ωC))²) = ${qf(a,3)} Ω.`};}},
 {make(){const C=[47,100,470][qr(0,2)],f=qr(10,150)*100,a=1/((2*Math.PI*f)**2*C*1e-9)*1000;return{q:`Calculează: cu C = ${C} nF, rezonanța se observă la f₀ = ${f} Hz. Cât este inductanța?`,a,u:"mH",tol:0.01,e:`L = 1/(ω₀²C) = ${qf(a,3)} mH.`};}}
];
