// Preguntas del cuestionario del laboratorio de la ley de inducción (español).
const QUIZ=[
 {q:"El área de un lóbulo de la tensión inducida por el imán que cae es igual a…",o:["N·ΔΦ, la variación total del flujo a través de la bobina","el producto de la tensión máxima por la velocidad del imán","la energía cinética del imán"],a:0,
  e:"∫ε dt = −N·ΔΦ, sea cual sea la rapidez con que varía el flujo."},
 {q:"¿Por qué la tensión inducida pasa por cero cuando el imán está en el centro de la bobina?",o:["allí el flujo es máximo, así que su derivada es cero","el imán se detiene en ese instante","el campo del imán es cero en el centro de la bobina"],a:0,
  e:"ε = −N dΦ/dt; en el máximo del flujo dΦ/dt = 0."},
 {q:"Predice y luego comprueba: sueltas el imán desde una altura cuatro veces mayor. El área de los lóbulos…",o:["no cambia","se duplica","se cuadruplica"],a:0,
  e:"La velocidad aumenta, los impulsos son más altos y estrechos, pero ΔΦ es el mismo."},
 {q:"Predice y luego comprueba: duplicas la velocidad de la bobina giratoria. La amplitud de la tensión…",o:["se duplica, y la frecuencia también","se duplica, la frecuencia no cambia","no cambia, solo se duplica la frecuencia"],a:0,
  e:"ε₀ = NBAω y f = ω/2π."},
 {q:`Mide en la aplicación: a 900 rpm y 1,00 A, ¿qué amplitud ε₀ mides?`,a:11.0,u:"mV",tol:0.06,e:`ε₀ = NBAω, con B ≈ 0,78 mT, N = 100, A = 16 cm², ω = 94,2 rad/s: unos 11 mV.`},
 {q:`Mide en la aplicación: ¿qué campo B dan las bobinas de Helmholtz con 1,00 A?`,a:0.78,u:"mT",tol:0.06,e:`B = 0,7155·μ₀·130·1 A/0,15 m ≈ 0,78 mT.`},
 {make(){const N=qr(100,400,50),a=qr(10,25)/10,m=qr(4,12)/10,A=N*4e-7*Math.PI*m/(2*a/100)*1000;return{q:`Calcula: un imán de momento m = ${qf(m)} A·m² pasa por el centro de una bobina de ${N} espiras y radio ${qf(a)} cm. ¿Cuál es el área de un lóbulo de la tensión inducida?`,a:A,u:"mV·s",tol:0.01,e:`Área = N·μ₀m/(2a) = ${qf(A,3)} mV·s.`};}},
 {make(){const N=qr(50,200,10),B=qr(5,30)/10,s=qr(3,6),rpm=qr(10,30)*60,a=N*B*1e-3*(s/100)**2*2*Math.PI*rpm/60*1000;return{q:`Calcula: una bobina de ${N} espiras, de ${s} cm × ${s} cm, gira a ${rpm} rpm en un campo de ${qf(B)} mT. ¿Cuál es la amplitud de la tensión inducida?`,a,u:"mV",tol:0.01,e:`ε₀ = NBAω = ${qf(a,3)} mV.`};}}
];
