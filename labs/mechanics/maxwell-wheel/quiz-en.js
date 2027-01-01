// Quiz questions for the Maxwell wheel lab (English).
const QUIZ=[
 {q:"Why does Maxwell's wheel descend much more slowly than a body in free fall?",o:["almost all the potential energy becomes rotational energy","the threads pull it up with a force nearly equal to its weight, unrelated to the rotation","air drag brakes it strongly"],a:0,
  e:"a = g/(1 + I/(mr²)); a ratio I/(mr²) of the order of 100 means the rotational energy is a hundred times the translational one."},
 {q:"Which quantity must be measured most precisely to get a good moment of inertia?",o:["the axle radius (plus half the thread thickness)","the mass of the wheel","the starting height"],a:0,
  e:"I = mr²(g/a − 1): the relative error of I contains twice the relative error of r, and r is only a few millimetres."},
 {q:"Predict, then check: you replace the steel disc with the aluminium disc of the same size (almost three times lighter). What happens to the descent time?",o:["it stays almost the same","it drops almost threefold","it grows almost threefold"],a:0,
  e:"The acceleration depends only on the ratio I/(mr²), that is on how the mass is distributed. The aluminium disc arrives a few per cent sooner, because the steel axle is a larger part of the mass of the assembly."},
 {q:"Predict, then check: for the same wheel you use the 5 mm axle instead of the 3 mm one. The wheel descends…",o:["faster","more slowly","the same"],a:0,
  e:"The ratio I/(mr²) decreases when r increases, so the acceleration increases."},
 {q:"Measure in the app: with the steel disc and the 4 mm axle, what is the ratio of the accelerations obtained in the two ways, (half the slope of v² against h + d/2)/(twice the slope of h(t²))?",a:1,u:"",tol:0.03,
  e:"Both ways give the same acceleration: the ratio is 1 within the uncertainties."},
 {q:"Measure in the app: for one wheel, what is the ratio H₁/H₀ for H₀ = 300 mm divided by the same ratio for H₀ = 700 mm?",a:1,u:"",tol:0.05,
  e:"The fraction of energy lost does not depend on the height: the ratio is 1, with deviations of 1–3 % from one descent to the next."},
 {make(){const h=qr(30,70)/100,t=qr(25,50)/10,a=2*h/t/t;return{q:`Calculate: the wheel descends ${qf(h)} m from rest in ${qf(t)} s. What is the acceleration?`,a,u:"m/s²",tol:0.01,e:`a = 2h/t² = ${qf(a,3)} m/s².`};}},
 {make(){const m=qr(300,1100)/1000,r=qr(30,55)/10,a=qr(40,140)/1000,I=m*(r/1000)**2*(9.81/a-1);return{q:`Calculate: a wheel of mass ${qf(m)} kg descends with a = ${qf(a)} m/s² on an axle of effective radius r = ${qf(r)} mm. What is its moment of inertia, in kg·m² (g = 9.81 m/s²)?`,a:I,u:"kg·m²",tol:0.01,e:`I = mr²(g/a − 1) = ${qf(I,3)} kg·m².`};}}
];
