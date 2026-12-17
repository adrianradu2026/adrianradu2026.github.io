// Preguntas del cuestionario para el laboratorio de la ley de Planck (español).
const QUIZ=[
 {q:"El espectro de la radiación térmica de un cuerpo negro depende…",o:["solo de su temperatura", "del material del que está hecho", "de su forma"],a:0,
  e:"La ley de Planck contiene solo la temperatura y constantes universales; un cuerpo real, como el wolframio, difiere por su emisividad."},
 {q:"Cuando la temperatura aumenta, el máximo de la curva de Planck…",o:["se desplaza hacia longitudes de onda más cortas", "se desplaza hacia longitudes de onda más largas", "no se mueve; solo crece su altura"],a:0,
  e:"λ<sub>máx</sub>T = 2898 µm·K."},
 {q:"Predice y luego comprueba: tensión de la lámpara aumentada de 6 V a 12 V. La señal a través del filtro de 450 nm, comparada con la del filtro de 1600 nm,…",o:["crece mucho más", "crece menos", "crece en el mismo factor"],a:0,
  e:"A longitudes de onda cortas la radiancia depende de la temperatura casi exponencialmente, e<sup>−hc/(λkT)</sup>; en el infrarrojo la dependencia es mucho más débil."},
 {q:"Predice y luego comprueba: con la rueda en la posición opaca, el instrumento marca…",o:["una pequeña señal S₀, que hay que restar de todas las lecturas", "exactamente cero, así que no hay que restar nada", "la señal más grande, porque ningún filtro absorbe la luz"],a:0,
  e:"El detector también ve la radiación del entorno y tiene una deriva propia."},
 {q:`Mide en la aplicación: lámpara a 12 V. ¿Qué temperatura del filamento obtienes?`,a:3150,u:"K",tol:0.06,e:`Unos 3150 K (se acepta un 6%).`},
 {q:`Mide en la aplicación: lámpara a 6 V. ¿Qué temperatura del filamento obtienes?`,a:2400,u:"K",tol:0.06,e:`Unos 2400 K (se acepta un 6%).`},
 {make(){const T=qr(20,60)*100,a=2897.8e3/T;return{q:`Calcula: ¿a qué longitud de onda está el máximo del espectro de un cuerpo negro a T = ${T} K?`,a,u:"nm",tol:0.01,e:`λ<sub>máx</sub> = 2897,8 µm·K/T = ${qf(a,4)} nm.`};}},
 {make(){const T1=qr(20,28)*100,T2=T1+qr(2,8)*100,a=Math.pow(T2/T1,4);return{q:`Calcula: la temperatura de un filamento sube de ${T1} K a ${T2} K. ¿En qué factor aumenta la potencia total radiada (ley de Stefan–Boltzmann)?`,a,u:"",tol:0.01,e:`P ∝ T⁴: (T₂/T₁)⁴ = ${qf(a,3)}.`};}}
];
