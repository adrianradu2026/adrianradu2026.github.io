// Quiz questions for the thermocouple calibration lab (English).
const QUIZ=[
 {q:"The voltage of a thermocouple depends on…",o:["the temperature difference between its two junctions and the pair of metals", "the temperature of the hot junction only, whatever the reference", "the length and the thickness of the two wires"],a:0,
  e:"U ≈ S(T − T₀), with S the Seebeck coefficient of the pair; this is why the reference junction is kept at a known temperature."},
 {q:"Why is the reading taken first with both baths at the same temperature?",o:["to find the offset of the instrument, which is not a thermoelectric voltage", "to warm up the thermocouple before the actual measurements", "to measure the Seebeck coefficient directly, from a single reading"],a:0,
  e:"With T = T₀ the thermoelectric voltage is zero; whatever the instrument shows is its offset. Using the slope of the calibration line removes it."},
 {q:"Predict, then check: you raise the reference temperature T₀ from 0 °C to 20 °C, with the same measured temperature. The voltage…",o:["decreases by about S × 20 K", "increases by about S × 20 K", "does not change at all"],a:0,
  e:"Only the temperature difference matters."},
 {q:"Predict, then check: type J (Fe/CuNi) instead of type K (NiCr/NiAl), same temperatures. The voltage is…",o:["larger", "smaller", "the same"],a:0,
  e:"About 53 µV/K for type J against about 41 µV/K for type K."},
 {q:`Measure in the app: thermocouple K. What sensitivity do you obtain from the slope of the calibration line?`,a:41,u:"µV/K",tol:0.04,e:`S ≈ 41 µV/K for type K (accepted within 4%).`},
 {q:`Measure in the app: thermocouple J. What sensitivity do you obtain?`,a:53,u:"µV/K",tol:0.04,e:`S ≈ 53 µV/K for type J (accepted within 4%).`},
 {make(){const S=[41,43,53][qr(0,2)],T0=[0,20,40][qr(0,2)],T=T0+qr(4,16)*5,a=S*(T-T0)/1000;return{q:`Calculate: thermocouple with S = ${S} µV/K, reference junction at ${T0} °C, measuring junction at ${T} °C. What voltage does it give?`,a,u:"mV",tol:0.01,e:`U = S(T − T₀)/1000 = ${qf(a,3)} mV.`};}},
 {make(){const S=[41,43,53][qr(0,2)],T0=[0,20,40][qr(0,2)],U=qr(50,400)/100,a=T0+U*1000/S;return{q:`Calculate: thermocouple with S = ${S} µV/K, reference junction at ${T0} °C; the voltage is ${qf(U)} mV. What is the temperature of the measuring junction?`,a,u:"°C",tol:0.01,e:`T = T₀ + 1000·U/S = ${qf(a,4)} °C.`};}}
];
