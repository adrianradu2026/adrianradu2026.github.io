// Quiz questions for the transformer lab (English).
const QUIZ=[
 {q:"Why does a transformer with a closed core have U₂/U₁ ≈ N₂/N₁?",o:["the alternating flux in the core induces the same voltage in every turn of both coils","the current is the same in both coils","the resistance of each coil is proportional to its number of turns"],a:0,
  e:"Every turn gets −dΦ/dt, and the flux is practically common to both coils."},
 {q:"What sets the peak flux density in the core of a transformer fed at a given voltage?",o:["the voltage per turn of the primary, U₁/N₁","the secondary current","the load resistance"],a:0,
  e:"B_m = √2·U₁/(ωN₁A): the flux is imposed by the applied voltage."},
 {q:"Predict, then check: you rest the yoke on two sheets of paper (air gap). The magnetising current…",o:["increases a lot","stays practically the same","decreases"],a:0,
  e:"The air gap increases the reluctance of the magnetic circuit, so the primary inductance drops."},
 {q:"Predict, then check: you load the secondary with smaller and smaller resistances. The primary current…",o:["increases, by roughly (N₂/N₁)·I₂","stays equal to the magnetising current","decreases, because the flux gets smaller"],a:0,
  e:"The primary cancels the magnetomotive force of the secondary: N₁ΔI₁ = N₂I₂."},
 {q:`Measure in the app: with coils 300/600, the yoke closed, U₁ = 10 V and the secondary open, what does V₂ read?`,a:19.9,u:"V",tol:0.04,e:`U₂ ≈ U₁·N₂/N₁ = 20 V, slightly less because of the voltage drop in the primary and the leakage.`},
 {q:`Measure in the app: with coils 300/150, the yoke closed, U₁ = 24 V and the secondary open, what power does the wattmeter read?`,a:0.8,u:"W",tol:0.2,e:`At no load the wattmeter measures practically only the iron losses, about 0.8 W at a flux density of about 0.9 T.`},
 {make(){const N=qr(2,12)*50,U=qr(6,24),f=50,A=qr(2,6),B=Math.SQRT2*U/(2*Math.PI*f*N*A*1e-4);return{q:`Calculate: a ${N}-turn primary is fed at ${U} V, 50 Hz; the core cross-section is ${A} cm². What is the peak flux density in the core?`,a:B,u:"T",tol:0.01,e:`B_m = √2·U/(2πfNA) = ${qf(B,3)} T.`};}},
 {make(){const U2=qr(80,240)/10,I2=qr(5,40)/10,P1=U2*I2/(qr(80,95)/100),e=100*U2*I2/P1;return{q:`Calculate: the secondary gives ${qf(U2)} V and ${qf(I2)} A into a resistive load, and the wattmeter in the primary reads ${qf(P1,3)} W. What is the efficiency?`,a:e,u:"%",tol:0.01,e:`η = U₂I₂/P₁ = ${qf(e,3)} %.`};}}
];
