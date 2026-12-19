// Quiz questions for rolling down an incline (English).
const QUIZ=[
 {q:"What does the acceleration of a body rolling without slipping down an incline depend on?",o:["the angle and the ratio I/(mr²)","the mass of the body","the radius of the body"],a:0,e:"a = g·sin θ/(1 + β), with β = I/(mr²); mass and radius cancel."},
 {q:"How much work does static friction do in rolling without slipping?",o:["zero","negative, equal to the rotational energy","positive"],a:0,e:"The contact point does not move relative to the incline; friction only shares the energy between translation and rotation."},
 {q:"Predict, then check: which reaches the gate first, from the same height?",o:["the solid sphere","the solid cylinder","the thin tube"],a:0,e:"The solid sphere has the smallest β (0.4), hence the largest acceleration."},
 {q:"Predict, then check: on a steep incline, which body starts sliding first?",o:["the thin tube","the solid sphere","all at the same angle"],a:0,e:"tan θ_c = μ(1 + β)/β is smallest for large β."},
 {make(){const h=qr(4,15)*10,b=[0.4,0.5,2/3,1][qr(0,3)],a=9.81*h/1000/(1+b);return{q:`Calculate: the acceleration of a body with I/(mr²) = ${qf(b,3)} on an incline with h = ${h} mm and L = 1000 mm, without rolling resistance (m/s²).`,a,u:"m/s²",tol:0.01,e:`a = g·(h/L)/(1 + β) = ${qf(a,3)} m/s².`};}},
 {make(){const s=qr(40,100),t=qr(90,220)/100,a=2*s/100/(t*t);return{q:`Calculate: the acceleration if a body starting from rest covers ${s} cm in ${qf(t,3)} s (m/s²).`,a,u:"m/s²",tol:0.01,e:`a = 2s/t² = ${qf(a,3)} m/s².`};}},
 {q:"Measure in the app: how long does the solid cylinder take over 80 cm at h = 100 mm (s)? (approximately)",a:1.58,u:"s",tol:0.03,e:"a ≈ 0.64 m/s², so t = √(2s/a) ≈ 1.58 s."},
 {q:"Measure in the app: at h = 100 mm, the ratio of the thin tube’s time to the solid sphere’s time over the same distance is about…",a:1.19,u:"",tol:0.03,e:"t ∝ 1/√a, with a = g·sin θ/(1 + β) minus a small rolling resistance; with β ≈ 0.96 for the real thin-walled tube and 0.4 for the sphere, the ratio is about 1.19."}
];
