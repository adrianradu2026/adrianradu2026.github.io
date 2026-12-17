// Preguntas del cuestionario para el laboratorio del método de Flammersfeld (español).
const QAR=Math.PI*0.005**2,QTP=(g,m,V)=>2*Math.PI*Math.sqrt(m/1000*V/1000/(g*(101325+9.81*m/1000/QAR)*QAR*QAR));   // tube section (m²); period (s) for m in g, V in L
const QUIZ=[
 {q:"El pistón oscila sobre el colchón de gas porque, al desplazarlo,…",o:["la presión del gas encerrado cambia y lo empuja de vuelta hacia el equilibrio", "la corriente de aire del tubo lo arrastra de vuelta hacia el centro", "las paredes del tubo actúan sobre él como un muelle elástico"],a:0,
  e:"Para pV<sup>γ</sup> constante, un desplazamiento x cambia la presión en −γpAx/V: la constante elástica es γpA²/V."},
 {q:"¿Por qué aparece el exponente adiabático en el periodo?",o:["las oscilaciones son demasiado rápidas para que el gas intercambie calor con las paredes", "el gas se calienta por el rozamiento del pistón con el tubo", "el depósito está aislado térmicamente de la sala"],a:0,
  e:"Un ciclo muy lento sería isotermo, y el exponente efectivo tendería a 1."},
 {q:"Predice y luego comprueba: depósito mayor (2 L en lugar de 0,6 L), mismo pistón y mismo gas. El periodo…",o:["aumenta, como √V", "disminuye", "no cambia"],a:0,
  e:"T = 2π√(mV/(γpA²)): un volumen mayor es un muelle más blando."},
 {q:"Predice y luego comprueba: argón en lugar de nitrógeno, mismas m y V. El periodo…",o:["disminuye: γ es mayor en un gas monoatómico", "aumenta: el argón es más pesado que el nitrógeno", "no cambia: depende solo de m y V"],a:0,
  e:"γ = 5/3 para Ar y 7/5 para N₂; T ∝ 1/√γ."},
 {make(){const a=QTP(1.4,12,1);return{q:`Mide en la aplicación: N₂, m = 12 g, V = 1 L. ¿Cuál es el periodo de las oscilaciones?`,a,u:"s",tol:0.03,e:`T = 2π√(mV/(γpA²)) con p = p₀ + mg/A ≈ 102,8 kPa y A = π(5 mm)²: T ≈ ${qf(a,3)} s (se acepta un 3%; cronometra muchos ciclos).`};}},
 {q:`Mide en la aplicación: argón. ¿Qué exponente adiabático obtienes?`,a:1.667,u:"",tol:0.04,e:`γ = 4π²mV/(pA²T²) ≈ 1,67 para el argón (se acepta un 4%).`},
 {make(){const G=[[1.4,"N₂"],[1.294,"CO₂"],[1.667,"Ar"]][qr(0,2)],m=[8,12,16,20][qr(0,3)],V=[0.6,1,1.5,2][qr(0,3)],a=QTP(G[0],m,V);return{q:`Calcula: ${G[1]} (γ = ${qf(G[0])}), pistón de ${m} g, radio del tubo 5 mm, depósito de ${qf(V)} L, presión atmosférica 101325 Pa. ¿Cuál es el periodo? (g = 9,81 m/s²)`,a,u:"s",tol:0.01,e:`p = p₀ + mg/A y T = 2π√(mV/(γpA²)) = ${qf(a,3)} s.`};}},
 {make(){const m=[8,12,16,20][qr(0,3)],V=[0.6,1,1.5,2][qr(0,3)],g0=qr(125,167)/100,T=Math.round(QTP(g0,m,V)*1000)/1000,p=101325+9.81*m/1000/QAR,a=4*Math.PI**2*m/1000*V/1000/(p*QAR*QAR*T*T);return{q:`Calcula: pistón de ${m} g, radio del tubo 5 mm, V = ${qf(V)} L, p₀ = 101325 Pa; el periodo medido es ${qf(T,4)} s. ¿Cuánto vale γ?`,a,u:"",tol:0.01,e:`γ = 4π²mV/(pA²T²) = ${qf(a,3)}, con p = p₀ + mg/A.`};}}
];
