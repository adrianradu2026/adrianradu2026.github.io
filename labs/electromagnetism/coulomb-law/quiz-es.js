// Preguntas del cuestionario para el laboratorio de la fuerza electrostática (español).
const E0=8.8541878e-12,G=9.80665,MF=(r,d,U)=>E0*Math.PI*(r/100)**2*(U*1e3)**2/(2*(d/1000)**2)/G*1000;   // apparent mass in g
const QUIZ=[
 {q:"La fuerza de atracción entre las placas de un condensador plano es F = ε₀SU²/(2d²). El factor 1/2 aparece porque…",o:["cada placa está en el campo E/2 producido solo por la otra placa", "solo la mitad de la carga de cada placa es libre", "las placas son circulares, no cuadradas, así que el área es menor"],a:0,
  e:"El campo E = U/d entre las placas es la suma de los campos de las dos placas; sobre una placa no actúa su propio campo."},
 {q:"Si duplicas la tensión con la separación fija, la fuerza…",o:["se hace cuatro veces mayor", "se hace dos veces mayor", "queda exactamente igual"],a:0,
  e:"F ∝ U²: tanto la carga como el campo son proporcionales a U."},
 {q:"Predice y luego comprueba: misma tensión, separación duplicada. El aumento de la masa aparente…",o:["se hace cuatro veces menor", "se hace dos veces menor", "queda exactamente igual"],a:0,
  e:"F ∝ 1/d²."},
 {q:"Predice y luego comprueba: las placas mayores (radio 8 cm en lugar de 6 cm), mismas U y d. La fuerza…",o:["aumenta unas 1,8 veces", "no cambia", "aumenta unas 1,3 veces"],a:0,
  e:"F ∝ S ∝ r²: (8/6)² ≈ 1,78."},
 {make(){const a=MF(6,4,3);return{q:`Mide en la aplicación: placas de 6 cm de radio, separación 4 mm, U = 3,0 kV. ¿Cuál es el aumento de la lectura de la balanza m − m₀?`,a,u:"g",tol:0.07,e:`F = ε₀SU²/(2d²) ≈ 28 mN, es decir, Δm = F/g ≈ ${qf(a,3)} g (se acepta un 7%: los campos de borde y un pequeño error de separación añaden unos pocos por ciento).`};}},
 {q:`Mide en la aplicación: placas y separación fijas; ¿cuál es el cociente entre las lecturas Δm a 4 kV y a 2 kV?`,a:4,u:"",tol:0.06,e:`F ∝ U², así que el cociente es 4 (se acepta un 6%).`},
 {make(){const r=[6,8][qr(0,1)],d=qr(2,6),U=qr(10,50)/10,a=MF(r,d,U);return{q:`Calcula: placas de ${r} cm de radio, separación ${d} mm, U = ${qf(U)} kV. ¿Qué aumento de masa aparente marca la balanza? (g = 9,807 m/s²)`,a,u:"g",tol:0.01,e:`Δm = ε₀πr²U²/(2d²g) = ${qf(a,3)} g.`};}},
 {make(){const r=[6,8][qr(0,1)],d=qr(2,6),s=E0*(1+qr(-5,5)/100)*Math.PI*(r/100)**2/(2*(d/1000)**2),a=2*s*(d/1000)**2/(Math.PI*(r/100)**2)*1e12;return{q:`Calcula: para placas de ${r} cm de radio a ${d} mm, la recta F frente a U² tiene pendiente ${qf(s,4)} N/V². ¿Qué valor de ε₀ resulta?`,a,u:"× 10⁻¹² F/m",tol:0.01,e:`ε₀ = 2d²·pendiente/S = ${qf(a,4)} × 10⁻¹² F/m.`};}}
];
