// Quiz questions for the electrolytic tank (English).
const QUIZ=[
 {q:"Why does the potential in the electrolytic tank reproduce the electrostatic field between the same conductors?",o:["both satisfy Laplace’s equation with the same conditions on the electrodes","water is a perfect dielectric","the current is zero"],a:0,e:"div j = 0 and j = σE give ΔV = 0."},
 {q:"At what angle do the field lines meet the equipotentials?",o:["90°","0°","45°"],a:0,e:"The field is the gradient of the potential."},
 {q:"Predict, then check: inside the metal ring the potential…",o:["is constant","grows linearly","is zero"],a:0,e:"The conductor is an equipotential and shields its interior."},
 {q:"Predict, then check: for two rods, the potential on the axis between them varies…",o:["fast near the rods and slowly in the middle","linearly","only in the middle"],a:0,e:"V ∝ ln(r₂/r₁): the field is large near thin electrodes."},
 {q:"Measure in the app, with the AC source: what is the electric field between the plates, in V/cm? (approximately)",a:0.25,u:"V/cm",abs:0.02,e:"E = U/d = 6 V / 24 cm."},
 {q:"Measure in the app: how many times larger is the field next to the metal ring, at the point (11.8; 10), than the uniform field? (approximately)",a:1.88,u:"",abs:0.15,e:"Along the field, E = E₀(1 + R²/r²) ≈ 1.9E₀ at r = 3.2 cm."},
 {make(){const U=qr(4,12),a=qr(3,10)/10,b=qr(6,12),r=qr(2,5),V=U*Math.log(b/r)/Math.log(b/a);return{q:`Calculate: coaxial electrodes of radii a = ${qf(a,2)} cm (at U = ${U} V) and b = ${b} cm (at 0 V), in water. What is the potential at r = ${r} cm?`,a:V,u:"V",tol:0.02,e:`V = U·ln(b/r)/ln(b/a) = ${qf(V,3)} V.`};}},
 {make(){const dV=qr(5,20)/10,ds=qr(5,30)/10,E=dV/ds;return{q:`Calculate: two neighbouring equipotentials differ by ${qf(dV,2)} V and are ${qf(ds,2)} cm apart. What is the field (V/cm)?`,a:E,u:"V/cm",tol:0.02,e:`E = ΔV/Δs = ${qf(E,3)} V/cm.`};}}
];
