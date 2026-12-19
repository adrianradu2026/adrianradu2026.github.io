// Quiz questions for Brownian motion (English).
const QUIZ=[
 {q:"How does the mean squared displacement of a Brownian particle grow with time?",o:["linearly","with the square of time","exponentially"],a:0,e:"MSD = 4Dτ in the plane."},
 {q:"Why does the line MSD(τ) not pass exactly through the origin?",o:["because of the errors in locating the particle on the image","because of gravity","because the particle has an initial velocity"],a:0,e:"The errors add a constant 4σ²."},
 {q:"Predict, then check: with 2 µm beads instead of 1 µm, in the same liquid, the slope of MSD(τ)…",o:["halves","doubles","stays the same"],a:0,e:"D ∝ 1/r."},
 {q:"Predict, then check: heating the water from 15 °C to 35 °C, the diffusion coefficient…",o:["grows much more than the ratio of the absolute temperatures","grows exactly in the ratio of the absolute temperatures","falls"],a:0,e:"The viscosity also falls, from 1.14 to 0.72 mPa·s."},
 {q:"Measure in the app: how many µm does one pixel represent with the 40× objective? (approximately)",a:0.18,u:"µm",tol:0.05,e:"The stage micrometer gives about 0.18 µm/px."},
 {q:"Measure in the app: how many times smaller is D in 40 % glycerol than in water, at 20 °C? (approximately)",a:3.7,u:"",abs:0.8,e:"D ∝ 1/η, and 40 % glycerol has η about 3.7 times larger."},
 {make(){const d=qr(5,20)/10,T=qr(15,35,5),eta=[1.138,1.002,0.890,0.797,0.719][(T-15)/5],D=1.380649e-23*(T+273.15)/(3*Math.PI*eta*1e-3*d*1e-6)*1e12;return{q:`Calculate: the diffusion coefficient (µm²/s) of a bead ${qf(d,2)} µm in diameter in water at ${T} °C (η = ${qf(eta,4)} mPa·s).`,a:D,u:"µm²/s",tol:0.02,e:`D = k_B·T/(3πηd) = ${qf(D,3)} µm²/s.`};}},
 {make(){const D=qr(20,60)/100,dt=qr(1,4)*0.5,m=4*D*dt;return{q:`Calculate: for D = ${qf(D,2)} µm²/s, what is the mean squared displacement in the plane after ${qf(dt,2)} s?`,a:m,u:"µm²",tol:0.02,e:`MSD = 4Dτ = ${qf(m,3)} µm².`};}}
];
