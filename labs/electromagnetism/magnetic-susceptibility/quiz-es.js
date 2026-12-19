// Preguntas del cuestionario para la balanza de Gouy (español).
const QUIZ=[
 {q:"¿Qué le ocurre a una muestra diamagnética en un campo no uniforme?",o:["es empujada hacia el campo más débil","es atraída hacia el campo más intenso","no siente ninguna fuerza"],a:0,e:"χ < 0: la energía disminuye cuando la muestra sale del campo."},
 {q:"¿Cómo depende de la temperatura la susceptibilidad de una sal paramagnética?",o:["inversamente proporcional a T (ley de Curie)","no depende","crece linealmente con T"],a:0,e:"La agitación térmica se opone a la orientación de los momentos por el campo."},
 {q:"Predice y luego comprueba: si duplicas el campo, la variación aparente de masa del bismuto…",o:["se multiplica por cuatro","se duplica","no cambia"],a:0,e:"F ∝ B²."},
 {q:"Predice y luego comprueba: la masa aparente de la barra de aluminio, al encender el electroimán…",o:["aumenta un poco","disminuye un poco","no cambia"],a:0,e:"El aluminio es paramagnético: es atraído hacia el campo, hacia abajo."},
 {q:"Mide en la aplicación: ¿cuánto disminuye la masa aparente de la barra de bismuto con B ≈ 1 T? (mg, aproximadamente)",a:132,u:"mg",tol:0.12,e:"Δm = |χ|AB²/(2μ₀g) ≈ 1,66·10⁻⁴·1,96·10⁻⁵/(2·1,257·10⁻⁶·9,81) kg ≈ 0,13 g."},
 {q:"Mide en la aplicación: ¿qué signo tiene Δm para el agua?",o:["negativo","positivo","cero"],a:0,e:"El agua es diamagnética (χ ≈ −9·10⁻⁶)."},
 {make(){const s=qr(5,150)*(Math.random()<0.5?-1:1),A=1.963e-5,x=2*4e-7*Math.PI*9.81*s*1e-6/A*1e6+0.37;return{q:`Calcula: la pendiente de Δm(B²) para una barra con A = 1,963·10⁻⁵ m² es ${s} mg/T². ¿Cuánto vale χ (en 10⁻⁶), sabiendo que χ_aire = 0,37·10⁻⁶?`,a:x,u:"·10⁻⁶",tol:0.02,e:`χ = χ_aire + 2μ₀g·s/A = ${qf(x,3)}·10⁻⁶.`};}},
 {make(){const x=qr(20,200)/1e10,T=qr(280,350),mu=797.7*Math.sqrt(x*T);return{q:`Calcula: una sal tiene χ_mol = ${qf(x*1e8,3)}·10⁻⁸ m³/mol a T = ${T} K. ¿Cuánto vale μ_eff (en μ_B)?`,a:mu,u:"μ_B",tol:0.02,e:`μ_eff = 797,7·√(χ_mol·T) = ${qf(mu,3)} μ_B.`};}}
];
