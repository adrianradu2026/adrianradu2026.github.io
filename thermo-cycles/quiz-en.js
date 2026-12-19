// Quiz questions for the thermodynamic cycles app (English).
const QUIZ=[
 {q:"What does the efficiency of a Carnot cycle depend on?",o:["only on the temperatures of the two sources","on the gas used","on the volume ratio along the isotherm"],a:0,
  e:"η = 1 − T<sub>cold</sub>/T<sub>hot</sub>, for any working substance."},
 {q:"What does the area enclosed by the cycle in the p–V diagram represent?",o:["the work done per cycle","the heat received from the hot source","the change in internal energy"],a:0,
  e:"W = ∮p dV; in the T–S diagram the same value appears as the area ∮T dS."},
 {q:"Predict, then check: you raise the compression ratio of the Otto cycle from 8 to 12. The efficiency…",o:["increases","decreases","stays the same"],a:0,
  e:"η = 1 − r<sup>1−γ</sup> grows with r."},
 {q:"Predict, then check: you remove the regenerator from the Stirling cycle. The efficiency…",o:["drops below Carnot’s","stays equal to Carnot’s","increases"],a:0,
  e:"The heat for the isochoric heating must now come from the hot source."},
 {q:`Read in the app: the efficiency of the Otto cycle for air (ideal gas) with r = 8.`,a:56.47,u:"%",tol:0.01,e:`η = 1 − 8^(−0.4) = 56.5 %.`},
 {q:`Read in the app: the efficiency of the Carnot cycle between 300 K and 1500 K, for van der Waals CO₂.`,a:80,u:"%",tol:0.01,e:`1 − 300/1500 = 80 %, whatever the gas and the model.`},
 {make(){const Tc=qr(280,350,10),Th=qr(500,1500,50),e=100*(1-Tc/Th);return{q:`Calculate: the maximum efficiency of a heat engine working between ${Tc} K and ${Th} K.`,a:e,u:"%",tol:0.01,e:`η = 1 − ${Tc}/${Th} = ${qf(e)} %.`};}},
 {make(){const r=qr(6,20),e=100*(1-Math.pow(r,-0.4));return{q:`Calculate: the efficiency of an ideal Otto cycle with compression ratio ${r}, for air (γ = 1.4).`,a:e,u:"%",tol:0.01,e:`η = 1 − ${r}^(−0.4) = ${qf(e)} %.`};}}
];
