// Quiz questions for the electrostatic force lab (English).
const E0=8.8541878e-12,G=9.80665,MF=(r,d,U)=>E0*Math.PI*(r/100)**2*(U*1e3)**2/(2*(d/1000)**2)/G*1000;   // apparent mass in g
const QUIZ=[
 {q:"The attractive force between the plates of a parallel-plate capacitor is F = ε₀SU²/(2d²). The factor 1/2 appears because…",o:["each plate sits in the field E/2 produced by the other plate alone", "only half of the charge on each plate is free to move", "the plates are circular, not square, so the area is smaller"],a:0,
  e:"The field E = U/d between the plates is the sum of the fields of the two plates; a plate is not acted on by its own field."},
 {q:"If you double the voltage at a fixed spacing, the force…",o:["becomes four times larger", "becomes two times larger", "stays exactly the same"],a:0,
  e:"F ∝ U²: both the charge and the field are proportional to U."},
 {q:"Predict, then check: same voltage, the spacing doubled. The apparent mass increase…",o:["becomes four times smaller", "becomes two times smaller", "stays exactly the same"],a:0,
  e:"F ∝ 1/d²."},
 {q:"Predict, then check: the larger plates (8 cm instead of 6 cm radius), same U and d. The force…",o:["increases about 1.8 times", "stays the same", "increases about 1.3 times"],a:0,
  e:"F ∝ S ∝ r²: (8/6)² ≈ 1.78."},
 {make(){const a=MF(6,4,3);return{q:`Measure in the app: plates of radius 6 cm, spacing 4 mm, U = 3.0 kV. What is the increase of the balance reading m − m₀?`,a,u:"g",tol:0.07,e:`F = ε₀SU²/(2d²) ≈ 28 mN, i.e. Δm = F/g ≈ ${qf(a,3)} g (accepted within 7%: fringe fields and a small spacing error add a few per cent).`};}},
 {q:`Measure in the app: fixed plates and spacing; what is the ratio between the readings Δm at 4 kV and at 2 kV?`,a:4,u:"",tol:0.06,e:`F ∝ U², so the ratio is 4 (accepted within 6%).`},
 {make(){const r=[6,8][qr(0,1)],d=qr(2,6),U=qr(10,50)/10,a=MF(r,d,U);return{q:`Calculate: plates of radius ${r} cm, spacing ${d} mm, U = ${qf(U)} kV. What apparent mass increase does the balance show? (g = 9.807 m/s²)`,a,u:"g",tol:0.01,e:`Δm = ε₀πr²U²/(2d²g) = ${qf(a,3)} g.`};}},
 {make(){const r=[6,8][qr(0,1)],d=qr(2,6),s=E0*(1+qr(-5,5)/100)*Math.PI*(r/100)**2/(2*(d/1000)**2),a=2*s*(d/1000)**2/(Math.PI*(r/100)**2)*1e12;return{q:`Calculate: for plates of radius ${r} cm at ${d} mm, the line F versus U² has slope ${qf(s,4)} N/V². What value of ε₀ follows?`,a,u:"× 10⁻¹² F/m",tol:0.01,e:`ε₀ = 2d²·slope/S = ${qf(a,4)} × 10⁻¹² F/m.`};}}
];
