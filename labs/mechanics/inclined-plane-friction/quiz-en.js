// Quiz questions for the friction on an inclined plane lab (English).
const QUIZ=[
 {q:"Why does the slipping angle not depend on the mass of the block?",o:["both the component of the weight along the plane and the maximum static friction are proportional to the mass","heavier blocks always have a larger friction coefficient","static friction does not depend on the normal force"],a:0,
  e:"mg sin θ ≤ μs mg cos θ: the mass cancels and tan θs = μs remains."},
 {q:"Why does the friction force not depend (to a good approximation) on the apparent contact area?",o:["the real contact area, made of the asperity tips, grows in proportion to the pressing force","a larger area increases the pressure","friction depends only on speed"],a:0,
  e:"A larger apparent area means lower pressure, so the asperities are flattened less: the real area stays the same for the same normal force."},
 {q:"Predict, then check: the plane angle is slightly below the slipping angle but above θk (tan θk = μk). What does the block do after a flick?",o:["it slides down faster and faster","it stops at once","it slides at constant speed"],a:0,
  e:"Once moving, only kinetic friction matters: a↓ = g(sin θ − μk cos θ) > 0 for tan θ > μk."},
 {q:"Predict, then check: the block launched upwards comes back. How does the acceleration going up compare with that coming down?",o:["larger: going up, weight and friction act in the same direction","equal, because the plane is the same","smaller, because friction helps the way up"],a:0,
  e:"a↑ = g(sin θ + μk cos θ), a↓ = g(sin θ − μk cos θ); their difference is 2μk g cos θ."},
 {q:"Measure in the app: for the wooden sole, determine μs from the slipping angle on the large face and on the narrow face (five attempts each). What is the ratio of the means μs(narrow)/μs(large)?",a:1,u:"",tol:0.06,
  e:"The ratio is 1 within the scatter: friction does not depend on the contact area."},
 {q:"Measure in the app: on a horizontal plane, with the sensor tared, pull the wooden block with no added mass and then with 500 g added. What is the ratio F_k/(mg) of the second recording divided by that of the first?",a:1,u:"",tol:0.05,
  e:"μk = F_k/(mg) does not depend on the mass: the ratio is 1 within the uncertainty."},
 {make(){const h=qr(250,520),mu=h/800;return{q:`Calculate: the block starts sliding when the column ruler reads h = ${h} mm (X = 800 mm). What is μs?`,a:mu,u:"",tol:0.01,e:`μs = tan θs = h/X = ${qf(mu,3)}.`};}},
 {make(){const h=qr(350,600),th=Math.atan(h/800),mk=qr(20,40)/100,au=9.81*(Math.sin(th)+mk*Math.cos(th)),ad=9.81*(Math.sin(th)-mk*Math.cos(th)),A=Math.round(au*100)/100,D=Math.round(ad*100)/100,r=(A-D)/(2*9.81*Math.cos(th));
   return{q:`Calculate: on the plane with tan θ = ${h}/800, the block launched upwards slows down with a↑ = ${qf(A,3)} m/s², and on the way back it speeds up with a↓ = ${qf(D,3)} m/s². What is μk (g = 9.81 m/s²)?`,a:r,u:"",tol:0.015,e:`μk = (a↑ − a↓)/(2g cos θ) = ${qf(r,3)}.`};}}
];
