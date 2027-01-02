// Preguntas del cuestionario para el cable coaxial (español).
const QUIZ=[
 {q:"¿Qué le ocurre a un impulso en el extremo en cortocircuito de un cable?",o:["se refleja invertido","se refleja con el mismo signo","se absorbe por completo"],a:0,e:"Γ = (0 − Z₀)/(0 + Z₀) = −1."},
 {q:"¿De qué depende la velocidad de propagación en un cable coaxial?",o:["de la permitividad del aislante","del diámetro del cable","de la tensión del impulso"],a:0,e:"v = c/√ε<sub>r</sub>."},
 {q:"Predice y luego comprueba: con una resistencia igual a Z₀ en el extremo, el eco…",o:["desaparece","se duplica","se invierte"],a:0,e:"Γ = 0: el cable está adaptado."},
 {q:"Predice y luego comprueba: si duplicas la longitud del cable, el retardo del eco…",o:["se duplica","no cambia","se multiplica por cuatro"],a:0,e:"Δt = 2L/v."},
 {q:"Mide en la aplicación: ¿cuál es el retardo del eco en el cable RG-58 de 20 m (ns)? (aproximadamente)",a:202,u:"ns",tol:0.04,e:"Δt = 2L/v ≈ 40 m/(0,66·3·10⁸ m/s) ≈ 200 ns."},
 {q:"Mide en la aplicación: ¿qué impedancia característica tiene el cable RG-59 (Ω)? (aproximadamente)",a:75,u:"Ω",tol:0.05,e:"El eco desaparece para R ≈ 75 Ω."},
 {make(){const L=qr(10,100),dt=qr(95,125)*L/10,v=2*L/(dt*1e-9)/1e8;return{q:`Calcula: el eco del extremo de un cable de ${L} m llega tras ${qf(dt,4)} ns. ¿Cuánto vale la velocidad de propagación (en 10⁸ m/s)?`,a:v,u:"·10⁸ m/s",tol:0.01,e:`v = 2L/Δt = ${qf(v,4)}·10⁸ m/s.`};}},
 {make(){const Z=[50,75,93][qr(0,2)],R=qr(10,200),G=(R-Z)/(R+Z);return{q:`Calcula: el coeficiente de reflexión de un cable con Z₀ = ${Z} Ω terminado en R = ${R} Ω.`,a:G,u:"",abs:0.01,e:`Γ = (R − Z₀)/(R + Z₀) = ${qf(G,3)}.`};}}
];
