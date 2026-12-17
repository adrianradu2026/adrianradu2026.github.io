// Quiz questions for the Curie temperature and thermal lag lab (English).
const QUIZ=[
 {q:"During a steady temperature ramp, the sample is…",o:["behind the furnace wall by about r·τ", "always at the wall temperature", "ahead of the wall"],a:0,
  e:"From C·dT<sub>s</sub>/dt = G(T − T<sub>s</sub>): in the steady regime T − T<sub>s</sub> = rτ, with τ = C/G."},
 {q:"Why is the Curie temperature taken as the mean of the heating and cooling readings?",o:["the thermal lag has opposite signs in the two cases and cancels", "the thermometer is not linear, and averaging corrects its scale", "the transition happens twice, at two different temperatures"],a:0,
  e:"On heating the thermometer reads T<sub>C</sub> + rτ, on cooling T<sub>C</sub> − rτ."},
 {q:"Predict, then check: a slower ramp (1 K/min instead of 10 K/min). The two 50% crossings…",o:["come closer together", "move farther apart", "stay where they were"],a:0,
  e:"Their separation is 2rτ, proportional to the rate."},
 {q:"Predict, then check: on cooling, the 50% crossing is read at a thermometer temperature…",o:["lower than on heating", "higher than on heating", "equal to that on heating"],a:0,
  e:"On cooling the sample is warmer than the wall, so the wall must go below T<sub>C</sub> before the signal returns."},
 {q:`Measure in the app: sample F1 at r = 10 K/min. What is the difference between the temperatures of the 50% signal on heating and on cooling?`,a:18,u:"K",abs:1.5,e:`2rτ, with τ ≈ 0.9 min for F1: about 18 K (accepted ±1.5 K).`},
 {q:`Measure in the app: sample F2. What Curie temperature do you obtain?`,a:132,u:"°C",abs:9,e:`About 132 °C; it differs by up to 8 °C from one session to another (accepted ±9 °C).`},
 {make(){const tc=qr(900,1800)/10,lag=qr(10,150)/10,Th=Math.round((tc+lag)*10)/10,Tc=Math.round((tc-lag)*10)/10,a=(Th+Tc)/2;return{q:`Calculate: the 50% signal is read at ${qf(Th,5)} °C on heating and at ${qf(Tc,5)} °C on cooling, at the same rate. What is the Curie temperature?`,a,u:"°C",abs:0.2,e:`T<sub>C</sub> = (T↑ + T↓)/2 = ${qf(a,5)} °C.`};}},
 {make(){const r=[3,6,10][qr(0,2)],tau=qr(8,18)/10,tc=qr(90,180),Th=Math.round((tc+r*tau)*10)/10,Tc=Math.round((tc-r*tau)*10)/10,a=(Th-Tc)/(2*r);return{q:`Calculate: at r = ${r} K/min the 50% signal is at ${qf(Th,5)} °C on heating and at ${qf(Tc,5)} °C on cooling. What is the thermal time constant?`,a,u:"min",tol:0.02,e:`τ = (T↑ − T↓)/(2r) = ${qf(a,3)} min.`};}}
];
