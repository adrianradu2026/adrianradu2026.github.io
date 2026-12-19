// Quiz questions for eddy currents (English).
const QUIZ=[
 {q:"Why does a magnet fall slowly through a copper tube?",o:["the currents induced in the wall brake it (Lenz’s law)","copper attracts the magnet","the air in the tube brakes it"],a:0,e:"The changing flux induces currents whose field opposes the motion."},
 {q:"Why does the speed become constant?",o:["the braking force grows in proportion to the speed until it equals the weight","the magnet loses its magnetisation","the tube heats up"],a:0,e:"F = kv; at v = mg/k the acceleration is zero."},
 {q:"Predict, then check: a non-magnetic aluminium cylinder, through the copper tube, falls…",o:["freely, in about 0.45 s","as slowly as the magnet","even more slowly"],a:0,e:"Without a magnetic field there is no changing flux and no induced currents."},
 {q:"Predict, then check: if you cool the copper tube in liquid nitrogen, the magnet falls…",o:["much more slowly","faster","the same"],a:0,e:"The conductivity of copper grows several times, and so does k."},
 {q:"Measure in the app: with one magnet in the 16 mm copper tube with a 1.5 mm wall, what is the terminal velocity (cm/s)? (approximately)",a:6.6,u:"cm/s",tol:0.1,e:"v = 0.6 m/Δt ≈ 6–7 cm/s."},
 {q:"Measure in the app: the terminal velocity with three magnets stuck together, compared with one magnet, in the same tube, is…",o:["larger","smaller","the same"],a:0,e:"k grows more slowly than the weight: the braking comes from the regions of the poles."},
 {make(){const m=qr(8,30),t=qr(50,250)/10,v=1/t,k=m/1000*9.81/v;return{q:`Calculate: a ${m} g magnet goes through a 1 m tube in ${qf(t,3)} s at constant speed. What is the braking coefficient k (N·s/m)?`,a:k,u:"N·s/m",tol:0.02,e:`v = L/t = ${qf(v,3)} m/s; k = mg/v = ${qf(k,3)} N·s/m.`};}},
 {make(){const kc=qr(10,30)/10,kx=qr(4,25)/10,s=5.8*kx/kc;return{q:`Calculate: in the same geometry, k = ${qf(kc,2)} N·s/m for copper (σ = 5.8·10⁷ S/m) and k = ${qf(kx,2)} N·s/m for an alloy. What is σ of the alloy (in 10⁷ S/m)?`,a:s,u:"·10⁷ S/m",tol:0.02,e:`σ_X = σ_Cu·k_X/k_Cu = ${qf(s,3)}·10⁷ S/m.`};}}
];
