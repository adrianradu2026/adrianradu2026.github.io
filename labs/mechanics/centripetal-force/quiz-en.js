// Quiz questions for centripetal force (English).
const QUIZ=[
 {q:"Which real force plays the role of centripetal force for the cart?",o:["the tension in the string","the centrifugal force","its weight"],a:0,e:"The string pulls the cart towards the axis; the centrifugal force exists only in the rotating frame."},
 {q:"The arm looks stopped at 1.5 Hz, and at 3 Hz it still looks stopped with a single image. At 6 Hz two images appear. What is the rotation frequency?",o:["3 Hz","1.5 Hz","6 Hz"],a:0,e:"The frequency sought is the highest one at which a single image is seen."},
 {q:"Predict, then check: if you double the rotation frequency, the force in the string…",o:["becomes 4 times larger","doubles","stays the same"],a:0,e:"F is proportional to f²."},
 {q:"Predict, then check: if you double the launch speed of the ball, the angle of the track at the rim…",o:["halves","doubles","does not change"],a:0,e:"φ = ωR/v₀: the ball reaches the rim sooner and the disc turns less meanwhile."},
 {make(){const m=qr(1,5)*50,r=qr(10,24),f=qr(10,25)/10,F=m/1000*4*Math.PI*Math.PI*r/100*f*f;return{q:`Calculate: the centripetal force for m = ${m} g, r = ${r} cm and f = ${qf(f,2)} Hz (in N).`,a:F,u:"N",tol:0.01,e:`F = 4π²·m·r·f² = ${qf(F,3)} N.`};}},
 {make(){const w=qr(5,30)/10,v=qr(4,10)/10,p=w*0.2/v*180/Math.PI;return{q:`Calculate: the angle of the track at the rim of a disc with R = 20 cm, for ω = ${qf(w,2)} rad/s and v₀ = ${qf(v,2)} m/s (in degrees).`,a:p,u:"°",tol:0.01,e:`φ = ωR/v₀ = ${qf(p,3)}°.`};}},
 {q:"Measure in the app: with the motor off, does the force sensor read exactly zero?",o:["no, it has a small zero error","yes","it reads the weight of the cart"],a:0,e:"The zero error shows up as the intercept of the line F(m·r·f²)."},
 {q:"Measure in the app: in experiment B, which way does the track curve if the disc rotates anticlockwise?",o:["clockwise relative to the launch radius","anticlockwise","it stays straight"],a:0,e:"The ball moves straight while the disc runs away under it anticlockwise."}
];
