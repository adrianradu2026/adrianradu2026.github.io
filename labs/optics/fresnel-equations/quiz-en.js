// Quiz questions for the Fresnel equations lab (English).
const QUIZ=[
 {q:"At the Brewster angle, the reflected light is…",o:["completely s-polarised, since R<sub>p</sub> = 0", "completely p-polarised, since R<sub>s</sub> = 0", "unpolarised, since R<sub>p</sub> = R<sub>s</sub>"],a:0,
  e:"For p polarisation the reflectance vanishes at i<sub>B</sub>, so whatever is reflected oscillates perpendicular to the plane of incidence. This is how polarising sunglasses remove glare from water."},
 {q:"At the Brewster angle, the reflected and the refracted rays are…",o:["perpendicular to each other", "parallel to each other", "both at the critical angle"],a:0,
  e:"i<sub>B</sub> + r = 90°; together with sin i = n sin r this gives tan i<sub>B</sub> = n."},
 {q:"Predict, then check: s polarisation, as the angle of incidence grows from 5° to 85°, the reflectance R<sub>s</sub>…",o:["increases monotonically towards 1", "first decreases to zero, then increases", "stays about 4%"],a:0,
  e:"Only R<sub>p</sub> has a zero (at the Brewster angle); R<sub>s</sub> grows steadily from about 4% at normal incidence to 100% at grazing incidence."},
 {q:"Predict, then check: flint glass instead of crown glass. The Brewster angle…",o:["increases", "decreases", "stays the same"],a:0,
  e:"tan i<sub>B</sub> = n: a larger index (1.62 instead of 1.52) gives a larger Brewster angle (58.3° instead of 56.6°)."},
 {make(){const a=Math.atan(1.517)*180/Math.PI;return{q:`Measure in the app: crown glass, reflected beam, p polarisation. At what angle is the reflected intensity minimal?`,a,u:"°",abs:1,e:`i<sub>B</sub> = arctan n = arctan 1.517 ≈ ${qf(a,3)}° (accepted ±1°, since the dial has a small zero error). Take points every degree around the minimum.`};}},
 {make(){const a=((0.62/2.62)**2)*100;return{q:`Measure in the app: flint glass, reflected beam, s polarisation, small angle of incidence (5°). What reflectance R = I/I₀ do you get, in %?`,a,u:"%",abs:0.5,e:`At nearly normal incidence R = ((n − 1)/(n + 1))² ≈ ${qf(a,3)}% for n = 1.62 (accepted ±0.5 percentage points, because of noise and background).`};}},
 {make(){const n=1.3+qr(0,50)/100,a=Math.atan(n)*180/Math.PI;return{q:`Calculate: what is the Brewster angle for a material with n = ${qf(n,3)}?`,a,u:"°",abs:0.1,e:`i<sub>B</sub> = arctan n = ${qf(a,4)}°.`};}},
 {make(){const n=1.3+qr(0,120)/100,a=((n-1)/(n+1))**2*100;return{q:`Calculate: what fraction of the light is reflected at normal incidence by a surface with n = ${qf(n,3)}, in %?`,a,u:"%",tol:0.01,e:`R = ((n − 1)/(n + 1))² = ${qf(a,3)}%.`};}}
];
