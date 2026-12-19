// Quiz questions for refraction and the Abbe refractometer (English).
const QUIZ=[
 {q:"When can total internal reflection occur?",o:["when light comes from the medium of higher index","when light comes from air","at any surface, at normal incidence"],a:0,e:"It requires n₁ > n₂ and i > i<sub>c</sub>."},
 {q:"Why is the ray through the centre of the semicircular block not refracted at the curved face?",o:["it meets it at right angles","the curved face is too thin","it is totally reflected"],a:0,e:"A radial ray has zero incidence on the cylindrical surface."},
 {q:"Predict, then check: on passing from air into acrylic, at non-zero incidence, the angle of refraction is…",o:["smaller than the angle of incidence","larger","equal"],a:0,e:"sin r = sin i / n, with n > 1."},
 {q:"Predict, then check: if you heat the sample in the refractometer, the index read…",o:["decreases","increases","does not change"],a:0,e:"The density of the liquid decreases on heating."},
 {q:"Measure in the app: what is the critical angle for acrylic with the red laser (degrees)? (approximately)",a:42.2,u:"°",abs:0.8,e:"sin i<sub>c</sub> = 1/1.488."},
 {q:"Measure in the app: by how much does the index increase from water to the 20 % sugar solution at 20 °C? (approximately)",a:0.0308,u:"",abs:0.0015,e:"n rises from 1.3330 to about 1.3638."},
 {make(){const n=qr(133,170)/100,i=qr(20,70),r=Math.asin(Math.sin(i*Math.PI/180)/n)*180/Math.PI;return{q:`Calculate: a ray passes from air into a medium with n = ${qf(n,3)} at an angle of incidence of ${i}°. What is the angle of refraction (degrees)?`,a:r,u:"°",tol:0.01,e:`sin r = sin i/n; r = ${qf(r,4)}°.`};}},
 {make(){const n=qr(133,180)/100,ic=Math.asin(1/n)*180/Math.PI;return{q:`Calculate: the critical angle of total internal reflection at the surface between a medium with n = ${qf(n,3)} and air (degrees).`,a:ic,u:"°",tol:0.01,e:`sin i<sub>c</sub> = 1/n; i<sub>c</sub> = ${qf(ic,4)}°.`};}}
];
