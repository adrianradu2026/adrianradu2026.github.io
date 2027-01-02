// Quiz questions for the Earth's magnetic field lab (English).
const KH=Math.pow(0.8,1.5)*4e-7*Math.PI*154/0.2*1000;   // mT/A
const QUIZ=[
 {q:"With the coil axis perpendicular to the north–south direction (φ = 90°), the needle deflection α satisfies…",o:["tan α = B<sub>H</sub>/B<sub>Po</sub>", "sin α = B<sub>H</sub>/B<sub>Po</sub>", "α = B<sub>H</sub>/B<sub>Po</sub>"],a:0,
  e:"The needle sets along the resultant of two perpendicular fields: the horizontal Earth field B<sub>Po</sub> and the coil field B<sub>H</sub>."},
 {q:"The inclination θ is…",o:["the angle between the total field and the horizontal", "the angle between magnetic north and geographic north", "the deflection produced by the coils"],a:0,
  e:"B<sub>Pv</sub> = B<sub>Po</sub> tan θ and B<sub>P</sub> = B<sub>Po</sub>/cos θ; the angle between magnetic and geographic north is the declination."},
 {q:"Predict, then check: φ = 90°. When the needle is deflected by exactly 45°, the coil field is…",o:["equal to the horizontal component of the Earth’s field", "twice the horizontal component of the Earth’s field", "half of the horizontal component of the Earth’s field"],a:0,
  e:"tan 45° = 1, so B<sub>H</sub> = B<sub>Po</sub>: the current at 45° gives B<sub>Po</sub> = kI directly."},
 {q:"Predict, then check: at our latitude, the vertical component of the Earth’s field compared with the horizontal one is…",o:["larger (inclination of about 60°)", "smaller (inclination of about 30°)", "equal (inclination of 45°)"],a:0,
  e:"tan 60° ≈ 1.7: the field dips steeply into the ground, so the total field is about twice the horizontal component."},
 {q:`Measure in the app: calibrate the Helmholtz coils with the teslameter. What coil constant k do you obtain?`,a:KH,u:"mT/A",tol:0.05,e:`Theory: k = (4/5)<sup>3/2</sup>μ₀N/R ≈ ${qf(KH,3)} mT/A for N = 154 and R = 20 cm (accepted within 5%).`},
 {q:`Measure in the app: needle in the horizontal plane, φ = 90°. What horizontal component B<sub>Po</sub> of the Earth’s field do you obtain?`,a:22.8,u:"µT",abs:2,e:`Around Bucharest B<sub>Po</sub> ≈ 22.9 µT; in the app it lies between 21.8 and 23.8 µT (accepted 22.8 ± 2 µT). The slope of the graph in the app is B<sub>Po</sub> itself; if you plot tan α against I, the slope is k/B<sub>Po</sub>.`},
 {make(){const I=qr(10,80),al=qr(20,70),a=KH*I/Math.tan(al*Math.PI/180);return{q:`Calculate: with k = ${qf(KH,4)} mT/A and φ = 90°, a current of ${I} mA deflects the needle by ${al}°. What is B<sub>Po</sub>?`,a,u:"µT",tol:0.01,e:`B<sub>Po</sub> = kI/tan α = ${qf(a,3)} µT.`};}},
 {make(){const Bo=qr(180,260)/10,th=qr(50,70),a=Bo/Math.cos(th*Math.PI/180);return{q:`Calculate: horizontal component ${qf(Bo)} µT, inclination ${th}°. What is the total field?`,a,u:"µT",tol:0.01,e:`B<sub>P</sub> = B<sub>Po</sub>/cos θ = ${qf(a,3)} µT.`};}}
];
