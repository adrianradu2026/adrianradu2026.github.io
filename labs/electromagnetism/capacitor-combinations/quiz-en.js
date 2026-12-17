// Quiz questions for the capacitor combinations lab (English).
const QUIZ=[
 {q:"Two capacitors in series. The equivalent capacitance is…",o:["smaller than the smaller of the two", "larger than the larger of the two", "the sum of the two"],a:0,
  e:"1/C<sub>s</sub> = 1/C₁ + 1/C₂: the same charge sits on both, while the voltages add."},
 {q:"The maximum deflection of a ballistic galvanometer is proportional to…",o:["the total charge that passes during the short discharge", "the current at the very end of the discharge", "the square of the voltage of the capacitor"],a:0,
  e:"The short current pulse gives the coil an angular impulse proportional to ∫I dt = q; only after that does the needle swing."},
 {q:"Predict, then check: same capacitor, you double the charging voltage. The deflection…",o:["doubles", "becomes four times larger", "stays the same"],a:0,
  e:"q = CU, and x ∝ q."},
 {q:"Predict, then check: C₁ and C₂ in parallel, compared with C₁ alone, at the same voltage, give a deflection…",o:["larger", "smaller", "equal"],a:0,
  e:"C<sub>p</sub> = C₁ + C₂, so more charge is stored and released."},
 {q:`Measure in the app: calibrate with the 1 µF standard, then measure C₁ and C₂ in parallel (same voltage). What capacitance do you obtain?`,a:1.15,u:"µF",tol:0.05,e:`C<sub>p</sub> = C₁ + C₂ ≈ 0.47 + 0.68 = 1.15 µF (accepted within 5%: the real values differ by a few per cent from the nominal ones).`},
 {q:`Measure in the app: C₁ and C₂ in series. What capacitance do you obtain?`,a:0.47*0.68/1.15,u:"µF",tol:0.05,e:`C<sub>s</sub> = C₁C₂/(C₁ + C₂) ≈ 0.278 µF (accepted within 5%).`},
 {make(){const c1=qr(10,100)/100,c2=qr(10,100)/100,a=c1*c2/(c1+c2);return{q:`Calculate: what is the series combination of C₁ = ${qf(c1)} µF and C₂ = ${qf(c2)} µF?`,a,u:"µF",tol:0.01,e:`C<sub>s</sub> = C₁C₂/(C₁ + C₂) = ${qf(a,3)} µF.`};}},
 {make(){const x0=qr(20,90),U0=qr(1,10),x=qr(10,95),U=qr(1,10),a=x*U0/(x0*U);return{q:`Calculate: the 1 µF standard charged to ${U0} V gives a deflection of ${x0} div; an unknown capacitor charged to ${U} V gives ${x} div. What is its capacitance?`,a,u:"µF",tol:0.01,e:`k = (1 µF × ${U0} V)/${x0} div; C<sub>x</sub> = kx/U = ${qf(a,3)} µF.`};}}
];
