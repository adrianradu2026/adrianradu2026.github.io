// Preguntas del cuestionario para el laboratorio del campo de espiras y bobinas (español).
const MU=4e-7*Math.PI;
const QUIZ=[
 {q:"En el eje de una espira circular, lejos de ella (z ≫ R), el campo disminuye como…",o:["1/z³", "1/z", "1/z²"],a:0,
  e:"B = μ₀NIR²/[2(R² + z²)<sup>3/2</sup>] → μ₀NIR²/(2z³): a gran distancia la espira se comporta como un dipolo magnético."},
 {q:"En los extremos de un solenoide largo, el campo en el eje es…",o:["aproximadamente la mitad del campo en el centro", "prácticamente cero", "el mismo que el campo en el centro"],a:0,
  e:"B = (μ₀NI/2L)(cos α₁ + cos α₂); en un extremo un ángulo vale 90° y el otro casi 0°, así que B ≈ μ₀NI/(2L)."},
 {q:"Predice y luego comprueba: mismos N e I, radio de la espira de 3 cm en lugar de 6 cm. El campo en el centro…",o:["se duplica", "se reduce a la mitad", "no cambia"],a:0,
  e:"B = μ₀NI/(2R): una espira más pequeña tiene el hilo más cerca del centro."},
 {q:"Predice y luego comprueba: un solenoide con el doble de espiras (misma longitud), misma corriente. El campo en el centro…",o:["se duplica", "no cambia", "se hace cuatro veces mayor"],a:0,
  e:"B ∝ N/L: el campo es proporcional al número de espiras por unidad de longitud."},
 {q:`Mide en la aplicación: espiras R = 6 cm, N = 3, I = 4,00 A, sonda en el centro. ¿Cuánto vale B (error de cero restado)?`,a:MU*3*4/(2*0.06)*1000,u:"mT",tol:0.03,e:`B = μ₀NI/(2R) ≈ ${qf(MU*12/0.12*1000,3)} mT (se acepta un 3%).`},
 {q:`Mide en la aplicación: solenoide de 300 espiras (longitud 16 cm, diámetro 2,6 cm), I = 2,00 A, sonda en el centro. ¿Cuánto vale B?`,a:MU*300*2/Math.sqrt(0.16**2+4*0.013**2)*1000,u:"mT",tol:0.03,e:`B = μ₀NI/√(L² + 4R²) ≈ ${qf(MU*600/Math.sqrt(0.0256+0.000676)*1000,3)} mT (se acepta un 3%).`},
 {make(){const N=qr(1,10),R=qr(2,10),I=qr(1,5),z=qr(0,10),a=MU*N*I*(R/100)**2/(2*((R/100)**2+(z/100)**2)**1.5)*1000;return{q:`Calcula: por una bobina plana de N = ${N} espiras de radio R = ${R} cm circula I = ${I} A. ¿Cuánto vale B en su eje a z = ${z} cm del centro?`,a,u:"mT",tol:0.01,e:`B = μ₀NIR²/[2(R² + z²)<sup>3/2</sup>] = ${qf(a,3)} mT.`};}},
 {make(){const N=qr(1,10)*100,L=qr(20,60),I=qr(1,5),a=MU*N*I/(L/100)*1000;return{q:`Calcula: por un solenoide largo de ${N} espiras y ${L} cm de longitud circula I = ${I} A. ¿Cuánto vale el campo en su interior, lejos de los extremos?`,a,u:"mT",tol:0.01,e:`B = μ₀NI/L = ${qf(a,3)} mT.`};}}
];
