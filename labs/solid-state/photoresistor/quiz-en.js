// Quiz questions for the photoresistor lab (English).
const QUIZ=[
 {q:"Light reduces the resistance of a semiconductor because…",o:["the absorbed photons create free electrons and holes", "it heats the semiconductor", "it reduces the distance between the electrodes"],a:0,
  e:"This is the internal photoelectric effect: carriers are freed inside the material, not ejected from it."},
 {q:"At constant illuminance, the current through the photoresistor is…",o:["proportional to the applied voltage (ohmic behaviour)", "independent of the applied voltage (saturation)", "proportional to the square of the voltage"],a:0,
  e:"The illuminance fixes the carrier density, hence the resistance; the device is then an ordinary resistor."},
 {q:"Predict, then check: you halve the distance to the lamp (illuminance four times larger). The resistance of the CdS photoresistor…",o:["decreases about 2.8 times, less than four times", "decreases exactly four times, like the illuminance", "increases about 2.8 times, less than four times"],a:0,
  e:"R ∝ E<sup>−γ</sup> with γ < 1, because recombination becomes faster as the carrier density grows."},
 {q:"Predict, then check: on a log–log plot of R against E, the points lie on…",o:["a straight line of slope −γ", "a straight line of slope +1", "an exponential curve"],a:0,
  e:"ln R = ln R₁₀₀ − γ ln(E/100 lx)."},
 {q:`Measure in the app: CdS photoresistor. What exponent γ do you obtain from the line ln R against ln E?`,a:0.75,u:"",tol:0.06,e:`γ ≈ 0.75 for CdS (accepted within 6%).`},
 {q:`Measure in the app: CdS, lamp at 77.5 cm (E = 100 lx). What resistance do you obtain?`,a:2.0,u:"kΩ",tol:0.11,e:`E = 60 cd/(0.775 m)² ≈ 100 lx and R(100 lx) ≈ 2.0 kΩ (accepted within 11%: it differs by up to 7% from one session to another).`},
 {make(){const R1=qr(8,30)/10,g=qr(60,95)/100,E=qr(2,20)*50,a=R1*Math.pow(E/100,-g);return{q:`Calculate: a photoresistor has R(100 lx) = ${qf(R1)} kΩ and γ = ${qf(g)}. What is its resistance at ${E} lx?`,a,u:"kΩ",tol:0.01,e:`R = R₁₀₀(E/100 lx)<sup>−γ</sup> = ${qf(a,3)} kΩ.`};}},
 {make(){const g0=qr(60,95)/100,E1=qr(5,20)*10,k=[2,4,5,10][qr(0,3)],R1=qr(10,40)/10,R2=Math.round(R1*Math.pow(k,-g0)*1000)/1000,a=Math.log(R1/R2)/Math.log(k);return{q:`Calculate: the resistance is ${qf(R1)} kΩ at ${E1} lx and ${qf(R2,4)} kΩ at ${E1*k} lx. What is the exponent γ?`,a,u:"",tol:0.01,e:`γ = ln(R₁/R₂)/ln(E₂/E₁) = ${qf(a,3)}.`};}}
];
