// Quiz questions for the Geiger–Müller characteristic lab (English).
const QUIZ=[
 {q:"On the plateau, the count rate hardly depends on the voltage because…",o:["every particle that ionises the gas triggers a full discharge, large enough to be counted", "the source emits fewer particles when the voltage on the tube is raised", "the scaler is saturated and cannot count faster than a fixed rate"],a:0,
  e:"Above the knee all pulses exceed the threshold of the scaler; the small slope comes from spurious pulses."},
 {q:"Why must the voltage not be raised beyond the end of the plateau?",o:["a continuous discharge sets in, which quickly damages the tube", "the tube stops counting and must be replaced by a new one", "the source becomes more active and the count rate is falsified"],a:0,
  e:"The quenching vapour can no longer stop the discharge; the operating voltage is chosen in the first part of the plateau."},
 {q:"Predict, then check: the aged tube C, compared with the new tube A, has a plateau…",o:["shorter and with a steeper slope", "longer and with a smaller slope", "identical in length and slope"],a:0,
  e:"As the quenching vapour is used up, spurious pulses multiply: the slope grows and the plateau shortens."},
 {q:"Predict, then check: you move the source from shelf 1 to shelf 3. The threshold and the plateau voltages…",o:["stay the same; only the count rate drops", "move to higher voltages; the count rate drops", "move to lower voltages; the count rate drops"],a:0,
  e:"The characteristic belongs to the tube; the source only sets how many particles enter the window."},
 {q:`Measure in the app: tube A. At what voltage does the tube start counting (the threshold voltage)?`,a:340,u:"V",abs:18,e:`About 340 V for tube A (accepted ±18 V: it differs by a few volts from one session to another, and the voltage changes in 10 V steps).`},
 {q:`Measure in the app: tube A. How long is the plateau, U₂ − U₁?`,a:240,u:"V",abs:40,e:`From about 400 V to about 640 V: roughly 240 V (accepted ±40 V).`},
 {make(){const U1=qr(40,46)*10,U2=U1+qr(10,20)*10,n1=qr(80,200),n2=Math.round(n1*(1+qr(3,15)/100*(U2-U1)/100)*10)/10,a=(n2-n1)/((n1+n2)/2)/(U2-U1)*1e4;return{q:`Calculate: on the plateau the rate is ${qf(n1,4)} s⁻¹ at ${U1} V and ${qf(n2,4)} s⁻¹ at ${U2} V. What is the slope of the plateau, in per cent per 100 V?`,a,u:"%/100 V",tol:0.02,e:`S = (n₂ − n₁)/n̄ · 100%/(U₂ − U₁) · 100 V = ${qf(a,3)} %/100 V, with n̄ the mean of the two rates.`};}},
 {make(){const N=qr(4,400)*100,a=100/Math.sqrt(N);return{q:`Calculate: you register N = ${N} pulses. What is the relative statistical uncertainty, in per cent?`,a,u:"%",tol:0.01,e:`σ/N = 1/√N = ${qf(a,3)}%.`};}}
];
