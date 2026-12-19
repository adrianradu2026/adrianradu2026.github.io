// Quiz questions for the Fresnel diffraction lab (English).
const BZ=(n,lam,r,a)=>1/(n*lam/(r*r)-1/a)*100;   // cm
const QUIZ=[
 {q:"Seen from a point P on the axis, the aperture contains an odd number of Fresnel zones. The centre of the pattern is…",o:["bright", "dark", "exactly as bright as without the screen"],a:0,
  e:"Neighbouring zones send waves in antiphase that almost cancel in pairs; with an odd number one zone remains uncompensated, and the centre is bright. With an even number it is dark."},
 {q:"The radius of Fresnel zone k grows as…",o:["√k", "k", "k²"],a:0,
  e:"r<sub>k</sub> = √(kλab/(a + b)): the zones become narrower outward, but their areas are practically equal."},
 {q:"Predict, then check: you bring the microscope closer to the aperture (b decreases). The number of zones…",o:["increases, and the centre alternates between bright and dark", "decreases, and the centre alternates between bright and dark", "stays the same, and the centre stays bright"],a:0,
  e:"n = (ρ²/λ)(1/a + 1/b) grows as b decreases; each time n passes an integer the centre switches between a maximum (odd) and a minimum (even)."},
 {q:"Predict, then check: same laser and positions, but a larger aperture (ρ from 0.3 to 0.75 mm). The number of zones…",o:["grows about 6 times", "grows about 2.5 times", "does not change at all"],a:0,
  e:"n ∝ ρ²: (0.75/0.3)² = 6.25."},
 {make(){const a=BZ(2,632.8e-9,0.5e-3,0.5);return{q:`Measure in the app: He-Ne laser, ρ = 0.50 mm, a = 0.5 m. At what distance b from the aperture is the centre darkest for n = 2 (coming from far away)?`,a,u:"cm",tol:0.02,e:`1/b = nλ/ρ² − 1/a, so b ≈ ${qf(a,4)} cm (accepted within 2%).`};}},
 {make(){const a=BZ(3,632.8e-9,0.5e-3,0.5);return{q:`Measure in the app: same setup (He-Ne, ρ = 0.50 mm, a = 0.5 m). At what distance b is the centre brightest for n = 3?`,a,u:"cm",tol:0.02,e:`b = 1/(3λ/ρ² − 1/a) ≈ ${qf(a,4)} cm (accepted within 2%).`};}},
 {make(){const r=[0.3,0.5,0.75][qr(0,2)],a0=[0.3,0.5,1][qr(0,2)],b=qr(5,60)/100,a=(r*1e-3)**2/632.8e-9*(1/a0+1/b);return{q:`Calculate: He-Ne laser (632.8 nm), aperture radius ρ = ${qf(r)} mm, a = ${qf(a0)} m, b = ${qf(b*100)} cm. How many Fresnel zones does the aperture contain?`,a,u:"",tol:0.01,e:`n = (ρ²/λ)(1/a + 1/b) = ${qf(a,3)}.`};}},
 {make(){const r=[0.3,0.5,0.75][qr(0,2)],s=qr(50,400)/1000,a=(r*1e-3)**2/s*1e9;return{q:`Calculate: for an aperture of radius ρ = ${qf(r)} mm, the line n versus 1/b has slope ${qf(s,3)} m. What is the wavelength?`,a,u:"nm",tol:0.01,e:`λ = ρ²/slope = ${qf(a,4)} nm.`};}}
];
