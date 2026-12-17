// Quiz questions for the electromagnetic force lab (English).
const BM=i=>0.075*1.6*Math.tanh(i/1.6);   // field of the electromagnet (T) vs its current (A), as in the app
const QUIZ=[
 {q:"The force on a straight conductor of length l carrying the current I, perpendicular to a uniform field B, is…",o:["F = BIl, perpendicular to both the conductor and the field", "F = BI/l, perpendicular to both the conductor and the field", "F = BIl, directed along the field lines"],a:0,
  e:"dF = I dl × B: the force is perpendicular to the current and to the field and reverses with the current."},
 {q:"Why do the vertical sides of the loop not affect the balance?",o:["the forces on them are horizontal, equal and opposite", "they carry no current, only the bottom side does", "the field is zero everywhere outside the gap"],a:0,
  e:"The currents in the two vertical sides are opposite, so their forces cancel; only the horizontal bottom side in the gap gives a vertical force."},
 {q:"Predict, then check: you reverse the current in the loop. The balance reading…",o:["changes by the same amount in the opposite direction", "does not change: the force depends only on the field", "doubles, because the two forces add up"],a:0,
  e:"The force reverses with the current: m − m₀ changes sign."},
 {q:"Predict, then check: the 4 cm loop with two turns, compared with the 4 cm loop with one turn, at the same current gives a force…",o:["twice as large", "the same", "four times as large"],a:0,
  e:"Each turn contributes BIl: F = nBIl."},
 {make(){const a=BM(1)*5*0.04/9.81*1000;return{q:`Measure in the app: electromagnet current 1 A, loop with l = 4 cm (one turn), I = 5.00 A. What is the change of the balance reading |m − m₀|?`,a,u:"g",tol:0.07,e:`B ≈ 67 mT, F = BIl ≈ 13 mN, |Δm| = F/g ≈ ${qf(a,3)} g (accepted within 7%: the magnet constant varies by a few per cent).`};}},
 {q:`Measure in the app: same field and current; what is the ratio of |m − m₀| for the 8 cm loop to that for the 2 cm loop?`,a:4,u:"",tol:0.05,e:`F ∝ l: the ratio is 4 (accepted within 5%).`},
 {make(){const B=qr(20,150),I=qr(5,50)/10,l=[1,2,4,8][qr(0,3)],a=B*1e-3*I*l/100*1000;return{q:`Calculate: B = ${B} mT, I = ${qf(I)} A, l = ${l} cm (one turn). What is the force?`,a,u:"mN",tol:0.01,e:`F = BIl = ${qf(a,3)} mN.`};}},
 {make(){const I=qr(10,50)/10,l=[2,4,8][qr(0,2)],dm=qr(30,300)/100,a=dm*1e-3*9.81/(I*l/100)*1000;return{q:`Calculate: a one-turn loop with l = ${l} cm carrying I = ${qf(I)} A changes the balance reading by ${qf(dm)} g. What is B? (g = 9.81 m/s²)`,a,u:"mT",tol:0.01,e:`B = Δm·g/(Il) = ${qf(a,3)} mT.`};}}
];
