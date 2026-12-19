// Quiz questions for the Peltier module (English).
const QUIZ=[
 {q:"Why does the temperature difference of a Peltier cooler not grow indefinitely with current?",o:["Joule heat grows as I², the Peltier effect only as I","the module saturates magnetically","the cooling water boils"],a:0,e:"Beyond the optimum current Joule heating exceeds Peltier cooling."},
 {q:"For which load does the generator give maximum power?",o:["load resistance equal to the internal resistance","load resistance as small as possible","load resistance as large as possible"],a:0,e:"This is the matching condition: R<sub>L</sub> = R."},
 {q:"Predict, then check: on reversing the current, block B…",o:["warms up","cools just the same","stays at room temperature"],a:0,e:"The Peltier effect changes sign with the current; the Joule effect does not."},
 {q:"Predict, then check: in generator mode, when you connect a load, the temperature of the hot block (at the same heating power)…",o:["falls slightly","rises","does not change"],a:0,e:"The delivered current carries extra heat away from the hot face (Peltier effect)."},
 {make(){const a=qr(45,55),dt=qr(20,60),u=a*dt/1000;return{q:`Calculate: the open-circuit voltage of a module with α = ${a} mV/K at ΔT = ${dt} K (in V).`,a:u,u:"V",tol:0.02,e:`U₀ = α·ΔT = ${qf(u,3)} V.`};}},
 {make(){const u0=qr(10,30)/10,r=qr(18,24)/10,p=u0*u0/(4*r);return{q:`Calculate: the maximum power on the load for U₀ = ${qf(u0,2)} V and R = ${qf(r,2)} Ω (in W).`,a:p,u:"W",tol:0.02,e:`P<sub>max</sub> = U₀²/(4R) = ${qf(p,3)} W.`};}},
 {q:"Measure in the app: in cooler mode, without the heater, at 3 A block B reaches equilibrium about…",o:["35–65 K below T<sub>A</sub>","5 K below T<sub>A</sub>","100 K below T<sub>A</sub>"],a:0,e:"The maximum difference of a single-stage module is 60–70 K."},
 {q:"Measure in the app: in generator mode, open circuit, with 10 W, the temperature difference at equilibrium is about…",o:["16–21 K","2 K","80 K"],a:0,e:"ΔT = P<sub>h</sub>/K, with K between 0.48 and 0.63 W/K."}
];
