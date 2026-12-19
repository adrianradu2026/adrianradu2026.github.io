// Quiz questions for the torsion constant lab (English).
const GM={st:79e9,br:37e9,cu:45e9,al:26e9,w:161e9},GV=9.8055,R=0.04,KW=(G,d,L)=>Math.PI*G*(d/1000)**4/(32*L/100),
 ANG=(G,d,L,m)=>2*m/1000*GV*R/KW(G,d,L)*180/Math.PI,KEYS=["st","br","cu","al","w"];
const QUIZ=[
 {q:"For a wire of diameter d and length L, the torsion constant K = πGd⁴/(32L). If you double the diameter, K…",o:["becomes 16 times larger", "doubles", "becomes 4 times larger"],a:0,
  e:"K ∝ d⁴: the outer layers of the wire are sheared the most and contribute the most; doubling d multiplies K by 2⁴ = 16. That is also why d must be measured most precisely: 4Δd/d enters the uncertainty of G."},
 {q:"The two masses act on the drum through threads pulling in opposite directions. This arrangement…",o:["produces a pure couple, with no net force on the wire", "doubles the tension in the wire and makes it stiffer", "removes the zero offset of the pointer on the dial"],a:0,
  e:"Two equal, opposite, parallel forces at the ends of a diameter form a couple: they twist the wire without pulling it sideways."},
 {q:"Predict, then check: same material and diameter, but the wire length is doubled (25 cm → 50 cm). For the same masses, the twist angle…",o:["doubles", "is halved", "does not change"],a:0,
  e:"K ∝ 1/L, so a longer wire is softer in torsion: the same torque produces twice the angle."},
 {q:"Predict, then check: you plot the torque M against the dial reading α. The line…",o:["has slope K and may not pass through the origin", "has slope K and must pass exactly through the origin", "is not a line but a parabola through the origin"],a:0,
  e:"M = K(α − α<sub>0</sub>): the slope is K, and the intercept only reflects the unknown zero offset of the pointer, which the regression removes."},
 {make(){const a=ANG(GM.st,2,50,100);return{q:`Measure in the app: steel, d = 2.0 mm, L = 50 cm, 100 g in each pan. By how many degrees does the pointer turn from its zero position (read with empty pans)?`,a,u:"°",tol:0.02,e:`K = πGd⁴/(32L) ≈ 0.248 N·m/rad and M = 2mgR ≈ 0.0784 N·m, so α = M/K ≈ ${qf(a,3)}° (accepted within 2%).`};}},
 {make(){const a=ANG(GM.br,1.5,30,50);return{q:`Measure in the app: brass, d = 1.5 mm, L = 30 cm, 50 g in each pan. By how many degrees does the pointer turn from its zero position?`,a,u:"°",tol:0.02,e:`α = 2mgR/K with K = πGd⁴/(32L), G = 37 GPa: α ≈ ${qf(a,3)}° (accepted within 2%).`};}},
 {make(){const i=qr(0,4),N=["steel", "brass", "copper", "aluminium", "tungsten"][i],d=[1,1.5,2,2.5,3][qr(0,4)],L=qr(4,20)*5,a=KW(GM[KEYS[i]],d,L)*1000;return{q:`Calculate: what is the torsion constant of a ${N} wire (G = ${GM[KEYS[i]]/1e9} GPa) with d = ${qf(d)} mm and L = ${L} cm, in 10⁻³ N·m/rad?`,a,u:"× 10⁻³ N·m/rad",tol:0.01,e:`K = πGd⁴/(32L) = ${qf(a,3)} × 10⁻³ N·m/rad.`};}},
 {make(){const d=[1,1.5,2,2.5,3][qr(0,4)],L=qr(4,20)*5,K=+KW(GM[KEYS[qr(0,4)]],d,L).toPrecision(3),a=32*K*L/100/(Math.PI*(d/1000)**4)/1e9;return{q:`Calculate: a wire with d = ${qf(d)} mm and L = ${L} cm has the measured torsion constant K = ${qf(K,3)} N·m/rad. What is the shear modulus of its material?`,a,u:"GPa",tol:0.01,e:`G = 32KL/(πd⁴) = ${qf(a,3)} GPa.`};}}
];
