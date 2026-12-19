// Quiz questions for coupled pendulums (English).
const QUIZ=[
 {q:"Why does the period of the in-phase mode not depend on the spring?",o:["the spring is not deformed","the spring is too weak","the pendulums are heavy"],a:0,e:"The pendulums move alike, so the distance between the attachment points stays constant."},
 {q:"What happens to the energy exchange if the pendulums are not identical?",o:["it is no longer complete","it becomes faster and complete","it disappears altogether"],a:0,e:"The modes no longer have equal amplitudes in each pendulum, so the first pendulum never stops completely."},
 {q:"Predict, then check: if you move the spring farther from the pivots, the beat period…",o:["decreases","increases","stays the same"],a:0,e:"The coupling κ grows as a², so ω₂ − ω₁ grows."},
 {q:"Predict, then check: compared with T₁, the period of the antiphase mode is…",o:["shorter","longer","equal"],a:0,e:"The spring adds a restoring torque: ω₂ > ω₁."},
 {make(){const a=qr(170,200)/100,b=a-qr(4,20)/100,t=a*b/(a-b);return{q:`Calculate: the beat period for T₁ = ${qf(a,3)} s and T₂ = ${qf(b,3)} s (in s).`,a:t,u:"s",tol:0.01,e:`T_b = T₁·T₂/(T₁ − T₂) = ${qf(t,3)} s.`};}},
 {make(){const a=qr(170,200)/100,b=a-qr(4,20)/100,K=(a*a-b*b)/(a*a+b*b);return{q:`Calculate: the degree of coupling for T₁ = ${qf(a,3)} s and T₂ = ${qf(b,3)} s.`,a:K,u:"",tol:0.02,e:`K = (T₁² − T₂²)/(T₁² + T₂²) = ${qf(K,3)}.`};}},
 {q:"Measure in the app: when only the first pendulum is started, at the moment it stands still the second one…",o:["swings with maximum amplitude","is also at rest","swings with half the amplitude"],a:0,e:"The energy has passed completely to the second pendulum."},
 {q:"Measure in the app: the period T₁ of the pendulums is about…",o:["1.8–2.0 s","0.5 s","5 s"],a:0,e:"The length is between 0.82 and 0.96 m, so T₁ = 2π√(l/g) ≈ 1.8–2.0 s."}
];
