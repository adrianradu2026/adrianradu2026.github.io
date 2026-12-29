// Quiz questions for the electromagnetic induction app (English).
const QUIZ=[
 {q:"When does an induced voltage appear in a coil?",o:["when the magnetic flux through it changes","whenever a magnet is nearby","only when a current flows through the coil"],a:0,
  e:"ε = −N dΦ/dt: what matters is the change of the flux, not its value."},
 {q:"What does Lenz’s rule say?",o:["the induced current opposes the change of flux that produced it","the induced current always increases the flux","the induced current has the direction of the magnetic field"],a:0,
  e:"It is a consequence of energy conservation."},
 {q:"Predict, then check: the magnet is at rest at the centre of the coil. The induced voltage is…",o:["zero","at its maximum","equal to NΦ"],a:0,
  e:"The flux is largest, but it does not change."},
 {q:"Predict, then check: you feed the transformer primary with a DC voltage switched on and off. In the secondary there are…",o:["pulses at switch-on and switch-off","a DC voltage proportional to N₂/N₁","nothing, ever"],a:0,
  e:"u₂ exists only while the primary current is changing."},
 {q:`Read in the app: the peak voltage of the generator with N = 100, B = 0.5 T, f = 50 Hz.`,a:31.42,u:"V",tol:0.01,e:`NBAω = 100·0.5·0.002·2π·50 = 31.4 V.`},
 {q:`Read in the app: the voltage induced in the rod on rails for B = 0.5 T and v = 1 m/s.`,a:100,u:"mV",tol:0.01,e:`ε = BLv = 0.5·0.2·1 = 0.1 V.`},
 {make(){const B=qr(1,10)/10,L=qr(10,50),v=qr(1,20),e=B*L/100*v;return{q:`Calculate: a rod ${L} cm long moves at ${v} m/s in a field of ${qf(B)} T; the rod, the velocity and the field are mutually perpendicular. What voltage is induced?`,a:e,u:"V",tol:0.01,e:`ε = BLv = ${qf(e)} V.`};}},
 {make(){const n1=qr(2,10)*100,n2=qr(1,20)*50,u=qr(1,23)*10,u2=u*n2/n1;return{q:`Calculate: an ideal transformer has ${n1} primary turns and ${n2} secondary turns. What voltage does the secondary give for ${u} V on the primary?`,a:u2,u:"V",tol:0.01,e:`U₂ = U₁·N₂/N₁ = ${qf(u2)} V.`};}}
];
