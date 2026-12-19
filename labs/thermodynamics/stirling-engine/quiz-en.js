// Quiz questions for the Stirling engine lab (English).
const QUIZ=[
 {q:"What does the area of the engine's p–V loop represent?",o:["the work done by the gas in one cycle","the heat taken up by the gas in one cycle","the internal energy of the gas"],a:0,
  e:"W = ∮p dV. The internal energy returns to the same value after a cycle, so the net work is the difference of the heats exchanged."},
 {q:"Why is the efficiency of the demonstration engine far below the Carnot limit?",o:["heat losses to the air, conduction, imperfect regeneration and heat exchange, friction","because the gas is not ideal","because the Carnot limit applies only to steam engines"],a:0,
  e:"Only a reversible cycle reaches the Carnot limit; every irreversible process lowers it."},
 {q:"Predict, then check: you gradually tighten the Prony brake. The brake power…",o:["rises, reaches a maximum, then falls as the engine slows a lot","rises steadily until the engine stops","falls from the start"],a:0,
  e:"P = 2πf·F·r: at small force f is large but F small; at large force F is large but f drops towards zero."},
 {q:"Predict, then check: in refrigerator mode, with the head heater off, the head temperature…",o:["falls below room temperature","stays at room temperature","rises"],a:0,
  e:"Driven from outside, the machine pumps heat from the head to the cooling water."},
 {q:`Measure in the app: at 200 W heating, without the brake, in steady state, what work per cycle do you get from the loop area?`,a:0.78,u:"J",tol:0.3,e:`The loop area is of the order of 30 squares of 25 mJ, i.e. around 0.75 J; it depends on the head temperature and the speed.`},
 {q:`Measure in the app: what Carnot efficiency η<sub>C</sub> corresponds to the temperatures at 200 W heating?`,a:45,u:"%",tol:0.15,e:`η<sub>C</sub> = 1 − T<sub>c</sub>/T<sub>h</sub>, with T<sub>h</sub> ≈ 530 K and T<sub>c</sub> ≈ 294 K: about 45%.`},
 {make(){const f=qr(50,110)/10,F=qr(30,150)/100,a=2*Math.PI*f*F*0.05;return{q:`Calculate: the engine runs at ${qf(f)} Hz, and the brake dynamometer, with a 5.0 cm arm, reads ${qf(F)} N. What is the brake power?`,a,u:"W",tol:0.01,e:`P = 2πf·F·r = ${qf(a,3)} W.`};}},
 {make(){const Th=qr(450,650),Tc=qr(285,305),a=100*(1-Tc/Th);return{q:`Calculate: the head is at ${qf(Th-273.15,5)} °C, the cooled zone at ${qf(Tc-273.15,5)} °C. What is the Carnot efficiency?`,a,u:"%",tol:0.01,e:`η<sub>C</sub> = 1 − T<sub>c</sub>/T<sub>h</sub> = 1 − ${Tc}/${Th} = ${qf(a,3)} %.`};}}
];
