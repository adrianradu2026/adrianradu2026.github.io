// Preguntas del cuestionario para el laboratorio de la conductividad eléctrica y térmica de los metales (español).
const QUIZ=[
 {q:"En el método de las cuatro sondas, la tensión se mide con sondas separadas porque…",o:["así las resistencias de contacto y de los cables no entran en el resultado", "la corriente por la muestra se hace entonces mayor", "la muestra se calienta entonces menos durante la medida"],a:0,
  e:"Por las sondas de tensión casi no circula corriente, así que no hay caída de tensión en sus contactos."},
 {q:"La ley de Wiedemann–Franz afirma que, en los metales,…",o:["el cociente entre la conductividad térmica y la eléctrica es proporcional a la temperatura", "la conductividad térmica y la eléctrica son iguales a cualquier temperatura", "la conductividad térmica es la misma para todos los metales a una temperatura dada"],a:0,
  e:"Los mismos electrones libres transportan la carga y el calor; L₀ = 2,44 × 10⁻⁸ W·Ω/K²."},
 {q:"Predice y luego comprueba: inviertes la corriente. La lectura de tensión…",o:["cambia de signo, salvo un pequeño desplazamiento constante", "no cambia, ni en signo ni en valor", "se hace cero, sea cual sea la corriente"],a:0,
  e:"Los desplazamientos termoeléctricos y del instrumento no se invierten con la corriente; la pendiente de U(I), o la semidiferencia de las dos lecturas, los elimina."},
 {q:"Predice y luego comprueba: el mismo metal a 350 K en lugar de 280 K, misma corriente y longitud. La tensión…",o:["aumenta: la resistividad de un metal crece con la temperatura", "disminuye: la resistividad de un metal baja con la temperatura", "no cambia: la resistividad depende solo del metal"],a:0,
  e:"ρ = ρ₂₀[1 + α(T − 293 K)], con α ≈ 0,004 K⁻¹."},
 {q:`Mide en la aplicación: cobre a 300 K. ¿Qué resistividad obtienes de la pendiente de U(I)? (la sección de la barra es 1 mm²)`,a:1.68*(1+0.0039*(300-293.15)),u:"× 10⁻⁸ Ω·m",tol:0.04,e:`ρ = pendiente·S/L ≈ 1,72 × 10⁻⁸ Ω·m para el cobre a 300 K (se acepta un 4%).`},
 {q:`Mide en la aplicación: aluminio a 300 K. ¿Qué conductividad térmica resulta de la ley de Wiedemann–Franz?`,a:2.44e-8*300/(2.82e-8*(1+0.004*(300-293.15))),u:"W/(m·K)",tol:0.04,e:`κ = L₀T/ρ = 2,44 × 10⁻⁸ × 300/(2,90 × 10⁻⁸) ≈ 253 W/(m·K) (se acepta un 4%).`},
 {make(){const r=qr(15,100)/10,T=[280,300,320,350][qr(0,3)],a=2.44e-8*T/(r*1e-8);return{q:`Calcula: un metal tiene ρ = ${qf(r)} × 10⁻⁸ Ω·m a T = ${T} K. ¿Qué conductividad térmica da la ley de Wiedemann–Franz? (L₀ = 2,44 × 10⁻⁸ W·Ω/K²)`,a,u:"W/(m·K)",tol:0.01,e:`κ = L₀T/ρ = ${qf(a,3)} W/(m·K).`};}},
 {make(){const r=qr(15,100)/10,L=[10,20,30,40][qr(0,3)],I=qr(5,30)/10,a=r*1e-8*L/100/1e-6*I*1000;return{q:`Calcula: una barra con ρ = ${qf(r)} × 10⁻⁸ Ω·m y sección de 1 mm² lleva I = ${qf(I)} A. ¿Cuál es la tensión entre dos sondas separadas ${L} cm?`,a,u:"mV",tol:0.01,e:`U = ρLI/S = ${qf(a,3)} mV.`};}}
];
