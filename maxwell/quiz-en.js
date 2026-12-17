// Quiz questions for the Maxwell distribution app (English).
const KB=1.380649e-23,NA=6.02214076e23,GAS={H2:2.016,He:4.0026,CH4:16.043,N2:28.014,O2:31.998,Ar:39.948,CO2:44.009},
 VP=(M,T)=>Math.sqrt(2*KB*T*NA/(M*1e-3)),
 ERF=x=>{const t=1/(1+0.5*x);return 1-t*Math.exp(-x*x-1.26551223+t*(1.00002368+t*(0.37409196+t*(0.09678418+t*(-0.18628806+t*(0.27886807+t*(-1.13520398+t*(1.48851587+t*(-0.82215223+t*0.17087277)))))))));},
 PC=x=>ERF(x)-2/Math.sqrt(Math.PI)*x*Math.exp(-x*x);   // P(speed < x·vp)
const QUIZ=[
 {q:'When the temperature of the gas increases, the Maxwell curve f(v)…',o:['shifts to higher speeds and becomes lower and wider','shifts to higher speeds and becomes taller','keeps its shape; only the number of molecules changes'],a:0,
  e:'The characteristic speeds grow as √T; since the area under f(v) is always 1 (it is a probability density), a wider curve must also be lower.'},
 {q:'The three characteristic speeds are in the order…',o:['v<sub>p</sub> < ⟨v⟩ < v<sub>rms</sub>','⟨v⟩ < v<sub>p</sub> < v<sub>rms</sub>','v<sub>rms</sub> < ⟨v⟩ < v<sub>p</sub>'],a:0,
  e:'v<sub>p</sub> : ⟨v⟩ : v<sub>rms</sub> = √2 : √(8/π) : √3 = 1 : 1.128 : 1.225, for any gas and temperature. The long tail of the distribution at high speeds pulls the mean and especially the rms value above the maximum.'},
 {q:'Predict, then check: at the same temperature, compared with O<sub>2</sub> (32 g/mol), the H<sub>2</sub> molecules (2 g/mol) are on average…',o:['4 times faster','16 times faster','just as fast, since T is the same'],a:0,
  e:'At the same T the mean kinetic energy is the same, so the speeds scale as 1/√M: √(32/2) = 4.'},
 {q:'Predict, then check with “Draw molecules”: as the number N of drawn molecules grows, the fraction found in [v<sub>1</sub>, v<sub>2</sub>]…',o:['approaches the exact probability, with fluctuations decreasing as 1/√N','stays far from the exact value','becomes exactly equal to it after a few hundred molecules'],a:0,
  e:'It is a random sample: the deviation from P is of order √(P(1 − P)/N), so with 100 times more molecules it becomes about 10 times smaller, but it never vanishes exactly.'},
 {make(){const v=Math.sqrt(3*KB*500*NA/(GAS.N2*1e-3));return{q:'Measure in the app: N<sub>2</sub>, T = 500 K. What is the root mean square speed v<sub>rms</sub>?',a:v,u:'m/s',tol:0.01,
  e:`v<sub>rms</sub> = √(3k<sub>B</sub>T/m) = √(3RT/M) ≈ ${qf(v)} m/s (accepted within 1%).`};}},
 {make(){const P=PC(420/VP(GAS.N2,300));return{q:'Measure in the app: N<sub>2</sub>, T = 300 K, v<sub>1</sub> = 0, v<sub>2</sub> = 420 m/s. What is the probability P(v<sub>1</sub>, v<sub>2</sub>)?',a:P,u:'',abs:0.005,
  e:`v<sub>2</sub> is close to v<sub>p</sub> ≈ 422 m/s; P(v < x v<sub>p</sub>) = erf(x) − (2/√π)x e<sup>−x²</sup> ≈ ${qf(P,3)} (accepted within ±0.005). Less than half of the molecules are slower than the most probable speed.`};}},
 {make(){const g=Object.keys(GAS)[qr(0,6)],T=qr(5,200)*10,v=VP(GAS[g],T);return{q:`Calculate: what is the most probable speed v<sub>p</sub> of the ${g.replace(/(\d)/,'<sub>$1</sub>')} molecules (M = ${qf(GAS[g],5)} g/mol) at T = ${T} K?`,a:v,u:'m/s',tol:0.01,
  e:`v<sub>p</sub> = √(2k<sub>B</sub>T/m) = √(2RT/M) = ${qf(v)} m/s.`};}},
 {make(){const g=Object.keys(GAS)[qr(0,6)],T=qr(5,200)*10,v=VP(GAS[g],T)*2/Math.sqrt(Math.PI);return{q:`Calculate: what is the mean speed ⟨v⟩ of the ${g.replace(/(\d)/,'<sub>$1</sub>')} molecules (M = ${qf(GAS[g],5)} g/mol) at T = ${T} K?`,a:v,u:'m/s',tol:0.01,
  e:`⟨v⟩ = √(8k<sub>B</sub>T/(πm)) = √(8RT/(πM)) = ${qf(v)} m/s.`};}}
];
