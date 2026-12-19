// Quiz questions for the Keplerian orbits app (English).
const QUIZ=[
 {q:"What does the period of a satellite on an elliptical orbit depend on?",o:["only on the semi-major axis","on the eccentricity","on the mass of the satellite"],a:0,e:"T² = 4π²a³/(GM): neither the eccentricity nor the satellite’s mass comes in."},
 {q:"What does Kepler’s second law (the law of areas) express?",o:["conservation of angular momentum","conservation of energy","equality of action and reaction"],a:0,e:"The areal velocity is L/(2m), constant for a central force."},
 {q:"Predict, then check: starting from a circular orbit, a short impulse along the motion raises…",o:["the diametrically opposite point of the orbit","the point where the impulse was given","the whole orbit equally"],a:0,e:"The orbit passes again through the impulse point; what changes is the apogee, 180° away."},
 {q:"Predict, then check: a probe passing behind a planet (relative to the planet’s direction of motion)…",o:["gains speed relative to the Sun","loses speed relative to the Sun","does not change its speed"],a:0,e:"The relative velocity is rotated towards the planet’s direction of motion, and its sum with U grows."},
 {q:"Measure in the app: what is the period of a circular orbit at an altitude of 200 km (minutes)? (approximately)",a:88.5,u:"min",tol:0.02,e:"T = 2π√(r³/GM) with r = 6571 km: about 88 minutes."},
 {q:"Measure in the app: what is the first impulse of the Hohmann transfer from 300 km to the geostationary orbit (m/s)? (approximately)",a:2426,u:"m/s",tol:0.02,e:"Δv₁ ≈ 2.43 km/s; the second one is about 1.47 km/s."},
 {make(){const h=qr(200,2000,100),r=6371+h,v=Math.sqrt(398600.44/r);return{q:`Calculate: the speed on a circular orbit at an altitude of ${h} km (GM = 398 600 km³/s², R = 6371 km), in km/s.`,a:v,u:"km/s",tol:0.01,e:`v = √(GM/r) = ${qf(v,4)} km/s.`};}},
 {make(){const a=qr(15,300)/10,T=Math.pow(a,1.5);return{q:`Calculate: the period of a body orbiting the Sun with a semi-major axis of ${qf(a,3)} AU (in years).`,a:T,u:"years",tol:0.01,e:`T = a^(3/2) = ${qf(T,4)} years.`};}}
];
