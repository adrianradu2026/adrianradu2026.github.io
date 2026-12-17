// Quiz questions for the Duc de Chaulnes lab (English).
const QUIZ=[
 {q:"Seen from above, through a plate of refractive index n and thickness d, a mark under the plate appears at the depth…",o:["d/n, closer than it is", "n·d, deeper than it is", "d, since the plate is flat"],a:0,
  e:"The rays bend away from the normal when they leave the plate; traced back, they seem to come from a higher point. For rays close to the normal, d′ = d/n."},
 {q:"Why is the simple formula d′ = d/n accurate in this experiment?",o:["the microscope objective accepts only rays close to the normal, for which tan ≈ sin", "the plates are very thin, so the rays are hardly displaced inside them", "the light is monochromatic, so the refractive index has a single value"],a:0,
  e:"Only for small angles does tan i/tan r equal sin i/sin r = n; the small aperture of the objective selects exactly such rays."},
 {q:"Predict, then check: plates of the same material, 2 mm and 6 mm thick. Which gives the more precise index?",o:["the 6 mm plate", "the 2 mm plate", "they are equally precise"],a:0,
  e:"The focusing and reading uncertainty (about 0.02 mm) is the same, so its relative contribution Δd/d + Δd′/d′ is three times smaller for the thicker plate."},
 {q:"Predict, then check: crown glass and flint glass plates of the same thickness. Through which one does the mark appear higher (closer to the top surface)?",o:["flint glass", "crown glass", "the same for both"],a:0,
  e:"d′ = d/n is smaller for the larger index: flint (n ≈ 1.62) shows the mark higher than crown (n ≈ 1.52)."},
 {q:`Measure in the app: flint glass plate. What refractive index do you obtain from n = (h₃ − h₁)/(h₃ − h₂)?`,a:1.620,u:"",abs:0.03,e:`The flint used in the app has n ≈ 1.620 (accepted ±0.03, the focusing uncertainty). Average several sets of readings, with the thickest plate.`},
 {q:`Measure in the app: the water layer in the cell. What refractive index do you obtain?`,a:1.333,u:"",abs:0.03,e:`Water has n ≈ 1.333 (accepted ±0.03).`},
 {make(){const h1=qr(300,500)/100,d=qr(200,600)/100,n=1.4+qr(0,30)/100,h3=h1+d,h2=Math.round((h3-d/n)*100)/100,a=(h3-h1)/(h3-h2);return{q:`Calculate: readings h₁ = ${qf(h1)} mm (mark without the plate), h₂ = ${qf(h2)} mm (mark through the plate), h₃ = ${qf(h3)} mm (plate surface). What is the refractive index?`,a,u:"",tol:0.005,e:`n = (h₃ − h₁)/(h₃ − h₂) = ${qf(a)}.`};}},
 {make(){const d=qr(20,80)/10,n=[1.333,1.491,1.517,1.62][qr(0,3)],a=d/n;return{q:`Calculate: a plate ${qf(d)} mm thick has n = ${qf(n)}. What is its apparent thickness?`,a,u:"mm",tol:0.01,e:`d′ = d/n = ${qf(a,3)} mm.`};}}
];
