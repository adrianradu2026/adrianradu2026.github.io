// Preguntas del cuestionario para la cubeta electrolítica (español).
const QUIZ=[
 {q:"¿Por qué el potencial en la cubeta electrolítica reproduce el campo electrostático entre los mismos conductores?",o:["ambos cumplen la ecuación de Laplace con las mismas condiciones en los electrodos","el agua es un dieléctrico perfecto","la corriente es nula"],a:0,e:"div j = 0 y j = σE dan ΔV = 0."},
 {q:"¿Qué ángulo forman las líneas de campo con las equipotenciales?",o:["90°","0°","45°"],a:0,e:"El campo es el gradiente del potencial."},
 {q:"Predice y luego comprueba: en el interior del anillo metálico, el potencial…",o:["es constante","crece linealmente","es nulo"],a:0,e:"El conductor es equipotencial y apantalla su interior."},
 {q:"Predice y luego comprueba: para dos varillas, el potencial en el eje, entre ellas, varía…",o:["deprisa cerca de las varillas y despacio en el centro","linealmente","solo en el centro"],a:0,e:"V ∝ ln(r₂/r₁): el campo es grande cerca de los electrodos delgados."},
 {q:"Mide en la aplicación, con la fuente de alterna: ¿cuánto vale el campo eléctrico entre las placas, en V/cm? (aproximadamente)",a:0.25,u:"V/cm",abs:0.02,e:"E = U/d = 6 V / 24 cm."},
 {q:"Mide en la aplicación: ¿cuántas veces mayor es el campo junto al anillo metálico, en el punto (11,8; 10), que el campo uniforme? (aproximadamente)",a:1.88,u:"",abs:0.15,e:"En la dirección del campo, E = E₀(1 + R²/r²) ≈ 1,9E₀ a r = 3,2 cm."},
 {make(){const U=qr(4,12),a=qr(3,10)/10,b=qr(6,12),r=qr(2,5),V=U*Math.log(b/r)/Math.log(b/a);return{q:`Calcula: electrodos coaxiales de radios a = ${qf(a,2)} cm (a U = ${U} V) y b = ${b} cm (a 0 V), en agua. ¿Cuánto vale el potencial en r = ${r} cm?`,a:V,u:"V",tol:0.02,e:`V = U·ln(b/r)/ln(b/a) = ${qf(V,3)} V.`};}},
 {make(){const dV=qr(5,20)/10,ds=qr(5,30)/10,E=dV/ds;return{q:`Calcula: dos equipotenciales vecinas difieren en ${qf(dV,2)} V y están separadas ${qf(ds,2)} cm. ¿Cuánto vale el campo (V/cm)?`,a:E,u:"V/cm",tol:0.02,e:`E = ΔV/Δs = ${qf(E,3)} V/cm.`};}}
];
