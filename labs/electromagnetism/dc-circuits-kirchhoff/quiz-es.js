// Preguntas del cuestionario del laboratorio de las leyes de Kirchhoff (español).
const QUIZ=[
 {q:"La primera ley de Kirchhoff (la suma de corrientes en un nudo es cero) expresa…",o:["la conservación de la carga eléctrica","la conservación de la energía","la ley de Ohm para un nudo"],a:0,
  e:"En régimen estacionario la carga no se acumula en el nudo: lo que entra sale."},
 {q:"Una corriente calculada con las leyes de Kirchhoff sale negativa. ¿Qué significa?",o:["su sentido real es el opuesto al elegido en el esquema","el circuito no cumple las leyes de Kirchhoff","el amperímetro se conectó mal"],a:0,
  e:"Los sentidos se eligen arbitrariamente al principio; el signo del resultado da el sentido real."},
 {q:"Predice y luego comprueba: con ambas fuentes activas, inicialmente en el mismo sentido, inviertes la polaridad de E₂. La corriente I₃ por R₃…",o:["disminuye (incluso puede cambiar de sentido)","aumenta","no cambia, R₃ no está en la rama de E₂"],a:0,
  e:"Por superposición, la contribución de E₂ a I₃ cambia de signo."},
 {q:"Predice y luego comprueba: con la carga R<sub>L</sub> y E<sub>Th</sub> positiva, aumentas R<sub>L</sub>. La tensión en la carga…",o:["sube hacia E<sub>Th</sub>","baja hacia cero","se mantiene constante"],a:0,
  e:"U = E<sub>Th</sub>·R<sub>L</sub>/(R<sub>L</sub> + R<sub>Th</sub>), que tiende a E<sub>Th</sub> en vacío."},
 {q:`Mide en la aplicación: ¿qué resistencia R<sub>Th</sub> del generador equivalente obtienes de la recta U(I)?`,a:68.8,u:"Ω",tol:0.05,e:`R<sub>Th</sub> = R₁R₂/(R₁ + R₂) ≈ 100·220/320 ≈ 69 Ω, con la dispersión dada por la tolerancia de las resistencias.`},
 {q:`Mide en la aplicación: con E₁ = 9 V y E₂ = 5 V (mismo sentido), ¿qué corriente I₃ mides?`,a:35.4,u:"mA",tol:0.05,e:`I₃ = (E₁/R₁ + E₂/R₂)/(1/R₁ + 1/R₂ + 1/R₃) / R₃ ≈ 35 mA.`},
 {make(){const E1=qr(4,12),E2=qr(2,10),R1=qr(5,15)*10,R2=qr(10,30)*10,R3=qr(5,20)*10,VA=(E1/R1+E2/R2)/(1/R1+1/R2+1/R3),a=VA/R3*1000;return{q:`Calcula: E₁ = ${E1} V con R₁ = ${R1} Ω, E₂ = ${E2} V con R₂ = ${R2} Ω (mismo sentido), R₃ = ${R3} Ω en la tercera rama. ¿Cuánto vale I₃?`,a,u:"mA",tol:0.01,e:`Potencial del nudo: V = (E₁/R₁ + E₂/R₂)/(1/R₁ + 1/R₂ + 1/R₃) = ${qf(VA,4)} V, así que I₃ = V/R₃ = ${qf(a,4)} mA.`};}},
 {make(){const E=qr(30,90)/10,R=qr(20,150),RL=qr(20,200),a=E*E*RL/((RL+R)**2)*1000;return{q:`Calcula: un generador equivalente con E<sub>Th</sub> = ${qf(E)} V y R<sub>Th</sub> = ${R} Ω alimenta una carga de ${RL} Ω. ¿Qué potencia recibe la carga?`,a,u:"mW",tol:0.01,e:`P = E²R<sub>L</sub>/(R<sub>L</sub> + R<sub>Th</sub>)² = ${qf(a,4)} mW (máxima para R<sub>L</sub> = R<sub>Th</sub>).`};}}
];
