// Preguntas del cuestionario para el laboratorio del experimento de Franck–Hertz (español).
const QUIZ=[
 {q:"La corriente de ánodo presenta mínimos equidistantes porque…",o:["un electrón solo puede ceder a un átomo una energía bien definida, la energía de excitación", "el gas se vuelve conductor solo a ciertos valores de la tensión", "el cátodo emite los electrones a pulsos, a intervalos regulares"],a:0,
  e:"Tras un choque inelástico el electrón queda casi sin energía y ya no puede vencer la tensión de frenado: la corriente cae. Esto muestra que la energía de los átomos está cuantizada."},
 {q:"La posición del primer mínimo no es exactamente igual a la energía de excitación porque…",o:["el potencial de contacto entre los electrodos desplaza toda la curva", "el primer choque de cada electrón es siempre elástico", "el gas está demasiado frío al comienzo de la medida"],a:0,
  e:"Todos los mínimos se desplazan lo mismo, así que las diferencias entre ellos no se ven afectadas."},
 {q:"Predice y luego comprueba: tubo de neón, tensión de aceleración aumentada poco a poco. El número de zonas luminosas entre las rejillas…",o:["aumenta en una aproximadamente cada 19 V", "sigue siendo una, sea cual sea la tensión", "disminuye en una aproximadamente cada 19 V"],a:0,
  e:"Cada zona marca el lugar donde los electrones han alcanzado de nuevo la energía de excitación; los átomos de neón excitados emiten luz visible (rojo anaranjada)."},
 {q:"Predice y luego comprueba: pasas del neón al vapor de mercurio. La separación entre mínimos…",o:["se hace casi cuatro veces menor (unos 4,9 V)", "se hace casi cuatro veces mayor (unos 75 V)", "no cambia: depende solo del tubo"],a:0,
  e:"La primera energía de excitación del mercurio es 4,89 eV; la radiación emitida, a 253,7 nm, es ultravioleta e invisible."},
 {q:`Mide en la aplicación: tubo de vapor de mercurio. ¿Qué energía de excitación obtienes de la separación entre mínimos?`,a:4.89,u:"eV",tol:0.05,e:`E ≈ 4,89 eV (se acepta un 5%).`},
 {q:`Mide en la aplicación: tubo de neón. ¿Qué energía de excitación obtienes de la separación entre mínimos?`,a:18.7,u:"eV",tol:0.05,e:`E ≈ 18,7 eV (se acepta un 5%; el intervalo aceptado es 18,4–19,0 eV).`},
 {make(){const E=qr(30,200)/10,a=1239.84/E;return{q:`Calcula: un átomo excitado con E = ${qf(E)} eV vuelve al estado fundamental emitiendo un fotón. ¿Cuál es su longitud de onda?`,a,u:"nm",tol:0.01,e:`λ = hc/E = 1239,84 eV·nm/E = ${qf(a,4)} nm.`};}},
 {make(){const E=qr(40,200)/10,n1=qr(1,2),n2=n1+qr(1,3),u0=qr(10,30)/10,U1=Math.round((u0+n1*E)*10)/10,U2=Math.round((u0+n2*E)*10)/10,a=(U2-U1)/(n2-n1);return{q:`Calcula: el mínimo número ${n1} está en U₁ = ${qf(U1)} V y el mínimo número ${n2} en ${qf(U2)} V. ¿Cuál es la energía de excitación?`,a,u:"eV",tol:0.01,e:`E = ΔU/Δn = ${qf(a,3)} eV.`};}}
];
