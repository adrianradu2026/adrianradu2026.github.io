// Preguntas del cuestionario para el laboratorio de choques en un carril de aire (español).
const QUIZ=[
 {q:"¿Por qué se conserva el momento lineal total de los dos deslizadores incluso en un choque perfectamente inelástico?",o:["las fuerzas del choque son interiores y a lo largo del carril no actúan fuerzas exteriores","la energía cinética también se conserva","los deslizadores tienen masas iguales"],a:0,
  e:"Solo una fuerza exterior puede cambiar el momento lineal total; la energía cinética, en cambio, se pierde en los parachoques."},
 {q:"¿Qué indica un coeficiente de restitución e = 0?",o:["los deslizadores siguen juntos después del choque","ambos deslizadores se detienen","la energía cinética se conserva"],a:0,
  e:"e = (v₂′ − v₁′)/(v₁ − v₂) = 0 significa velocidades finales iguales: choque perfectamente inelástico."},
 {q:"Predice y luego comprueba: el deslizador 1 choca con el deslizador 2, en reposo y de la misma masa, con parachoques elásticos. ¿Qué hace el deslizador 1?",o:["casi se detiene","rebota con la misma rapidez","sigue con la mitad de su velocidad"],a:0,
  e:"Para e ≈ 1 y masas iguales, v₁′ = v₁(1 − e)/2 ≈ 0: casi toda la velocidad pasa al deslizador 2."},
 {q:"Predice y luego comprueba: en la separación con resorte, el deslizador 1 tiene el doble de masa que el deslizador 2. Su velocidad es…",o:["la mitad de la del deslizador 2, en sentido opuesto","igual a la del deslizador 2, en sentido opuesto","el doble de la del deslizador 2"],a:0,
  e:"El momento lineal total sigue siendo cero: m₁v₁′ = −m₂v₂′."},
 {q:`Mide en la aplicación: lee con el calibre la anchura de la banderita. ¿Cuánto mide (unos 25 mm)?`,a:25,u:"mm",tol:0.08,e:`La banderita mide unos 25 mm; el valor exacto varía de un estudiante a otro, con una resolución de 0,05 mm.`},
 {q:`Mide en la aplicación: con el carril nivelado, el lanzador medio y sin masas añadidas, ¿cuál es la velocidad del deslizador 1 en la primera barrera?`,a:0.4,u:"m/s",tol:0.08,e:`v = d/Δt ≈ 0,40 m/s con el lanzador medio.`},
 {make(){const m1=qr(20,40)*10,m2=qr(15,40)*10,v=qr(25,60)/100,vf=m1*v/(m1+m2);return{q:`Calcula: un deslizador de ${m1} g, a ${qf(v)} m/s, se engancha con otro de ${m2} g en reposo. ¿Con qué velocidad salen juntos?`,a:vf,u:"m/s",tol:0.01,e:`v′ = m₁v/(m₁ + m₂) = ${qf(vf,3)} m/s.`};}},
 {make(){const v1=qr(30,60)/100,r=[1.5,2,2.5,3][qr(0,3)],ee=qr(50,90)/100,v1p=Math.round(v1*(1-ee*r)/(1+r)*100)/100,v2p=Math.round(v1*(1+ee)/(1+r)*100)/100,e=(v2p-v1p)/v1;return{q:`Calcula: el deslizador 1 choca a ${qf(v1)} m/s con el deslizador 2 en reposo; después del choque v₁′ = ${qf(v1p)} m/s y v₂′ = ${qf(v2p)} m/s. ¿Cuál es el coeficiente de restitución?`,a:e,u:"",tol:0.01,e:`e = (v₂′ − v₁′)/v₁ = ${qf(e,3)}.`};}}
];
