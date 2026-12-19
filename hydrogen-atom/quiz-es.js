// Preguntas del cuestionario de la aplicación sobre el átomo de hidrógeno (español).
const QUIZ=[
 {q:"¿Por qué las líneas de una serie se amontonan hacia un límite?",o:["los niveles superiores se acercan entre sí hacia la energía cero","el átomo se ioniza","los fotones tienen la misma frecuencia"],a:0,e:"E_n ∝ −1/n²: las diferencias entre niveles altos son cada vez menores."},
 {q:"¿Cuántas superficies nodales tiene en total un orbital de número cuántico principal n?",o:["n − 1","n","n²"],a:0,e:"n − l − 1 nodos radiales más l angulares."},
 {q:"Predice y luego comprueba: respecto al hidrógeno, la línea Hα del deuterio tiene una longitud de onda…",o:["algo menor","algo mayor","la mitad"],a:0,e:"La mayor masa reducida aumenta la constante de Rydberg un 0,027 %."},
 {q:"Predice y luego comprueba: para el He⁺, la energía de ionización respecto al hidrógeno es…",o:["4 veces mayor","2 veces mayor","la misma"],a:0,e:"E ∝ Z², y Z = 2."},
 {q:"Mide en la aplicación: ¿cuál es la longitud de onda de la línea Hβ (4 → 2) del hidrógeno, en vacío (nm)?",a:486.27,u:"nm",tol:0.002,e:"1/λ = R_H·(1/4 − 1/16)."},
 {q:"Mide en la aplicación: ¿cuál es el radio más probable del orbital 2p del hidrógeno (en a₀)?",a:4,u:"a₀",tol:0.02,e:"Para l = n − 1 el máximo de r²R² está en n²a₀ = 4a₀."},
 {make(){const nf=qr(1,3),ni=nf+qr(1,4),l=1e9/(10967758*(1/(nf*nf)-1/(ni*ni)));return{q:`Calcula: la longitud de onda de la transición ${ni} → ${nf} en el hidrógeno (R_H = 1,09678·10⁷ m⁻¹), en nm.`,a:l,u:"nm",tol:0.005,e:`1/λ = R_H·(1/${nf*nf} − 1/${ni*ni}); λ = ${qf(l,5)} nm.`};}},
 {make(){const n=qr(2,6),l=qr(0,n-1),r=(3*n*n-l*(l+1))/2;return{q:`Calcula: el radio medio del orbital del hidrógeno con n = ${n} y l = ${l} (en a₀).`,a:r,u:"a₀",tol:0.01,e:`⟨r⟩ = [3n² − l(l + 1)]/2 = ${qf(r,4)} a₀.`};}}
];
