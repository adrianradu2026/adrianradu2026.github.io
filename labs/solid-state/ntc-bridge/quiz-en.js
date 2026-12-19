// Quiz questions for the NTC thermistor bridge lab (English).
const QUIZ=[
 {q:"The resistance of an NTC thermistor decreases strongly on heating because…",o:["the number of free carriers in the semiconductor grows exponentially with temperature", "the thermistor expands, so its cross-section becomes larger", "the contacts with the connecting wires improve on heating"],a:0,
  e:"R = R₂₅·e<sup>B(1/T − 1/T₂₅)</sup>; in a metal, by contrast, the resistance grows slowly with temperature."},
 {q:"At balance, the reading of a bridge does not depend on…",o:["the supply voltage", "the thermistor resistance", "the temperature"],a:0,
  e:"A null method compares resistances: the indicator shows zero when the ratio of the arms is the right one, whatever the supply voltage."},
 {q:"Predict, then check: you raise the temperature of the bath. The resistance at which the bridge balances…",o:["decreases, by about 4% per kelvin near room temperature", "increases, by about 4% per kelvin near room temperature", "does not change: the bridge compensates the temperature"],a:0,
  e:"dR/R = −B·dT/T²: for B = 3950 K at 298 K this gives −4.4% per kelvin."},
 {q:"Predict, then check: in the plot of ln R against 1/T, the points lie on…",o:["a straight line of positive slope B", "a straight line of negative slope", "a curve that flattens out"],a:0,
  e:"ln R = ln R₂₅ + B(1/T − 1/T₂₅)."},
 {q:`Measure in the app: thermistor B at 25 °C. What resistance balances the bridge?`,a:10,u:"kΩ",tol:0.04,e:`R₂₅ = 10 kΩ for thermistor B (accepted within 4%).`},
 {q:`Measure in the app: thermistor B. What constant B do you obtain from the slope of ln R against 1/T?`,a:3950,u:"K",tol:0.04,e:`B ≈ 3950 K (accepted within 4%).`},
 {make(){const R=[5,10,15][qr(0,2)],B=qr(30,45)*100,t=qr(1,17)*5,a=R*Math.exp(B*(1/(273.15+t)-1/298.15));return{q:`Calculate: a thermistor has R₂₅ = ${R} kΩ and B = ${B} K. What is its resistance at ${t} °C?`,a,u:"kΩ",tol:0.01,e:`R = R₂₅·e<sup>B(1/T − 1/298.15 K)</sup> = ${qf(a,3)} kΩ, with T = ${qf(t+273.15,5)} K.`};}},
 {make(){const B0=qr(30,45)*100,t1=qr(1,5)*5,t2=t1+qr(4,10)*5,R1=qr(50,300)/10,R2=Math.round(R1*Math.exp(B0*(1/(273.15+t2)-1/(273.15+t1)))*1000)/1000,a=Math.log(R1/R2)/(1/(273.15+t1)-1/(273.15+t2));return{q:`Calculate: a thermistor has ${qf(R1)} kΩ at ${t1} °C and ${qf(R2,4)} kΩ at ${t2} °C. What is B?`,a,u:"K",tol:0.01,e:`B = ln(R₁/R₂)/(1/T₁ − 1/T₂) = ${qf(a,4)} K, with the temperatures in kelvin.`};}}
];
