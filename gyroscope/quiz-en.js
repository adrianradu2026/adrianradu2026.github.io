// Quiz questions for the spinning top and gyroscope app (English).
const QUIZ=[
 {q:"Why does a fast-spinning top not fall under gravity?",o:["the torque of gravity turns the angular momentum instead of increasing it in the direction of the fall","centrifugal force keeps it upright","it weighs less when spinning"],a:0,e:"dL/dt = M is perpendicular to L, so L only changes direction: precession."},
 {q:"About which principal axis is the free rotation of a body unstable?",o:["the axis of intermediate moment of inertia","the axis of largest moment of inertia","the axis of smallest moment of inertia"],a:0,e:"Perturbations grow exponentially only for the intermediate axis."},
 {q:"Predict, then check: if you double the spin of the top, the precession rate…",o:["is halved","doubles","does not change"],a:0,e:"Ω = m·g·l/(I₃·ω₃)."},
 {q:"Predict, then check: for a free disc (I₃/I₁ = 2) the space cone lies…",o:["inside the body cone","outside the body cone","it does not exist"],a:0,e:"For oblate bodies the body cone encloses the space cone."},
 {q:"Measure in the app: what is the fast-top precession at 20 rev/s (in rad/s)?",a:4.337,u:"rad/s",tol:0.02,e:"Ω = m·g·l/(I₃·ω₃) = 0.02453/(4.5·10⁻⁵·125.7)."},
 {q:"Measure in the app: for the free body with I₃/I₁ = 2, angle 15° and 1 rev/s, what is the precession of ω in the body frame (in rad/s)?",a:6.069,u:"rad/s",tol:0.02,e:"Ω_b = (I₃/I₁ − 1)·ω·cos 15°."},
 {make(){const f=qr(20,100),w=2*Math.PI*f,O=0.1*9.81*0.025/(4.5e-5*w);return{q:`Calculate: the precession rate of a top with m·g·l = 0.02453 N·m and I₃ = 4.5·10⁻⁵ kg·m² spinning at ${f} rev/s (in rad/s).`,a:O,u:"rad/s",tol:0.02,e:`Ω = m·g·l/(I₃·ω₃) = ${qf(O,3)} rad/s.`};}},
 {make(){const k=qr(12,20)/10,w3=qr(5,20),O=(k-1)*w3;return{q:`Calculate: the precession of ω in the body frame for I₃/I₁ = ${qf(k,2)} and ω₃ = ${w3} rad/s (in rad/s).`,a:O,u:"rad/s",tol:0.02,e:`Ω_b = (I₃/I₁ − 1)·ω₃ = ${qf(O,3)} rad/s.`};}}
];
