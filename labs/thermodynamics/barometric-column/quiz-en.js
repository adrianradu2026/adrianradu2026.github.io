// Quiz questions for the barometric distribution lab (English).
const QUIZ=[
 {q:"In thermal equilibrium, the number of particles per unit height decreases with height as…",o:["e<sup>−mgh/(kT)</sup>", "1/h", "a straight line down to zero"],a:0,
  e:"Boltzmann distribution: the probability of a state of energy mgh is proportional to e<sup>−mgh/(kT)</sup>."},
 {q:"The characteristic height H = kT/(mg) is the height…",o:["over which the density falls by a factor of e", "at which there are no more particles", "of the highest particle"],a:0,
  e:"It compares the thermal energy kT with the weight mg of a particle."},
 {q:"Predict, then check: stronger agitation (III instead of I). The beads…",o:["spread higher: H increases", "gather closer to the base", "are distributed in the same way"],a:0,
  e:"Agitation plays the role of temperature: H ∝ T."},
 {q:"Predict, then check: in the plot of ln N<sub>h</sub> against h, the points lie on…",o:["a straight line of slope −1/H", "a horizontal straight line", "a parabola with a maximum"],a:0,
  e:"N<sub>h</sub> ∝ e<sup>−h/H</sup>; the counts fluctuate, so several frames must be averaged."},
 {q:`Measure in the app: agitation II. What characteristic height H do you obtain?`,a:4.4,u:"cm",tol:0.25,e:`About 4.4 cm; it differs by up to 15% from one session to another, and the counts fluctuate (accepted within 25%).`},
 {q:`Measure in the app: what is the ratio between the characteristic heights at agitation III and at agitation I?`,a:7.2/2.6,u:"",tol:0.25,e:`About 7.2/2.6 ≈ 2.8 (accepted within 25%: average over many frames).`},
 {make(){const H=qr(25,80)/10,dh=qr(2,12),a=Math.exp(-dh/H);return{q:`Calculate: H = ${qf(H)} cm. What is the ratio between the numbers of particles in two bands of equal thickness, the second one ${dh} cm higher?`,a,u:"",tol:0.01,e:`N₂/N₁ = e<sup>−Δh/H</sup> = ${qf(a,3)}.`};}},
 {make(){const T=qr(22,30)*10,M=[28.97,28.014,31.998,4.003][qr(0,3)],a=8.31446*T/(M/1000*9.81)/1000;return{q:`Calculate: what is the scale height H = RT/(Mg) of an isothermal atmosphere of a gas with M = ${qf(M,4)} g/mol at T = ${T} K? (g = 9.81 m/s²)`,a,u:"km",tol:0.01,e:`H = RT/(Mg) = ${qf(a,3)} km.`};}}
];
