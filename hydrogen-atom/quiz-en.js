// Quiz questions for the hydrogen atom app (English).
const QUIZ=[
 {q:"Why do the lines of a series crowd towards a limit?",o:["the upper levels come closer together towards zero energy","the atom ionises","the photons have the same frequency"],a:0,e:"E_n ∝ −1/n²: the differences between high levels become smaller and smaller."},
 {q:"How many nodal surfaces in all does an orbital with principal quantum number n have?",o:["n − 1","n","n²"],a:0,e:"n − l − 1 radial nodes plus l angular ones."},
 {q:"Predict, then check: compared with hydrogen, the Hα line of deuterium has a wavelength…",o:["slightly shorter","slightly longer","half as long"],a:0,e:"The larger reduced mass raises the Rydberg constant by 0.027 %."},
 {q:"Predict, then check: for He⁺, the ionisation energy compared with hydrogen is…",o:["4 times larger","2 times larger","the same"],a:0,e:"E ∝ Z², and Z = 2."},
 {q:"Measure in the app: what is the wavelength of the Hβ line (4 → 2) of hydrogen, in vacuum (nm)?",a:486.27,u:"nm",tol:0.002,e:"1/λ = R_H·(1/4 − 1/16)."},
 {q:"Measure in the app: what is the most probable radius of the 2p orbital of hydrogen (in a₀)?",a:4,u:"a₀",tol:0.02,e:"For l = n − 1 the maximum of r²R² is at n²a₀ = 4a₀."},
 {make(){const nf=qr(1,3),ni=nf+qr(1,4),l=1e9/(10967758*(1/(nf*nf)-1/(ni*ni)));return{q:`Calculate: the wavelength of the ${ni} → ${nf} transition in hydrogen (R_H = 1.09678·10⁷ m⁻¹), in nm.`,a:l,u:"nm",tol:0.005,e:`1/λ = R_H·(1/${nf*nf} − 1/${ni*ni}); λ = ${qf(l,5)} nm.`};}},
 {make(){const n=qr(2,6),l=qr(0,n-1),r=(3*n*n-l*(l+1))/2;return{q:`Calculate: the mean radius of the hydrogen orbital with n = ${n} and l = ${l} (in a₀).`,a:r,u:"a₀",tol:0.01,e:`⟨r⟩ = [3n² − l(l + 1)]/2 = ${qf(r,4)} a₀.`};}}
];
