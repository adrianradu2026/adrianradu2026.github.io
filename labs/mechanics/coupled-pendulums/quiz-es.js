// Preguntas del cuestionario para los péndulos acoplados (español).
const QUIZ=[
 {q:"¿Por qué el período del modo en fase no depende del muelle?",o:["el muelle no se deforma","el muelle es demasiado débil","los péndulos son pesados"],a:0,e:"Los péndulos se mueven igual, así que la distancia entre los puntos de sujeción no cambia."},
 {q:"¿Qué ocurre con el intercambio de energía si los péndulos no son idénticos?",o:["deja de ser completo","se hace más rápido y completo","desaparece por completo"],a:0,e:"Los modos ya no tienen amplitudes iguales en cada péndulo, así que el primero no llega a pararse del todo."},
 {q:"Predice y luego comprueba: si alejas el muelle de los ejes, el período de los batidos…",o:["disminuye","aumenta","no cambia"],a:0,e:"El acoplamiento κ crece como a², luego ω₂ − ω₁ crece."},
 {q:"Predice y luego comprueba: respecto a T₁, el período del modo en oposición es…",o:["menor","mayor","igual"],a:0,e:"El muelle añade un momento recuperador: ω₂ > ω₁."},
 {make(){const a=qr(170,200)/100,b=a-qr(4,20)/100,t=a*b/(a-b);return{q:`Calcula: el período de los batidos para T₁ = ${qf(a,3)} s y T₂ = ${qf(b,3)} s (en s).`,a:t,u:"s",tol:0.01,e:`T_b = T₁·T₂/(T₁ − T₂) = ${qf(t,3)} s.`};}},
 {make(){const a=qr(170,200)/100,b=a-qr(4,20)/100,K=(a*a-b*b)/(a*a+b*b);return{q:`Calcula: el grado de acoplamiento para T₁ = ${qf(a,3)} s y T₂ = ${qf(b,3)} s.`,a:K,u:"",tol:0.02,e:`K = (T₁² − T₂²)/(T₁² + T₂²) = ${qf(K,3)}.`};}},
 {q:"Mide en la aplicación: al iniciar solo el primer péndulo, en el momento en que este queda quieto, el segundo…",o:["oscila con amplitud máxima","también está quieto","oscila con la mitad de la amplitud"],a:0,e:"La energía ha pasado por completo al segundo péndulo."},
 {q:"Mide en la aplicación: el período T₁ de los péndulos es aproximadamente…",o:["1,8–2,0 s","0,5 s","5 s"],a:0,e:"La longitud está entre 0,82 y 0,96 m, luego T₁ = 2π√(l/g) ≈ 1,8–2,0 s."}
];
