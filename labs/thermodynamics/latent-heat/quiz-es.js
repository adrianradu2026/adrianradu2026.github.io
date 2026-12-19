// Preguntas del cuestionario del laboratorio de calor latente (español).
const QUIZ=[
 {q:"Mientras se funde, el hielo recibe calor, pero su temperatura sigue en 0 °C. ¿Adónde va la energía?",o:["a romper los enlaces entre moléculas (aumenta la energía potencial)","a aumentar la velocidad media de las moléculas","se pierde por completo en el entorno"],a:0,
  e:"La temperatura mide la energía cinética media; en el cambio de fase aumenta la energía potencial de interacción."},
 {q:"¿Por qué el calor de vaporización del agua es mucho mayor que el de fusión?",o:["al vaporizarse las moléculas se separan por completo y el vapor realiza trabajo contra la atmósfera","porque el agua hierve a una temperatura mayor que la de fusión","porque el vapor tiene un calor específico mayor que el hielo"],a:0,
  e:"La fusión rompe solo una parte de los puentes de hidrógeno; la vaporización los rompe todos, más el trabajo pΔV."},
 {q:"Predice y luego comprueba: la misma agua templada, el doble de hielo. La temperatura final…",o:["baja más, casi el doble","baja lo mismo","baja menos"],a:0,
  e:"El hielo absorbe el calor de fusión y el de calentamiento del agua resultante; duplicar su masa casi duplica el descenso, mientras haya calor suficiente para fundirlo."},
 {q:"Predice y luego comprueba: pasas el hervidor a un nivel de potencia doble. La velocidad de evaporación…",o:["aumenta más del doble","aumenta exactamente al doble","no cambia, el agua sigue hirviendo a 100 °C"],a:0,
  e:"r = (P − P<sub>p</sub>)/λ<sub>v</sub>: las pérdidas siguen iguales, así que la parte usada en la evaporación crece más del doble."},
 {q:`Mide en la aplicación: ¿qué calor latente de fusión obtienes?`,a:334,u:"kJ/kg",tol:0.05,e:`El valor de tablas es 334 kJ/kg; se acepta un 5 %.`},
 {q:`Mide en la aplicación: ¿qué calor latente de vaporización obtienes de la recta r(P)?`,a:2257,u:"kJ/kg",tol:0.05,e:`λ<sub>v</sub> = 1/pendiente ≈ 2257 kJ/kg a 100 °C; se acepta un 5 %.`},
 {make(){const m1=qr(150,250,10),K=qr(35,60),T1=qr(340,420)/10,mg=qr(20,45),Tf=Math.round(((m1/1000*4180+K)*T1-mg/1000*334000)/(m1/1000*4180+K+mg/1000*4180)*100)/100,a=((m1/1000*4180+K)*(T1-Tf)-mg/1000*4180*Tf)/(mg/1000)/1000;
   return{q:`Calcula: ${m1} g de agua a T₁ = ${qf(T1)} °C, calorímetro con K = ${K} J/K; se añaden ${mg} g de hielo a 0 °C; T<sub>f</sub> = ${qf(Tf)} °C. ¿Cuál es el calor latente de fusión (c = 4180 J/(kg·K))?`,a,u:"kJ/kg",tol:0.01,e:`λ<sub>f</sub> = [(m₁c + K)(T₁ − T<sub>f</sub>) − m<sub>h</sub>cT<sub>f</sub>]/m<sub>h</sub> = ${qf(a,3)} kJ/kg.`};}},
 {make(){const P1=qr(30,45)*10,P2=P1+qr(20,35)*10,Pl=qr(30,60),r1=Math.round((P1-Pl)/2257*10000)/10000,r2=Math.round((P2-Pl)/2257*10000)/10000,a=(P2-P1)/(r2-r1);
   return{q:`Calcula: con P₁ = ${P1} W el agua se evapora a r₁ = ${qf(r1)} g/s, y con P₂ = ${P2} W a r₂ = ${qf(r2)} g/s. ¿Cuál es el calor latente de vaporización?`,a,u:"kJ/kg",tol:0.02,e:`λ<sub>v</sub> = (P₂ − P₁)/(r₂ − r₁) = ${qf(a,3)} J/g = ${qf(a,3)} kJ/kg; las pérdidas se cancelan en la diferencia.`};}}
];
