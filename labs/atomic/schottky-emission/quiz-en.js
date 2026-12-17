// Quiz questions for the thermionic emission lab (English).
const QUIZ=[
 {q:"The emission current of a heated metal grows extremely fast with temperature because…",o:["only the electrons with energy above the work function escape", "the metal expands and its surface becomes larger", "the resistance of the filament decreases on heating"],a:0,
  e:"Richardson–Dushman law: j = AT²e<sup>−W/(kT)</sup>."},
 {q:"At saturation the anode current still rises slowly with the anode voltage because…",o:["the electric field at the cathode lowers the barrier (Schottky effect)", "the cathode is heated further by the anode current", "the space charge near the cathode keeps growing"],a:0,
  e:"The barrier is lowered by ΔW = √(e³E/(4πε₀)), so ln I grows linearly with √U; extrapolation to zero field gives the true emission current."},
 {q:"Predict, then check: thoriated tungsten instead of pure tungsten. The same emission current is obtained…",o:["at a much lower temperature", "at a higher temperature", "at the same temperature"],a:0,
  e:"The thorium layer lowers the work function from about 4.5 eV to about 2.6 eV."},
 {q:"Predict, then check: in the plot of ln(I/T²) against 1/T, the points lie on…",o:["a straight line of slope −W/k", "a straight line of slope +W/k", "a parabola"],a:0,
  e:"ln(I/T²) = ln(AS) − W/(kT): the slope of the Richardson line gives the work function."},
 {q:`Measure in the app: pure tungsten cathode. What work function do you obtain from the Richardson line?`,a:4.52,u:"eV",tol:0.07,e:`W ≈ 4.5 eV for tungsten (accepted within 7%).`},
 {q:`Measure in the app: thoriated tungsten cathode. What work function do you obtain?`,a:2.63,u:"eV",tol:0.08,e:`W ≈ 2.6 eV (accepted within 8%).`},
 {make(){const W=qr(25,50)/10,T1=qr(15,22)*100,T2=T1+qr(1,3)*100,a=(T2/T1)**2*Math.exp(-W/8.617333e-5*(1/T2-1/T1));return{q:`Calculate: W = ${qf(W)} eV. By what factor does the emission current increase when the temperature rises from ${T1} K to ${T2} K? (k = 8.617 × 10⁻⁵ eV/K)`,a,u:"",tol:0.02,e:`I₂/I₁ = (T₂/T₁)²·e<sup>−(W/k)(1/T₂ − 1/T₁)</sup> = ${qf(a,3)}.`};}},
 {make(){const E=qr(2,90)/10,a=3.7947e-5*Math.sqrt(E*1e6)*1000;return{q:`Calculate: by how much does a field of ${qf(E)} × 10⁶ V/m at the cathode lower the barrier? (ΔW = 3.795 × 10⁻⁵ eV·√(E in V/m))`,a,u:"meV",tol:0.01,e:`ΔW = ${qf(a,3)} meV.`};}}
];
