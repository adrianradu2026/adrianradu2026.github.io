// Preguntas del cuestionario para el laboratorio de los anillos de Newton (español).
const QUIZ=[
 {q:"En luz reflejada, el centro de la figura (donde la lente toca la lámina) es…",o:["oscuro", "brillante", "coloreado"],a:0,
  e:"El espesor de la capa es cero, pero la reflexión en la lámina (medio más denso) añade media longitud de onda: las dos ondas están en oposición de fase."},
 {q:"¿Por qué se usa la pendiente de D<sub>k</sub>² frente a k en lugar de un solo anillo?",o:["un pequeño hueco en el centro (polvo) desplaza la numeración, pero no la pendiente", "los anillos son algo elípticos, y la pendiente promedia sus dos diámetros", "el microscopio tiene un error de cero que afecta solo al primer anillo"],a:0,
  e:"Con un hueco e₀, D<sub>k</sub>² = 4λR(k + k₀)/n; la constante k₀ solo desplaza la recta, y su pendiente 4λR/n no se ve afectada."},
 {q:"Predice y luego comprueba: pones agua entre la lente y la lámina. Los anillos…",o:["se encogen: sus diámetros disminuyen en un factor √1,333", "se agrandan: sus diámetros aumentan en √1,333", "no cambian: solo disminuye su contraste"],a:0,
  e:"D<sub>k</sub>² = 4kλR/n: el espesor óptico de la capa es n veces mayor, así que cada anillo aparece a un radio menor."},
 {q:"Predice y luego comprueba: hacia fuera, los anillos…",o:["están cada vez más juntos", "están equiespaciados", "están cada vez más separados"],a:0,
  e:"El espesor crece como r², así que r<sub>k</sub> ∝ √k: la separación entre anillos sucesivos disminuye."},
 {q:`Mide en la aplicación: lámpara de sodio, R = 1 m, aire. ¿Cuánto vale D₁₀² − D₅², en mm²?`,a:5*4*589.3e-9*1e6,u:"mm²",tol:0.02,e:`D<sub>k+m</sub>² − D<sub>k</sub>² = 4mλR/n = 5 × 4 × 589,3 nm × 1 m ≈ 11,79 mm² (se acepta un 2%).`},
 {q:`Mide en la aplicación: lámpara de sodio, R = 1 m, agua entre la lente y la lámina. ¿Cuál es la pendiente de la recta D<sub>k</sub>² frente a k, en mm² por orden?`,a:4*589.3e-9/1.333*1e6,u:"mm²",tol:0.02,e:`pendiente = 4λR/n = 2,357 mm²/1,333 ≈ 1,768 mm² (se acepta un 2%).`},
 {make(){const l=[546.1,589.3,632.8][qr(0,2)],R=[0.5,1,2][qr(0,2)],k=qr(1,20),a=2*Math.sqrt(k*l*1e-9*R)*1000;return{q:`Calcula: luz de ${qf(l)} nm, una lente con R = ${qf(R)} m, capa de aire. ¿Cuál es el diámetro del anillo oscuro k = ${k} (contacto perfecto)?`,a,u:"mm",tol:0.01,e:`D<sub>k</sub> = 2√(kλR) = ${qf(a,3)} mm.`};}},
 {make(){const l=[546.1,589.3,632.8][qr(0,2)],s=qr(100,900)/100,a=s*1e-6/(4*l*1e-9);return{q:`Calcula: con luz de ${qf(l)} nm en aire, la recta D<sub>k</sub>² frente a k tiene pendiente ${qf(s,3)} mm². ¿Cuál es el radio de curvatura de la lente?`,a,u:"m",tol:0.01,e:`R = pendiente/(4λ) = ${qf(a,3)} m.`};}}
];
