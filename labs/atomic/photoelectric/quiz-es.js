// Preguntas del cuestionario para el laboratorio del efecto fotoeléctrico (español).
const QUIZ=[
 {q:"La tensión de frenado que anula la fotocorriente depende de…",o:["la frecuencia de la luz y del fotocátodo, no de la intensidad", "la intensidad de la luz, no de su frecuencia", "el área del ánodo y de su distancia al cátodo"],a:0,
  e:"eU₀ = hν − W: cada electrón toma la energía de un solo fotón."},
 {q:"La luz de frecuencia inferior al umbral del fotocátodo…",o:["no arranca electrones, por intensa que sea", "arranca electrones si es suficientemente intensa", "arranca electrones tras una exposición suficientemente larga"],a:0,
  e:"Un fotón con hν < W no puede liberar un electrón, y los fotones no suman sus energías."},
 {q:"Predice y luego comprueba: abres el iris (más luz), mismo filtro. La fotocorriente a tensión cero y la tensión de corte…",o:["la corriente aumenta, la tensión de corte no cambia", "ambas aumentan", "la corriente no cambia, la tensión de corte aumenta"],a:0,
  e:"Más fotones arrancan más electrones, pero cada electrón tiene la misma energía máxima."},
 {q:"Predice y luego comprueba: cambias el filtro de amarillo (578 nm) a ultravioleta (365 nm). La tensión de corte…",o:["aumenta", "disminuye", "no cambia"],a:0,
  e:"Menor longitud de onda significa mayor frecuencia: U₀ = (hν − W)/e crece más de 1 V."},
 {q:`Mide en la aplicación: de la pendiente de la recta U₀(ν) para un fotocátodo, ¿qué valor de la constante de Planck obtienes?`,a:6.626,u:"× 10⁻³⁴ J·s",tol:0.06,e:`h = e·pendiente ≈ 6,63 × 10⁻³⁴ J·s (se acepta un 6%).`},
 {q:`Mide en la aplicación: fotocátodo de sodio. ¿Qué trabajo de extracción obtienes de la ordenada en el origen de la recta?`,a:2.29,u:"eV",tol:0.06,e:`W ≈ 2,29 eV para el sodio (se acepta un 6%).`},
 {make(){const l=[365.0,404.7,435.8,546.1][qr(0,3)],W=qr(140,220)/100,a=1239.84/l-W;return{q:`Calcula: luz con λ = ${qf(l,4)} nm incide sobre un fotocátodo con W = ${qf(W)} eV. ¿Qué tensión de frenado anula la fotocorriente?`,a,u:"V",tol:0.015,e:`U₀ = (hc/λ − W)/e = ${qf(a,3)} V, con hc = 1239,84 eV·nm.`};}},
 {make(){const W=qr(140,480)/100,a=1239.84/W;return{q:`Calcula: ¿cuál es la longitud de onda umbral de un metal con trabajo de extracción W = ${qf(W)} eV?`,a,u:"nm",tol:0.01,e:`λ₀ = hc/W = ${qf(a,4)} nm.`};}}
];
