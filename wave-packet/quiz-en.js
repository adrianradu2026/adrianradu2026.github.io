// Quiz questions for the wave packet and tunnelling app (English).
const QUIZ=[
 {q:"Why does a narrow wave packet spread faster than a wide one?",o:["it has a larger spread of momenta","it has more energy","it has a smaller mass"],a:0,e:"Δp ≥ ħ/(2Δx): components of different momentum move apart."},
 {q:"Why can a double barrier be completely transparent at certain energies?",o:["the waves reflected by the two barriers cancel on resonance","the barriers short-circuit each other","the electron jumps over the barriers"],a:0,e:"At the energy of a quasi-stationary state between the barriers the transmission reaches 1."},
 {q:"Predict, then check: a packet with E₀ = 0.2 eV meets a downward step (V₀ = −0.4 eV). What happens?",o:["part of it is reflected","it passes completely, like a classical particle","it is completely reflected"],a:0,e:"R = [(k₁ − k₂)/(k₁ + k₂)]² is non-zero for any abrupt change of k: here about 7 %."},
 {q:"Predict, then check: if you double the width of a thick barrier, the tunnelling probability…",o:["drops roughly to the square of its initial value","halves","stays the same"],a:0,e:"T ∝ e^(−2κa): doubling a squares the exponential factor."},
 {q:"Measure in the app: what is T(E₀) for a barrier with V₀ = 0.3 eV, a = 1 nm and E₀ = 0.2 eV? (approximately)",a:0.131,u:"",tol:0.06,e:"The formula with sinh(κa), κ = 1.62 nm⁻¹, gives T ≈ 0.13."},
 {q:"Measure in the app: what is the group velocity of an electron with E₀ = 0.2 eV (nm/fs)? (approximately)",a:0.265,u:"nm/fs",tol:0.03,e:"v = ħk₀/m = √(2E₀/m) ≈ 0.265 nm/fs, i.e. 265 km/s."},
 {make(){const E=qr(5,45)/100,k=Math.sqrt(E/0.0381),l=2*Math.PI/k;return{q:`Calculate: the de Broglie wavelength of an electron with a kinetic energy of ${qf(E,2)} eV (ħ²/2m = 0.0381 eV·nm²), in nm.`,a:l,u:"nm",tol:0.01,e:`λ = 2π/k, k = √(E/0.0381) = ${qf(k,4)} nm⁻¹; λ = ${qf(l,4)} nm.`};}},
 {make(){const V=qr(4,10)/10,E=qr(1,3)/10,a=qr(5,20)/10,ka=Math.sqrt((V-E)/0.0381),x=Math.exp(-2*ka*a);return{q:`Calculate: the factor e^(−2κa) for V₀ = ${qf(V,2)} eV, E = ${qf(E,2)} eV and a = ${qf(a,2)} nm (ħ²/2m = 0.0381 eV·nm²).`,a:x,u:"",tol:0.03,e:`κ = √((V₀ − E)/0.0381) = ${qf(ka,4)} nm⁻¹; e^(−2κa) = ${qf(x,3)}.`};}}
];
