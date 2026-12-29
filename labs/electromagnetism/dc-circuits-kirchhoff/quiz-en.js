// Quiz questions for the Kirchhoff's laws lab (English).
const QUIZ=[
 {q:"Kirchhoff's first law (the currents at a node add up to zero) expresses…",o:["conservation of electric charge","conservation of energy","Ohm's law for a node"],a:0,
  e:"In steady state charge does not pile up at a node: what flows in flows out."},
 {q:"A current calculated from Kirchhoff's laws comes out negative. What does it mean?",o:["its actual direction is opposite to the one chosen on the diagram","the circuit does not obey Kirchhoff's laws","the ammeter was connected wrongly"],a:0,
  e:"The directions are chosen arbitrarily at the start; the sign of the result gives the actual direction."},
 {q:"Predict, then check: with both sources on, initially in the same sense, you reverse the polarity of E₂. The current I₃ through R₃…",o:["decreases (it may even change sense)","increases","stays the same, R₃ is not in the branch of E₂"],a:0,
  e:"By superposition, the contribution of E₂ to I₃ changes sign."},
 {q:"Predict, then check: with the load R<sub>L</sub> and a positive E<sub>Th</sub>, you increase R<sub>L</sub>. The load voltage…",o:["rises towards E<sub>Th</sub>","falls towards zero","stays constant"],a:0,
  e:"U = E<sub>Th</sub>·R<sub>L</sub>/(R<sub>L</sub> + R<sub>Th</sub>), which tends to E<sub>Th</sub> in open circuit."},
 {q:`Measure in the app: what resistance R<sub>Th</sub> of the equivalent source do you get from the line U(I)?`,a:68.8,u:"Ω",tol:0.05,e:`R<sub>Th</sub> = R₁R₂/(R₁ + R₂) ≈ 100·220/320 ≈ 69 Ω, with the spread set by the resistor tolerance.`},
 {q:`Measure in the app: with E₁ = 9 V and E₂ = 5 V (same sense), what current I₃ do you measure?`,a:35.4,u:"mA",tol:0.05,e:`I₃ = (E₁/R₁ + E₂/R₂)/(1/R₁ + 1/R₂ + 1/R₃) / R₃ ≈ 35 mA.`},
 {make(){const E1=qr(4,12),E2=qr(2,10),R1=qr(5,15)*10,R2=qr(10,30)*10,R3=qr(5,20)*10,VA=(E1/R1+E2/R2)/(1/R1+1/R2+1/R3),a=VA/R3*1000;return{q:`Calculate: E₁ = ${E1} V with R₁ = ${R1} Ω, E₂ = ${E2} V with R₂ = ${R2} Ω (same sense), R₃ = ${R3} Ω in the third branch. What is I₃?`,a,u:"mA",tol:0.01,e:`Node potential: V = (E₁/R₁ + E₂/R₂)/(1/R₁ + 1/R₂ + 1/R₃) = ${qf(VA,4)} V, so I₃ = V/R₃ = ${qf(a,4)} mA.`};}},
 {make(){const E=qr(30,90)/10,R=qr(20,150),RL=qr(20,200),a=E*E*RL/((RL+R)**2)*1000;return{q:`Calculate: an equivalent source with E<sub>Th</sub> = ${qf(E)} V and R<sub>Th</sub> = ${R} Ω feeds a ${RL} Ω load. What power does the load receive?`,a,u:"mW",tol:0.01,e:`P = E²R<sub>L</sub>/(R<sub>L</sub> + R<sub>Th</sub>)² = ${qf(a,4)} mW (largest for R<sub>L</sub> = R<sub>Th</sub>).`};}}
];
