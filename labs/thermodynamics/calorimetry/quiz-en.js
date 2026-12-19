// Quiz questions for the calorimetry lab (English).
const QUIZ=[
 {q:"Why are the drift lines extrapolated to the moment of mixing instead of reading the maximum of the curve?",o:["to correct for the heat exchanged with the room during mixing","to remove the thermometer lag, which would otherwise double the error","because the water evaporates strongly right after mixing"],a:0,
  e:"The calorimeter loses (or gains) heat all the time; the extrapolation gives the temperatures we would have had if mixing were instantaneous and loss-free."},
 {q:"The Dulong–Petit law states that, at room temperature,…",o:["the molar heat capacity of many solids is about 3R ≈ 25 J/(mol·K)","the specific heat of all metals is about the same","the specific heat of a metal grows in proportion to its molar mass"],a:0,
  e:"Each atom has three vibrational degrees of freedom, each with mean energy k<sub>B</sub>T, so U<sub>m</sub> = 3RT and C<sub>m</sub> = 3R."},
 {q:"Predict, then check: same water, the lead sample (400 g) instead of the copper one (200 g). The temperature rise of the water…",o:["is smaller, although the lead sample is twice as heavy","is larger, because the lead sample is heavier","is the same: only the bath temperature matters"],a:0,
  e:"What matters is the heat capacity m·c: 400 g × 129 J/(kg·K) ≈ 52 J/K, against 200 g × 385 J/(kg·K) ≈ 77 J/K."},
 {q:"Predict, then check: same sample, but twice the mass of water in the calorimeter. The temperature rise of the water…",o:["drops to about half","stays the same","doubles"],a:0,
  e:"The heat given off by the sample goes into an almost doubled heat capacity (m₁c + K), so ΔT drops to about half."},
 {q:`Measure in the app: what specific heat do you get for aluminium?`,a:897,u:"J/(kg·K)",tol:0.06,e:`The table value is 897 J/(kg·K); 6% is accepted.`},
 {q:`Measure in the app: what molar heat capacity c·M do you get for copper?`,a:24.5,u:"J/(mol·K)",tol:0.06,e:`c·M = 385 J/(kg·K) × 0.06355 kg/mol ≈ 24.5 J/(mol·K), close to 3R = 24.9 J/(mol·K).`},
 {make(){const m1=qr(150,250,10),K=qr(35,60),T1=qr(180,230)/10,m=qr(100,300,10),Tb=qr(985,999)/10,c=[897,385,449,129][qr(0,3)],Tf=Math.round(((m1/1000*4180+K)*T1+m/1000*c*Tb)/(m1/1000*4180+K+m/1000*c)*100)/100,a=(m1/1000*4180+K)*(Tf-T1)/(m/1000*(Tb-Tf));
   return{q:`Calculate: m₁ = ${m1} g of water at T₁ = ${qf(T1)} °C, K = ${K} J/K; a ${m} g sample brought to ${qf(Tb)} °C is dropped in; T<sub>f</sub> = ${qf(Tf)} °C. What is the specific heat of the sample (c<sub>water</sub> = 4180 J/(kg·K))?`,a,u:"J/(kg·K)",tol:0.01,e:`c = (m₁c<sub>water</sub> + K)(T<sub>f</sub> − T₁)/[m(T<sub>b</sub> − T<sub>f</sub>)] = ${qf(a,3)} J/(kg·K).`};}},
 {make(){const U=qr(115,125)/10,I=qr(250,300)/100,t=qr(120,180,10),m1=qr(150,250,10),K=qr(35,60),dT=Math.round(U*I*t/(m1/1000*4180+K)*100)/100,a=U*I*t/dT-m1/1000*4180;
   return{q:`Calculate: a resistor at U = ${qf(U)} V, I = ${qf(I)} A for ${t} s heats ${m1} g of water in the calorimeter by ΔT = ${qf(dT)} K (after the drift correction). What is the water equivalent K (c<sub>water</sub> = 4180 J/(kg·K))?`,a,u:"J/K",tol:0.03,e:`K = UIt/ΔT − m₁c<sub>water</sub> = ${qf(a,3)} J/K. Notice how sensitive K is to the rounding of ΔT.`};}}
];
