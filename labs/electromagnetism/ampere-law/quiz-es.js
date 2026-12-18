// Preguntas del cuestionario para el laboratorio de la ley de Ampère (español).
const CR=1e4*1e-4*4e-7*Math.PI*2*Math.PI*50;   // V per ampere-turn
const QUIZ=[
 {q:"La tensión de una bobina de Rogowski cerrada alrededor del haz depende…",o:["solo de la corriente total enlazada por la bobina", "de la distancia del haz de hilos a la bobina", "de la forma del contorno que sigue la bobina"],a:0,
  e:"La bobina mide ∮B·dl, que por la ley de Ampère es μ₀ por la corriente encerrada, sea cual sea el contorno."},
 {q:"Si el haz de conductores está fuera del contorno cerrado, la circulación de B es…",o:["cero", "la misma que dentro", "el doble"],a:0,
  e:"Ninguna corriente atraviesa la superficie limitada por el contorno, así que ∮B·dl = 0, aunque B no sea nulo a lo largo del contorno."},
 {q:"Predice y luego comprueba: la bobina de Rogowski se enrolla dos veces alrededor del haz. La tensión…",o:["se duplica", "no cambia", "se reduce a la mitad"],a:0,
  e:"Al rodear la corriente dos veces, el contorno la encierra dos veces: ∮B·dl = 2μ₀NI."},
 {q:"Predice y luego comprueba: la bobina no está completamente cerrada (falta un tramo). La lectura…",o:["disminuye y depende de dónde está el haz", "queda exactamente igual, esté donde esté el haz", "se hace cero, esté donde esté el haz"],a:0,
  e:"Un contorno abierto no da la circulación completa; la contribución que falta depende de lo cerca que estén los conductores del hueco."},
 {q:`Mide en la aplicación: toma de 200 espiras, I = 1,00 A, bobina cerrada alrededor del haz. ¿Qué tensión marca el milivoltímetro?`,a:CR*200*1000,u:"mV",tol:0.05,e:`U = nS₀μ₀ωNI ≈ 0,395 mV por amperio-vuelta × 200 A ≈ ${qf(CR*200*1000,3)} mV (se acepta un 5%: el área de la espira difiere unos pocos por ciento).`},
 {q:`Mide en la aplicación: toma de 100 espiras, I = 1,50 A, bobina de Rogowski enrollada dos veces alrededor del haz. ¿Qué tensión lees?`,a:CR*2*100*1.5*1000,u:"mV",tol:0.05,e:`La corriente encerrada cuenta dos veces: U = C·2NI ≈ ${qf(CR*300*1000,3)} mV (se acepta un 5%).`},
 {make(){const N=[100,200,470][qr(0,2)],I=qr(10,200)/100,a=CR*N*I*1000;return{q:`Calcula: bobina de Rogowski con n = 10⁴ espiras/m y S₀ = 1 cm², a 50 Hz, alrededor de ${N} espiras por las que circula I = ${qf(I)} A. ¿Qué tensión eficaz se induce?`,a,u:"mV",tol:0.01,e:`U = nS₀μ₀ωNI = ${qf(a,3)} mV.`};}},
 {make(){const N=[100,200,470][qr(0,2)],I=qr(10,200)/100,r=qr(2,10),a=4e-7*Math.PI*N*I/(2*Math.PI*r/100)*1000;return{q:`Calcula: un haz de ${N} espiras con I = ${qf(I)} A; ¿cuánto vale el campo a r = ${r} cm del haz, tratado como una corriente rectilínea larga?`,a,u:"mT",tol:0.01,e:`∮B·dl = 2πrB = μ₀NI, así que B = μ₀NI/(2πr) = ${qf(a,3)} mT.`};}}
];
