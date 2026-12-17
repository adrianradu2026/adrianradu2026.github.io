// Preguntas del cuestionario para el laboratorio de la espectroscopia beta (español).
const QPT=t=>Math.sqrt(t*t+2*t*511.0),QTK=p=>Math.sqrt(p*p+511.0*511.0)-511.0;   // pc from T and T from pc (keV)
const QUIZ=[
 {q:"El espectro de energía de los electrones emitidos en la desintegración β es continuo porque…",o:["la energía de la desintegración se reparte entre el electrón y un antineutrino", "los electrones pierden cantidades distintas de energía dentro de la fuente", "los núcleos de la fuente tienen masas algo distintas"],a:0,
  e:"Solo la suma de las dos energías es fija; el electrón puede tomar cualquier valor hasta la energía máxima T₀."},
 {q:"El espectrómetro magnético clasifica los electrones por…",o:["momento lineal: solo los que tienen p = eBρ llegan al contador", "carga: solo los que tienen la carga −e llegan al contador", "tiempo de vuelo: solo los más rápidos llegan al contador"],a:0,
  e:"Para ρ = 50 mm, pc (keV) = 14,99·B (mT); la energía cinética se obtiene de T = √(p²c² + m²c⁴) − mc²."},
 {q:"Predice y luego comprueba: fuente de ²⁰⁴Tl, corriente del electroimán aumentada paso a paso. La tasa de recuento…",o:["sube, pasa por un máximo y luego cae al fondo", "sube sin límite, en proporción a la corriente", "se mantiene constante, sea cual sea la corriente del electroimán"],a:0,
  e:"El espectro es una joroba ancha que termina en el momento máximo, correspondiente a T₀."},
 {q:"Predice y luego comprueba: en el espectro del ¹³⁷Cs aparecen, además del espectro continuo,…",o:["picos estrechos: los electrones de conversión interna", "ninguna otra estructura, como en el ²⁰⁴Tl", "un segundo espectro continuo de la misma altura"],a:0,
  e:"El núcleo excitado de ¹³⁷Ba puede ceder sus 661,7 keV directamente a un electrón K o L, que sale con una energía bien definida (624,2 keV para K)."},
 {q:`Mide en la aplicación: ²⁰⁴Tl. ¿Qué energía máxima T₀ obtienes?`,a:763.4,u:"keV",tol:0.07,e:`T₀ = 763 keV para el ²⁰⁴Tl (se acepta un 7%).`},
 {q:`Mide en la aplicación: ¹³⁷Cs. ¿Cuál es la energía cinética de los electrones del pico principal de conversión?`,a:624.2,u:"keV",tol:0.04,e:`La línea de conversión K: T = 661,7 keV − 37,4 keV (energía de enlace) ≈ 624 keV (se acepta un 4%).`},
 {make(){const B=qr(20,180),a=14.99*B;return{q:`Calcula: radio de la órbita 50 mm, B = ${B} mT. ¿Cuánto vale pc para los electrones que llegan al contador? (pc en keV = 14,99·B en mT)`,a,u:"keV",tol:0.01,e:`pc = 14,99 × ${B} = ${qf(a,4)} keV.`};}},
 {make(){const p=qr(30,250)*10,a=QTK(p);return{q:`Calcula: un electrón tiene pc = ${p} keV. ¿Cuál es su energía cinética? (mc² = 511,0 keV)`,a,u:"keV",tol:0.01,e:`T = √((pc)² + (mc²)²) − mc² = ${qf(a,4)} keV.`};}}
];
