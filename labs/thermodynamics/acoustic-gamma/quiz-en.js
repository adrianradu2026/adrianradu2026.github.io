// Quiz questions for the acoustic adiabatic exponent lab (English).
const QCS=(g,M,T)=>Math.sqrt(g*8.31446*T/(M/1000));   // speed of sound (m/s), M in g/mol
const QUIZ=[
 {q:"Why does the speed of sound in a gas contain the adiabatic exponent γ?",o:["the compressions and expansions are too fast for heat exchange", "the gas is heated by the loudspeaker during the measurement", "the walls of the tube are thermally insulated from the room"],a:0,
  e:"For an ideal gas c² = γRT/M."},
 {q:"The distance between two neighbouring maxima of the level meter is…",o:["half a wavelength", "one wavelength", "a quarter of a wavelength"],a:0,
  e:"The meter shows the amplitude, so pressure antinodes of opposite phase both appear as maxima, λ/2 apart."},
 {q:"Predict, then check: you raise the frequency from 800 Hz to 1600 Hz. The maxima along the tube become…",o:["twice as close", "twice as far apart", "equally spaced as before"],a:0,
  e:"λ = c/f, and the speed of sound does not depend on the frequency."},
 {q:"Predict, then check: CO₂ instead of N₂, same frequency and temperature. The spacing of the maxima…",o:["decreases: sound is slower in CO₂", "increases: sound is faster in CO₂", "does not change: it depends only on f"],a:0,
  e:"c = √(γRT/M): CO₂ has both a larger molar mass and a smaller γ."},
 {make(){const a=QCS(1.4,28.014,300)/1000/2*100;return{q:`Measure in the app: N₂, 1000 Hz, 300 K. What is the distance between two neighbouring maxima?`,a,u:"cm",tol:0.03,e:`c = √(γRT/M) ≈ 353 m/s, so λ/2 = c/(2f) ≈ ${qf(a,4)} cm (accepted within 3%).`};}},
 {q:`Measure in the app: CO₂. What adiabatic exponent do you obtain?`,a:1.294,u:"",tol:0.04,e:`γ = M(2fd)²/(RT) ≈ 1.29 for CO₂, where d is the spacing of the maxima (accepted within 4%).`},
 {make(){const G=[[1.4,28.014,"N₂"],[1.294,44.01,"CO₂"],[1.667,39.948,"Ar"],[1.667,4.003,"He"]][qr(0,3)],T=qr(26,34)*10,a=QCS(G[0],G[1],T);return{q:`Calculate: what is the speed of sound in ${G[2]} (γ = ${qf(G[0])}, M = ${qf(G[1],5)} g/mol) at T = ${T} K? (R = 8.314 J/(mol·K))`,a,u:"m/s",tol:0.01,e:`c = √(γRT/M) = ${qf(a,4)} m/s.`};}},
 {make(){const G=[[1.4,28.014],[1.294,44.01],[1.667,39.948]][qr(0,2)],M=G[1],f=[800,1000,1250,1600][qr(0,3)],T=[280,300,320][qr(0,2)],d=Math.round(QCS(G[0],M,T)/f*5000)/100,a=M/1000*(2*f*d/100)**2/(8.31446*T);return{q:`Calculate: a gas with M = ${qf(M,5)} g/mol at T = ${T} K; at f = ${f} Hz the maxima are ${qf(d)} cm apart. What is γ?`,a,u:"",tol:0.01,e:`λ = 2d, c = λf, γ = Mc²/(RT) = ${qf(a,3)}.`};}}
];
