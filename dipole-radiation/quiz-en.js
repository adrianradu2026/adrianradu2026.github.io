// Quiz questions for the dipole radiation app (English).
const QUIZ=[
 {q:"How are the fields E and B in the wave zone of a dipole?",o:["perpendicular to each other and to the direction of propagation, in phase","parallel and in phase","perpendicular and 90° out of phase"],a:0,e:"In the wave zone E_θ = c·B_φ, in phase: a transverse wave."},
 {q:"In which direction does an oscillating electric dipole not radiate at all?",o:["along its axis","in the equatorial plane","it radiates equally in all directions"],a:0,e:"The intensity is proportional to sin²θ."},
 {q:"Predict, then check: if you move the probe from 1 λ to 2 λ, the mean radial flux multiplied by (k·r)²…",o:["stays the same","falls by a factor of 4","falls by a factor of 2"],a:0,e:"⟨S⟩ falls as 1/r², so its product with r² is constant: energy is conserved."},
 {q:"Predict, then check: going from L = 0.5 λ to L = 1 λ, the main lobe…",o:["narrows","widens","does not change"],a:0,e:"The half-power beamwidth falls from 78° to about 48°."},
 {q:"Measure in the app: what is the directivity of the antenna with L = 0.5 λ?",a:1.641,u:"",tol:0.02,e:"Half-wave dipole: D = 1.64 (2.15 dBi)."},
 {q:"Measure in the app: what is the wave impedance in the equatorial plane 0.05 λ from the dipole (in Ω)?",a:1092,u:"Ω",tol:0.03,e:"Close to an electric dipole, E/H greatly exceeds 377 Ω."},
 {make(){const L=qr(2,10),lam=qr(2,6),R=20*Math.PI**2*(L/100/lam)**2;return{q:`Calculate: the radiation resistance of a short dipole with L = ${L} cm at the wavelength λ = ${lam} m (in Ω).`,a:R,u:"Ω",tol:0.03,e:`R = 20·π²·(L/λ)² = ${qf(R,3)} Ω.`};}},
 {make(){const P=qr(10,100,10),r=qr(2,10),S=1.5*P/(4*Math.PI*(r*1000)**2)*1e9;return{q:`Calculate: the mean intensity in the equatorial plane ${r} km from a short dipole radiating ${P} W (directivity 1.5), in nW/m².`,a:S,u:"nW/m²",tol:0.03,e:`⟨S⟩ = 1.5·P/(4π·r²) = ${qf(S,3)} nW/m².`};}}
];
