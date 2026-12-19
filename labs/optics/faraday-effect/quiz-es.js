// Preguntas del cuestionario para el efecto Faraday (español).
const QUIZ=[
 {q:"¿Cómo debe orientarse el campo magnético para girar el plano de polarización por efecto Faraday?",o:["paralelo a la dirección de propagación","perpendicular a ella","no importa"],a:0,e:"Cuenta la componente del campo a lo largo del haz."},
 {q:"¿Qué le ocurre a la rotación si la luz vuelve a través de la misma muestra?",o:["se duplica","se anula","no cambia"],a:0,e:"El efecto no es recíproco: el sentido de giro está ligado al campo."},
 {q:"Predice y luego comprueba: si inviertes el sentido de la corriente, el ángulo de extinción…",o:["se desplaza en sentido opuesto","no cambia","se desplaza en el mismo sentido"],a:0,e:"θ = V·B·L cambia de signo con B."},
 {q:"Predice y luego comprueba: en el vidrio flint, la rotación con luz azul comparada con la de luz roja es…",o:["mayor","menor","igual"],a:0,e:"V crece hacia las longitudes de onda cortas."},
 {q:"Mide en la aplicación: ¿cuántos grados gira la barra de flint el plano de polarización con 5 A y el láser He–Ne? (aproximadamente)",a:6.9,u:"°",tol:0.12,e:"θ = V·B·L ≈ 21 rad/(T·m) · 0,057 T · 0,1 m ≈ 0,12 rad."},
 {q:"Mide en la aplicación: ¿qué signo tiene la rotación en el cristal TGG respecto a la del vidrio flint?",o:["opuesto","el mismo","el TGG no gira"],a:0,e:"El TGG es paramagnético: su constante de Verdet es negativa."},
 {make(){const V=qr(4,30),B=qr(20,200),L=qr(5,20),t=V*B*1e-3*L*1e-2*180/Math.PI;return{q:`Calcula: V = ${V} rad/(T·m), B = ${B} mT, L = ${L} cm. ¿Cuánto vale el ángulo de rotación (grados)?`,a:t,u:"°",tol:0.01,e:`θ = V·B·L = ${qf(t,4)}°.`};}},
 {make(){const s=qr(5,40)/100,L=[0.05,0.1,0.2][qr(0,2)],V=s*Math.PI/180*1000/L;return{q:`Calcula: la pendiente de la recta φ(B) es ${qf(s,3)} °/mT para una muestra de ${qf(L*100,3)} cm. ¿Cuánto vale la constante de Verdet (rad/(T·m))?`,a:V,u:"rad/(T·m)",tol:0.01,e:`V = s·(π/180)·1000/L = ${qf(V,4)} rad/(T·m).`};}}
];
