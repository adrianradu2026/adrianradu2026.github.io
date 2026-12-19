// Quiz questions for the angular momentum lab (English).
const QUIZ=[
 {q:"Why is angular momentum conserved when the ring falls onto the turntable, even though the friction between them slows the turntable?",o:["the friction between ring and turntable is an internal force of the system","friction produces no torque","there is no friction between turntable and ring"],a:0,
  e:"Only external torques change the total angular momentum; internal friction redistributes it between ring and turntable."},
 {q:"What happens to the kinetic energy when the ring couples?",o:["it decreases: K₂/K₁ = I₁/I₂","it stays constant","it increases, because the ring starts turning"],a:0,
  e:"With L constant, K = L²/(2I) drops as I grows."},
 {q:"Predict, then check: the masses slide from 5 cm to 25 cm. The angular velocity…",o:["decreases","increases","stays the same"],a:0,e:"The moment of inertia grows, while Iω stays constant."},
 {q:"Predict, then check: the aluminium ring and then the steel ring (same size) fall onto the same turntable. After which drop does the angular velocity fall more?",o:["after the steel ring","after the aluminium ring","the same"],a:0,e:"The steel ring has the larger moment of inertia."},
 {q:"Measure in the app: what is the mean ratio L₂/L₁ for the ring drops?",a:1,u:"",tol:0.03,e:"Angular momentum is conserved: the ratio is 1, with small deviations due to friction."},
 {q:"Measure in the app: determine I₀ with the 20 g and with the 100 g weight (same spool). What is the ratio of the two values?",a:1,u:"",tol:0.04,e:"The moment of inertia of the turntable does not depend on the weight used."},
 {make(){const I1=qr(15,25)/1000,m=qr(5,15)/10,R1=0.06,R2=0.1,I2=m*(R1*R1+R2*R2)/2,w1=qr(60,120)/10,w2=I1*w1/(I1+I2);return{q:`Calculate: a turntable with I₁ = ${qf(I1)} kg·m² spins at ${qf(w1)} rad/s; a ${qf(m)} kg ring with radii 60 and 100 mm falls onto it. At what angular velocity do they turn together?`,a:w2,u:"rad/s",tol:0.01,e:`I₂ = m(R₁² + R₂²)/2 = ${qf(I2,3)} kg·m²; ω₂ = I₁ω₁/(I₁ + I₂) = ${qf(w2,3)} rad/s.`};}},
 {make(){const m=qr(20,100)/1000,r=qr(10,15)/1000,a=qr(5,30)/10,af=-qr(3,9)/100,I=m*r*(9.81-r*a)/(a-af);return{q:`Calculate: a ${qf(m*1000)} g weight, with its thread on a spool of radius ${qf(r*1000)} mm, accelerates the turntable with α = ${qf(a)} rad/s²; after the thread comes off α_f = ${qf(af)} rad/s². What is I₀ (g = 9.81 m/s²)?`,a:I,u:"kg·m²",tol:0.01,e:`I₀ = m r(g − rα)/(α − α_f) = ${qf(I,3)} kg·m².`};}}
];
