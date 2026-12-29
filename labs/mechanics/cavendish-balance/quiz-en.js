// Quiz questions for the Cavendish balance (English).
const QUIZ=[
 {q:"Why does the torsion constant of the fibre not have to be known beforehand?",o:["it follows from the period of the oscillations","it is negligible","it cancels together with the mass of the large balls"],a:0,e:"T = 2π√(I/κ), so κ = 4π²I/T²."},
 {q:"How far does the spot move when the beam turns by an angle θ?",o:["by 2Lθ","by Lθ","by Lθ/2"],a:0,e:"The reflected ray turns by twice the angle of the mirror."},
 {q:"Predict, then check: if the scale were twice as far away, ΔS would be…",o:["twice as large","the same","four times as large"],a:0,e:"ΔS = 4Lθ₀ is proportional to L."},
 {q:"Predict, then check: after the large balls are moved, the spot…",o:["performs damped oscillations about the new equilibrium","jumps straight to the new position","stays where it was"],a:0,e:"The torsion pendulum is weakly damped and has a period of minutes."},
 {make(){const a=qr(-60,60),b=a+qr(40,90),c=Math.round(b-qr(78,86)/100*(b-a)),e=(a+2*b+c)/4;return{q:`Calculate: the equilibrium from three successive turning points ${a} mm, ${b} mm and ${c} mm (in mm).`,a:e,u:"mm",abs:0.3,e:`(S₁ + 2S₂ + S₃)/4 = ${qf(e,4)} mm.`};}},
 {make(){const m=qr(10,20)/10,b=qr(45,60),F=6.674e-11*0.015*m/(b*b*1e-6)*1e10;return{q:`Calculate: the attractive force between a 15 g ball and a ${qf(m,2)} kg ball with centres ${b} mm apart (in 10⁻¹⁰ N).`,a:F,u:"·10⁻¹⁰ N",tol:0.01,e:`F = G·m·M/b² = ${qf(F,3)}·10⁻¹⁰ N.`};}},
 {q:"Measure in the app: the period of the spot’s oscillations is of the order of…",o:["8–10 minutes","10 seconds","an hour"],a:0,e:"The very thin fibre gives a period of 480–600 s."},
 {q:"Measure in the app: with the large balls in the neutral position, the equilibrium of the spot relative to those of positions I and II is…",o:["midway between them","equal to that of position I","outside them"],a:0,e:"The gravitational couple is zero in the neutral position and equal and opposite in I and II."}
];
