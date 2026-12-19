// Quiz questions for the real voltage source (English).
const QUIZ=[
 {q:"What does the slope of the line U(I) of a real source represent?",o:["the internal resistance, with its sign changed","the electromotive force","the load resistance"],a:0,e:"U = E − rI."},
 {q:"For which load resistance does the source give maximum power?",o:["R = r","R = 0","very large R"],a:0,e:"P_max = E²/(4r) at R = r."},
 {q:"Predict, then check: for the lead-acid cell, the connection with the voltmeter after the ammeter gives an internal resistance…",o:["much larger than the true one","equal to the true one","negative"],a:0,e:"It measures r + R_A, and R_A is larger than r."},
 {q:"Predict, then check: a discharged cell, with K open, shows a voltage…",o:["almost normal","almost zero","twice as large"],a:0,e:"E drops a little; r grows a lot."},
 {q:"Measure in the app: approximately what is the efficiency of the source when the power in the rheostat is maximum?",a:50,u:"%",abs:5,e:"At R = r, η = R/(R + r) = 50 %."},
 {q:"Measure in the app: how many times larger is the internal resistance of the discharged alkaline cell than that of the new one? (approximately)",a:7,u:"",abs:2.5,e:"About 1.1 Ω versus 0.16 Ω."},
 {make(){const E=qr(140,160)/100,r=qr(5,40)/100,R=qr(2,10),I=E/(R+r),U=I*R;return{q:`Calculate: a source with E = ${qf(E,3)} V and r = ${qf(r,2)} Ω feeds a ${R} Ω resistor. What is the terminal voltage?`,a:U,u:"V",tol:0.01,e:`U = E·R/(R + r) = ${qf(U,4)} V.`};}},
 {make(){const E=qr(15,60)/10,r=qr(1,8),P=E*E/(4*r);return{q:`Calculate: the maximum power a source with E = ${qf(E,2)} V and r = ${r} Ω can deliver to a load.`,a:P,u:"W",tol:0.02,e:`P_max = E²/(4r) = ${qf(P,3)} W.`};}}
];
