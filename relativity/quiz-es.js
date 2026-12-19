// Preguntas del cuestionario para la aplicación de relatividad especial (español).
const QUIZ=[
 {q:"Dos sucesos son simultáneos en el sistema S y ocurren en lugares distintos del eje x. En un sistema S′ que se mueve a lo largo de x, son…",o:["no simultáneos","también simultáneos","simultáneos solo si v &lt; c/2"],a:0,
  e:"Δct′ = −γβΔx ≠ 0: la simultaneidad depende del sistema."},
 {q:"¿Por qué llegan muchos muones al suelo, aunque cτ₀ ≈ 660 m?",o:["en el sistema de la Tierra su vida se dilata en un factor γ","se mueven más rápido que la luz","se forman cerca del suelo"],a:0,
  e:"El recorrido medio pasa a ser γβcτ₀, del orden de kilómetros o decenas de kilómetros."},
 {q:"Predice y luego comprueba: una nave a 0,8c lanza hacia delante un proyectil a 0,8c respecto a ella. La velocidad del proyectil respecto a la Tierra es…",o:["unos 0,976c","1,6c","exactamente c"],a:0,
  e:"w = 1,6/(1 + 0,64) c ≈ 0,976c."},
 {q:"Predice y luego comprueba: si pones el suceso B dentro del cono de luz de A, ¿puede otro observador ver B antes que A?",o:["no, en ningún sistema inercial","sí, si se mueve lo bastante rápido","solo si B está a la izquierda de A"],a:0,
  e:"Para Δs² &gt; 0 el orden temporal es el mismo en todos los sistemas inerciales."},
 {q:`Lee en la aplicación: ¿cuánto vale el factor γ para β = 0,8?`,a:5/3,u:"",tol:0.01,e:`γ = 1/√(1 − 0,64) = 1,667.`},
 {q:`Lee en la aplicación: en la paradoja de los gemelos con L = 4 ly y β = 0,8, ¿cuántos años pasan en el reloj del viajero?`,a:6,u:"años",tol:0.01,e:`En la Tierra pasan 10 años, y para el viajero 10/γ = 6 años.`},
 {make(){const b=qr(50,99)/100,t=qr(1,20),G=1/Math.sqrt(1-b*b);return{q:`Calcula: un reloj se mueve a ${qf(b)}c. ¿Cuánto tiempo pasa en la Tierra mientras en el reloj pasan ${t} s?`,a:G*t,u:"s",tol:0.01,e:`Δt = γΔτ = ${qf(G,4)}·${t} = ${qf(G*t,4)} s.`};}},
 {make(){const K=qr(1,50)*100,mc2=511,G=1+K/mc2,b=Math.sqrt(1-1/(G*G));return{q:`Calcula: ¿qué velocidad (v/c) tiene un electrón (mc² = 511 keV) con energía cinética de ${K} keV?`,a:b,u:"",tol:0.005,e:`γ = 1 + K/mc² = ${qf(G,4)}, v/c = √(1 − 1/γ²) = ${qf(b,4)}.`};}}
];
