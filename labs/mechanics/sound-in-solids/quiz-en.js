// Quiz questions for the speed of sound in solids lab (English).
const QUIZ=[
 {q:"Where does the powder gather in the Kundt tube?",o:["at the displacement nodes of the standing wave in air","at the displacement antinodes","evenly along the tube"],a:0,e:"At the antinodes the air vibrates strongly and throws the powder out; it settles where the air stays still."},
 {q:"Why do steel and aluminium have almost equal speeds of sound?",o:["the ratio E/ρ is almost the same","they have the same density","they have the same elastic modulus"],a:0,e:"v = √(E/ρ); steel has both E and ρ almost three times larger."},
 {q:"Predict, then check: you clamp the rod at L/4 and 3L/4 instead of the middle. The distance between heaps…",o:["halves","doubles","stays the same"],a:0,e:"The frequency doubles (second harmonic), so λ in air halves."},
 {q:"Predict, then check: you use the 1500 mm rod instead of the 1000 mm one, clamped at the middle. The distance between heaps…",o:["grows 1.5 times","drops 1.5 times","stays the same"],a:0,e:"f = v/(2L) decreases, so λ_air = v_air/f grows in proportion to L."},
 {q:"Measure in the app: what is the ratio of the speed of sound in steel to that in copper?",a:1.37,u:"",tol:0.05,e:"About 5150/3750 ≈ 1.37."},
 {q:"Measure in the app: what is the ratio of the speeds obtained for the same rod by the two methods (Kundt over time of flight)?",a:1,u:"",tol:0.02,e:"The methods measure the same speed: the ratio is 1."},
 {make(){const t=qr(18,26),L=qr(10,15)/10,d=qr(60,100),v=331.3*Math.sqrt(1+t/273.15)*L/(d/1000);return{q:`Calculate: at ${t} °C, the ${qf(L)} m rod clamped at the middle produces heaps ${d} mm apart in the Kundt tube. What is the speed of sound in the rod?`,a:v,u:"m/s",tol:0.01,e:`v = v_air·L/d, with v_air = 331.3√(1 + t/273.15); v = ${qf(v,4)} m/s.`};}},
 {make(){const rho=qr(26,90)*100,v=qr(34,55)*100,E=rho*v*v/1e9;return{q:`Calculate: a material of density ${rho} kg/m³ carries sound at ${v} m/s. What is its Young modulus?`,a:E,u:"GPa",tol:0.01,e:`E = ρv² = ${qf(E,3)} GPa.`};}}
];
