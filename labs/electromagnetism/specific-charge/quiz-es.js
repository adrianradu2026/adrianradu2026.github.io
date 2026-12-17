// Preguntas del cuestionario para el laboratorio de la carga específica del electrón (español).
const EM=1.7588e11,KN=0.716*4e-7*Math.PI*130/0.15*1e3;   // C/kg; Helmholtz constant (mT/A)
const QUIZ=[
 {q:"¿Por qué la trayectoria de los electrones en el campo magnético uniforme es una circunferencia?",o:["la fuerza de Lorentz es perpendicular a la velocidad y de módulo constante", "los electrones son atraídos de vuelta por el ánodo del cañón de electrones", "el gas de la ampolla los frena y curva su trayectoria"],a:0,
  e:"evB = mv²/r, así que r = mv/(eB); la fuerza no realiza trabajo y la rapidez se mantiene constante."},
 {q:"De eU = mv²/2 y evB = mv²/r, la carga específica es…",o:["e/m = 2U/(B²r²)", "e/m = 2U/(Br)", "e/m = U/(2B²r²)"],a:0,
  e:"Se elimina la velocidad v entre las dos relaciones."},
 {q:"Predice y luego comprueba: tensión fija, corriente de las bobinas duplicada. El diámetro del círculo…",o:["se reduce a la mitad", "se duplica", "no cambia"],a:0,
  e:"r = mv/(eB) ∝ 1/B ∝ 1/I."},
 {q:"Predice y luego comprueba: corriente fija en las bobinas, tensión aumentada de 100 V a 300 V. El diámetro…",o:["aumenta unas 1,7 veces (√3)", "aumenta tres veces", "disminuye unas 1,7 veces (√3)"],a:0,
  e:"v ∝ √U, así que r ∝ √U."},
 {make(){const a=Math.sqrt(2*200/EM)/0.04/(KN*1e-3);return{q:`Mide en la aplicación: U = 200 V. ¿Qué corriente en las bobinas da un círculo de 8 cm de diámetro?`,a,u:"A",tol:0.06,e:`B = √(2U/(e/m))/r ≈ 1,19 mT e I = B/(0,780 mT/A) ≈ ${qf(a,3)} A (se acepta un 6%: la constante real de las bobinas y un pequeño campo parásito la desplazan unos pocos por ciento).`};}},
 {q:`Mide en la aplicación: tensión fija. ¿Cuál es el cociente entre las corrientes que dan diámetros de 6 cm y de 10 cm?`,a:10/6,u:"",tol:0.04,e:`I ∝ 1/r: el cociente es 10/6 ≈ 1,67 (se acepta un 4%).`},
 {make(){const U=qr(4,12)*25,I=qr(100,250)/100,B=KN*I*1e-3,a=Math.sqrt(2*U/EM)/B*100;return{q:`Calcula: U = ${U} V, I = ${qf(I)} A, constante de las bobinas 0,780 mT/A, e/m = 1,759 × 10¹¹ C/kg. ¿Cuál es el radio de la órbita?`,a,u:"cm",tol:0.01,e:`B = ${qf(B*1000,3)} mT, r = √(2U/(e/m))/B = ${qf(a,3)} cm.`};}},
 {make(){const U=qr(4,12)*25,d=qr(6,10),B=qr(90,180)/100,a=2*U/((B*1e-3)**2*(d/200)**2)/1e11;return{q:`Calcula: U = ${U} V, B = ${qf(B)} mT y un círculo de ${d} cm de diámetro. ¿Qué valor de e/m resulta?`,a,u:"× 10¹¹ C/kg",tol:0.01,e:`e/m = 2U/(B²r²) = ${qf(a,3)} × 10¹¹ C/kg, con r = d/2.`};}}
];
