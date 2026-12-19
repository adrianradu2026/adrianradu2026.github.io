// Preguntas del cuestionario del laboratorio del puente de Wheatstone (español).
const QUIZ=[
 {q:"¿Por qué el resultado de un puente equilibrado no depende de la tensión de la fuente?",o:["en el equilibrio solo importa el cociente de resistencias y por el galvanómetro no pasa corriente","porque la fuente está estabilizada","porque el galvanómetro compensa las variaciones de tensión"],a:0,
  e:"La condición de equilibrio R<sub>x</sub>/R<sub>s</sub> = l/(L − l) no contiene la tensión."},
 {q:"¿Por qué se elige Rₛ de modo que el equilibrio quede cerca del centro del hilo?",o:["el error relativo de la lectura de la posición es mínimo allí","allí el hilo es más uniforme","para que no se queme el galvanómetro"],a:0,
  e:"ΔR/R = L·Δl/[l(L − l)], mínimo para l = L/2."},
 {q:"Predice y luego comprueba: duplicas la longitud del hilo de constantán (mismo diámetro). Su resistencia…",o:["se duplica","se reduce a la mitad","se cuadruplica"],a:0,
  e:"R = ρL/A ∝ L."},
 {q:"Predice y luego comprueba: pasas del hilo de 0,3 mm al de 0,5 mm, misma longitud. La resistencia baja aproximadamente…",o:["2,8 veces","1,7 veces","5 veces"],a:0,
  e:"R ∝ 1/d²: (0,5/0,3)² ≈ 2,8."},
 {q:`Mide en la aplicación: ¿qué resistividad del constantán obtienes?`,a:0.49,u:"Ω·mm²/m",tol:0.06,e:`El constantán tiene ρ ≈ 0,49 Ω·mm²/m = 4,9·10⁻⁷ Ω·m.`},
 {q:`Mide en la aplicación: ¿qué coeficiente térmico α obtienes para el cobre (referido a 0 °C)?`,a:4.27,u:"× 10⁻³ K⁻¹",tol:0.05,e:`Para el cobre α ≈ 4,3·10⁻³ K⁻¹ referido a 0 °C.`},
 {make(){const Rs=[10,100,1000][qr(0,2)],l=qr(2500,7500)/10,a=Rs*l/(1000-l);return{q:`Calcula: con R<sub>s</sub> = ${Rs} Ω, el puente se equilibra en l = ${qf(l)} mm sobre un hilo de 1000 mm. ¿Cuánto vale R<sub>x</sub>?`,a,u:"Ω",tol:0.005,e:`R<sub>x</sub> = R<sub>s</sub>·l/(1000 − l) = ${qf(a,4)} Ω.`};}},
 {make(){const R0=qr(80,120)/10,t=qr(40,90),a=R0*(1+0.00427*t);return{q:`Calcula: una bobina de cobre tiene ${qf(R0)} Ω a 0 °C. ¿Qué resistencia tiene a ${t} °C (α = 4,27·10⁻³ K⁻¹)?`,a,u:"Ω",tol:0.005,e:`R = R₀(1 + αt) = ${qf(a,4)} Ω.`};}}
];
