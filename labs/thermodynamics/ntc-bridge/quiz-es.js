// Preguntas del cuestionario para el laboratorio del puente con termistor NTC (español).
const QUIZ=[
 {q:"La resistencia de un termistor NTC disminuye mucho al calentarlo porque…",o:["el número de portadores libres en el semiconductor crece exponencialmente con la temperatura", "el termistor se dilata, así que su sección se hace mayor", "los contactos con los cables de conexión mejoran al calentarse"],a:0,
  e:"R = R₂₅·e<sup>β(1/T − 1/T₂₅)</sup>; en un metal, en cambio, la resistencia crece lentamente con la temperatura."},
 {q:"En el equilibrio, la lectura de un puente no depende de…",o:["la tensión de alimentación", "la resistencia del termistor", "la temperatura"],a:0,
  e:"Un método de cero compara resistencias: el indicador marca cero cuando la relación de las ramas es la adecuada, sea cual sea la tensión de alimentación."},
 {q:"Predice y luego comprueba: subes la temperatura del baño. La resistencia con la que se equilibra el puente…",o:["disminuye, alrededor de un 4% por kelvin cerca de la temperatura ambiente", "aumenta, alrededor de un 4% por kelvin cerca de la temperatura ambiente", "no cambia: el puente compensa la temperatura"],a:0,
  e:"dR/R = −β·dT/T²: para β = 3950 K a 298 K resulta −4,4% por kelvin."},
 {q:"Predice y luego comprueba: en la gráfica de ln R frente a 1/T, los puntos caen sobre…",o:["una recta de pendiente positiva β", "una recta de pendiente negativa", "una curva que se aplana"],a:0,
  e:"ln R = ln R₂₅ + β(1/T − 1/T₂₅)."},
 {q:`Mide en la aplicación: termistor B a 25 °C. ¿Qué resistencia equilibra el puente?`,a:10,u:"kΩ",tol:0.04,e:`R₂₅ = 10 kΩ para el termistor B (se acepta un 4%).`},
 {q:`Mide en la aplicación: termistor B. ¿Qué constante β obtienes de la pendiente de ln R frente a 1/T?`,a:3950,u:"K",tol:0.04,e:`β ≈ 3950 K (se acepta un 4%).`},
 {make(){const R=[5,10,15][qr(0,2)],B=qr(30,45)*100,t=qr(1,17)*5,a=R*Math.exp(B*(1/(273.15+t)-1/298.15));return{q:`Calcula: un termistor tiene R₂₅ = ${R} kΩ y β = ${B} K. ¿Cuál es su resistencia a ${t} °C?`,a,u:"kΩ",tol:0.01,e:`R = R₂₅·e<sup>β(1/T − 1/298,15 K)</sup> = ${qf(a,3)} kΩ, con T = ${qf(t+273.15,5)} K.`};}},
 {make(){const B0=qr(30,45)*100,t1=qr(1,5)*5,t2=t1+qr(4,10)*5,R1=qr(50,300)/10,R2=Math.round(R1*Math.exp(B0*(1/(273.15+t2)-1/(273.15+t1)))*1000)/1000,a=Math.log(R1/R2)/(1/(273.15+t1)-1/(273.15+t2));return{q:`Calcula: un termistor tiene ${qf(R1)} kΩ a ${t1} °C y ${qf(R2,4)} kΩ a ${t2} °C. ¿Cuánto vale β?`,a,u:"K",tol:0.01,e:`β = ln(R₁/R₂)/(1/T₁ − 1/T₂) = ${qf(a,4)} K, con las temperaturas en kelvin.`};}}
];
