// Preguntas del cuestionario para la aplicación de la distribución de Maxwell (español).
const KB=1.380649e-23,NA=6.02214076e23,GAS={H2:2.016,He:4.0026,CH4:16.043,N2:28.014,O2:31.998,Ar:39.948,CO2:44.009},
 VP=(M,T)=>Math.sqrt(2*KB*T*NA/(M*1e-3)),
 ERF=x=>{const t=1/(1+0.5*x);return 1-t*Math.exp(-x*x-1.26551223+t*(1.00002368+t*(0.37409196+t*(0.09678418+t*(-0.18628806+t*(0.27886807+t*(-1.13520398+t*(1.48851587+t*(-0.82215223+t*0.17087277)))))))));},
 PC=x=>ERF(x)-2/Math.sqrt(Math.PI)*x*Math.exp(-x*x);   // P(speed < x·vp)
const QUIZ=[
 {q:'Cuando aumenta la temperatura del gas, la curva de Maxwell f(v)…',o:['se desplaza hacia velocidades mayores y se hace más baja y más ancha','se desplaza hacia velocidades mayores y se hace más alta','conserva su forma; solo cambia el número de moléculas'],a:0,
  e:'Las velocidades características crecen como √T; como el área bajo f(v) es siempre 1 (es una densidad de probabilidad), una curva más ancha debe ser también más baja.'},
 {q:'Las tres velocidades características están en el orden…',o:['v<sub>p</sub> < ⟨v⟩ < v<sub>rms</sub>','⟨v⟩ < v<sub>p</sub> < v<sub>rms</sub>','v<sub>rms</sub> < ⟨v⟩ < v<sub>p</sub>'],a:0,
  e:'v<sub>p</sub> : ⟨v⟩ : v<sub>rms</sub> = √2 : √(8/π) : √3 = 1 : 1,128 : 1,225, para cualquier gas y temperatura. La larga cola de la distribución hacia velocidades altas eleva la media y sobre todo el valor cuadrático medio por encima del máximo.'},
 {q:'Predice y luego comprueba: a la misma temperatura, comparadas con las de O<sub>2</sub> (32 g/mol), las moléculas de H<sub>2</sub> (2 g/mol) son en promedio…',o:['4 veces más rápidas','16 veces más rápidas','igual de rápidas, ya que T es la misma'],a:0,
  e:'A la misma T la energía cinética media es la misma, así que las velocidades son proporcionales a 1/√M: √(32/2) = 4.'},
 {q:'Predice y luego comprueba con «Extraer moléculas»: al aumentar el número N de moléculas extraídas, la fracción encontrada en [v<sub>1</sub>, v<sub>2</sub>]…',o:['se acerca a la probabilidad exacta, con fluctuaciones que disminuyen como 1/√N','permanece lejos del valor exacto','se hace exactamente igual a él tras unos cientos de moléculas'],a:0,
  e:'Es una muestra aleatoria: la desviación respecto a P es del orden de √(P(1 − P)/N), así que con 100 veces más moléculas se hace unas 10 veces menor, pero nunca desaparece del todo.'},
 {make(){const v=Math.sqrt(3*KB*500*NA/(GAS.N2*1e-3));return{q:'Mide en la aplicación: N<sub>2</sub>, T = 500 K. ¿Cuál es la velocidad cuadrática media v<sub>rms</sub>?',a:v,u:'m/s',tol:0.01,
  e:`v<sub>rms</sub> = √(3k<sub>B</sub>T/m) = √(3RT/M) ≈ ${qf(v)} m/s (se acepta un 1%).`};}},
 {make(){const P=PC(420/VP(GAS.N2,300));return{q:'Mide en la aplicación: N<sub>2</sub>, T = 300 K, v<sub>1</sub> = 0, v<sub>2</sub> = 420 m/s. ¿Cuál es la probabilidad P(v<sub>1</sub>, v<sub>2</sub>)?',a:P,u:'',abs:0.005,
  e:`v<sub>2</sub> está cerca de v<sub>p</sub> ≈ 422 m/s; P(v < x v<sub>p</sub>) = erf(x) − (2/√π)x e<sup>−x²</sup> ≈ ${qf(P,3)} (se acepta ±0,005). Menos de la mitad de las moléculas son más lentas que la velocidad más probable.`};}},
 {make(){const g=Object.keys(GAS)[qr(0,6)],T=qr(5,200)*10,v=VP(GAS[g],T);return{q:`Calcula: ¿cuál es la velocidad más probable v<sub>p</sub> de las moléculas de ${g.replace(/(\d)/,'<sub>$1</sub>')} (M = ${qf(GAS[g],5)} g/mol) a T = ${T} K?`,a:v,u:'m/s',tol:0.01,
  e:`v<sub>p</sub> = √(2k<sub>B</sub>T/m) = √(2RT/M) = ${qf(v)} m/s.`};}},
 {make(){const g=Object.keys(GAS)[qr(0,6)],T=qr(5,200)*10,v=VP(GAS[g],T)*2/Math.sqrt(Math.PI);return{q:`Calcula: ¿cuál es la velocidad media ⟨v⟩ de las moléculas de ${g.replace(/(\d)/,'<sub>$1</sub>')} (M = ${qf(GAS[g],5)} g/mol) a T = ${T} K?`,a:v,u:'m/s',tol:0.01,
  e:`⟨v⟩ = √(8k<sub>B</sub>T/(πm)) = √(8RT/(πM)) = ${qf(v)} m/s.`};}}
];
