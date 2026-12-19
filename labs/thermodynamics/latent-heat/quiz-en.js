// Quiz questions for the latent heat lab (English).
const QUIZ=[
 {q:"While melting, ice takes up heat but its temperature stays at 0 °C. Where does the energy go?",o:["into breaking the bonds between molecules (the potential energy rises)","into raising the mean speed of the molecules","it is entirely lost to the surroundings"],a:0,
  e:"Temperature measures the mean kinetic energy; during a phase change the potential energy of interaction rises."},
 {q:"Why is the heat of vaporisation of water much larger than the heat of melting?",o:["in vaporisation the molecules separate completely and the vapour does work against the atmosphere","because water boils at a higher temperature than it melts","because vapour has a higher specific heat than ice"],a:0,
  e:"Melting breaks only part of the hydrogen bonds; vaporisation breaks all of them, plus the pΔV work."},
 {q:"Predict, then check: same warm water, twice as much ice. The final temperature…",o:["drops more, almost twice as much","drops by the same amount","drops less"],a:0,
  e:"The ice absorbs the heat of melting plus the heat to warm the resulting water; doubling its mass almost doubles the drop, as long as there is enough heat to melt it."},
 {q:"Predict, then check: you switch the kettle to a setting with twice the power. The evaporation rate…",o:["increases by more than a factor of two","increases exactly twofold","stays the same, the water still boils at 100 °C"],a:0,
  e:"r = (P − P<sub>l</sub>)/λ<sub>v</sub>: the losses stay the same, so the part used for evaporation grows more than twofold."},
 {q:`Measure in the app: what latent heat of melting do you get?`,a:334,u:"kJ/kg",tol:0.05,e:`The table value is 334 kJ/kg; 5% is accepted.`},
 {q:`Measure in the app: what latent heat of vaporisation do you get from the line r(P)?`,a:2257,u:"kJ/kg",tol:0.05,e:`λ<sub>v</sub> = 1/slope ≈ 2257 kJ/kg at 100 °C; 5% is accepted.`},
 {make(){const m1=qr(150,250,10),K=qr(35,60),T1=qr(340,420)/10,mg=qr(20,45),Tf=Math.round(((m1/1000*4180+K)*T1-mg/1000*334000)/(m1/1000*4180+K+mg/1000*4180)*100)/100,a=((m1/1000*4180+K)*(T1-Tf)-mg/1000*4180*Tf)/(mg/1000)/1000;
   return{q:`Calculate: ${m1} g of water at T₁ = ${qf(T1)} °C, calorimeter with K = ${K} J/K; ${mg} g of ice at 0 °C is added; T<sub>f</sub> = ${qf(Tf)} °C. What is the latent heat of melting (c = 4180 J/(kg·K))?`,a,u:"kJ/kg",tol:0.01,e:`λ<sub>m</sub> = [(m₁c + K)(T₁ − T<sub>f</sub>) − m<sub>i</sub>cT<sub>f</sub>]/m<sub>i</sub> = ${qf(a,3)} kJ/kg.`};}},
 {make(){const P1=qr(30,45)*10,P2=P1+qr(20,35)*10,Pl=qr(30,60),r1=Math.round((P1-Pl)/2257*10000)/10000,r2=Math.round((P2-Pl)/2257*10000)/10000,a=(P2-P1)/(r2-r1);
   return{q:`Calculate: at P₁ = ${P1} W water evaporates at r₁ = ${qf(r1)} g/s, and at P₂ = ${P2} W at r₂ = ${qf(r2)} g/s. What is the latent heat of vaporisation?`,a,u:"kJ/kg",tol:0.02,e:`λ<sub>v</sub> = (P₂ − P₁)/(r₂ − r₁) = ${qf(a,3)} J/g = ${qf(a,3)} kJ/kg; the losses cancel in the difference.`};}}
];
