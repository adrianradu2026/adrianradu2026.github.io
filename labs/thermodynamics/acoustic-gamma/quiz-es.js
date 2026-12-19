// Preguntas del cuestionario para el laboratorio del exponente adiabático por vía acústica (español).
const QCS=(g,M,T)=>Math.sqrt(g*8.31446*T/(M/1000));   // speed of sound (m/s), M in g/mol
const QUIZ=[
 {q:"¿Por qué la velocidad del sonido en un gas contiene el exponente adiabático γ?",o:["las compresiones y expansiones son demasiado rápidas para intercambiar calor", "el altavoz calienta el gas durante la medida", "las paredes del tubo están aisladas térmicamente de la sala"],a:0,
  e:"Para un gas ideal c² = γRT/M."},
 {q:"La distancia entre dos máximos vecinos del indicador de nivel es…",o:["media longitud de onda", "una longitud de onda", "un cuarto de longitud de onda"],a:0,
  e:"El indicador muestra la amplitud, así que los vientres de presión en oposición de fase aparecen ambos como máximos, separados λ/2."},
 {q:"Predice y luego comprueba: subes la frecuencia de 800 Hz a 1600 Hz. Los máximos a lo largo del tubo quedan…",o:["el doble de juntos", "el doble de separados", "igual de separados"],a:0,
  e:"λ = c/f, y la velocidad del sonido no depende de la frecuencia."},
 {q:"Predice y luego comprueba: CO₂ en lugar de N₂, misma frecuencia y temperatura. La separación entre máximos…",o:["disminuye: el sonido es más lento en CO₂", "aumenta: el sonido es más rápido en CO₂", "no cambia: depende solo de f"],a:0,
  e:"c = √(γRT/M): el CO₂ tiene mayor masa molar y menor γ."},
 {make(){const a=QCS(1.4,28.014,300)/1000/2*100;return{q:`Mide en la aplicación: N₂, 1000 Hz, 300 K. ¿Cuál es la distancia entre dos máximos vecinos?`,a,u:"cm",tol:0.03,e:`c = √(γRT/M) ≈ 353 m/s, así que λ/2 = c/(2f) ≈ ${qf(a,4)} cm (se acepta un 3%).`};}},
 {q:`Mide en la aplicación: CO₂. ¿Qué exponente adiabático obtienes?`,a:1.294,u:"",tol:0.04,e:`γ = M(2fd)²/(RT) ≈ 1,29 para el CO₂, donde d es la separación entre máximos (se acepta un 4%).`},
 {make(){const G=[[1.4,28.014,"N₂"],[1.294,44.01,"CO₂"],[1.667,39.948,"Ar"],[1.667,4.003,"He"]][qr(0,3)],T=qr(26,34)*10,a=QCS(G[0],G[1],T);return{q:`Calcula: ¿cuál es la velocidad del sonido en ${G[2]} (γ = ${qf(G[0])}, M = ${qf(G[1],5)} g/mol) a T = ${T} K? (R = 8,314 J/(mol·K))`,a,u:"m/s",tol:0.01,e:`c = √(γRT/M) = ${qf(a,4)} m/s.`};}},
 {make(){const G=[[1.4,28.014],[1.294,44.01],[1.667,39.948]][qr(0,2)],M=G[1],f=[800,1000,1250,1600][qr(0,3)],T=[280,300,320][qr(0,2)],d=Math.round(QCS(G[0],M,T)/f*5000)/100,a=M/1000*(2*f*d/100)**2/(8.31446*T);return{q:`Calcula: un gas con M = ${qf(M,5)} g/mol a T = ${T} K; con f = ${f} Hz los máximos están separados ${qf(d)} cm. ¿Cuánto vale γ?`,a,u:"",tol:0.01,e:`λ = 2d, c = λf, γ = Mc²/(RT) = ${qf(a,3)}.`};}}
];
