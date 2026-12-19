// Preguntas del cuestionario para el laboratorio del efecto Zeeman (español).
const QUIZ=[
 {q:"¿Por qué la línea roja del cadmio se desdobla exactamente en tres componentes?",o:["ambos niveles tienen espín total nulo y el mismo factor g, así que las transiciones con ΔM = 0, ±1 tienen solo tres desplazamientos distintos","el átomo de cadmio tiene tres electrones de valencia","el étalon produce tres imágenes de cada anillo"],a:0,
  e:"Con el mismo g en ambos niveles, el desplazamiento depende solo de ΔM."},
 {q:"¿Por qué falta la componente π en la observación longitudinal?",o:["un dipolo que oscila paralelo a B no emite en la dirección en que oscila","el campo magnético absorbe la componente π","el agujero del polo es demasiado pequeño"],a:0,
  e:"Las ondas luminosas son transversales: un dipolo no radia a lo largo de su propio eje."},
 {q:"Predice y luego comprueba: duplicas el campo magnético (sin llegar a la saturación). ¿Qué ocurre con δ/Δ?",o:["se duplica","no cambia","se multiplica por cuatro"],a:0,
  e:"El desdoblamiento Δ(1/λ) = μ_B·B/(hc) es proporcional a B."},
 {q:"Predice y luego comprueba: al observar transversalmente la línea roja del cadmio, introduces un polarizador paralelo a B. ¿Qué anillos quedan?",o:["solo el anillo central (sin desplazar) de cada orden","solo los anillos interior y exterior","los tres, más débiles"],a:0,
  e:"La componente π está polarizada paralela a B; las componentes σ, perpendiculares."},
 {q:`Mide en la aplicación: ¿cuál es la pendiente de la recta Δ(1/λ) frente a B?`,a:0.467,u:"cm⁻¹/T",tol:0.04,e:`μ_B/(hc) ≈ 0,467 cm⁻¹/T.`},
 {q:`Mide en la aplicación: ¿cuántas componentes tiene la línea verde en observación transversal, sin polarizador, con un campo de unos 0,5 T?`,a:9,u:"",abs:0.1,e:`Nueve: tres π y seis σ (efecto Zeeman anómalo).`},
 {make(){const B=qr(2,15)/10,l=qr(400,700),dl=l*l*1e-9*9.274e-24*B/1.98645e-25*1e3;return{q:`Calcula: ¿cuánto se desplazan (en pm) las componentes σ de una línea de ${l} nm con efecto Zeeman normal en un campo de ${qf(B)} T?`,a:dl,u:"pm",tol:0.01,e:`Δλ = λ²·μ_B·B/(hc) = ${qf(dl,3)} pm.`};}},
 {make(){const r=qr(5,30)/100,d=qr(2,5),n=1.4567,s=r/(4*n*d/10);return{q:`Calcula: en un étalon con d = ${d} mm y n = 1,4567, el cociente δ/Δ entre las componentes σ del mismo orden es ${qf(r)}. ¿Cuál es el desplazamiento Δ(1/λ) de cada componente σ?`,a:s,u:"cm⁻¹",tol:0.01,e:`Δ(1/λ) = (δ/Δ)/(4nd) = ${qf(s,3)} cm⁻¹.`};}}
];
