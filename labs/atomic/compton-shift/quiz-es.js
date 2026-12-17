// Preguntas del cuestionario para el laboratorio del efecto Compton (español).
const ESC=t=>661.7/(1+661.7/511.0*(1-Math.cos(t*Math.PI/180)));   // scattered photon energy (keV)
const QUIZ=[
 {q:"En la dispersión Compton, el fotón dispersado tiene, respecto al incidente,…",o:["menor energía, tanto más cuanto mayor es el ángulo de dispersión", "la misma energía a cualquier ángulo, solo otra dirección", "mayor energía, tanto más cuanto mayor es el ángulo de dispersión"],a:0,
  e:"Parte de la energía se la lleva el electrón de retroceso: Δλ = λ<sub>C</sub>(1 − cos θ)."},
 {q:"El desplazamiento Δλ de la longitud de onda en la dispersión Compton depende…",o:["solo del ángulo de dispersión", "del material del dispersor", "de la longitud de onda del fotón incidente"],a:0,
  e:"Δλ = (h/m₀c)(1 − cos θ): contiene solo constantes universales y el ángulo."},
 {q:"Predice y luego comprueba: aumentas el ángulo de dispersión de 40° a 120°. El pico de los fotones dispersados se desplaza…",o:["hacia canales más bajos (menor energía)", "hacia canales más altos (mayor energía)", "a ningún sitio: solo cambia su altura"],a:0,
  e:"E′ = E₀/[1 + (E₀/m₀c²)(1 − cos θ)] disminuye al crecer θ."},
 {q:"Predice y luego comprueba: cilindro de aluminio en lugar de hierro, mismo ángulo. El pico de los fotones dispersados…",o:["permanece a la misma energía; solo cambia su intensidad", "se desplaza a mayor energía, porque el aluminio es más ligero", "se desplaza a menor energía, porque el aluminio tiene menos electrones"],a:0,
  e:"Los fotones se dispersan en electrones casi libres, iguales en cualquier material; el número de electrones en el haz solo fija la intensidad."},
 {make(){const a=ESC(90);return{q:`Mide en la aplicación: dispersión a θ = 90° (tras la calibración en energía). ¿Cuál es la energía de los fotones dispersados?`,a,u:"keV",tol:0.04,e:`E′ = E₀/[1 + (E₀/m₀c²)(1 − cos θ)] = 661,7/(1 + 1,295) ≈ ${qf(a,4)} keV (se acepta un 4%).`};}},
 {q:`Mide en la aplicación: de la recta 1/E′ frente a (1 − cos θ), ¿qué energía en reposo del electrón obtienes?`,a:511,u:"keV",tol:0.07,e:`1/E′ = 1/E₀ + (1 − cos θ)/(m₀c²): la pendiente da m₀c² ≈ 511 keV (se acepta un 7%).`},
 {make(){const t=qr(4,28)*5,a=ESC(t);return{q:`Calcula: un fotón de 661,7 keV se dispersa a θ = ${t}°. ¿Cuál es la energía del fotón dispersado? (m₀c² = 511,0 keV)`,a,u:"keV",tol:0.01,e:`E′ = E₀/[1 + (E₀/m₀c²)(1 − cos θ)] = ${qf(a,4)} keV.`};}},
 {make(){const t=qr(4,34)*5,a=2.4263*(1-Math.cos(t*Math.PI/180));return{q:`Calcula: ¿cuál es el desplazamiento Compton de la longitud de onda a θ = ${t}°? (λ<sub>C</sub> = 2,4263 pm)`,a,u:"pm",tol:0.01,e:`Δλ = λ<sub>C</sub>(1 − cos θ) = ${qf(a,4)} pm.`};}}
];
