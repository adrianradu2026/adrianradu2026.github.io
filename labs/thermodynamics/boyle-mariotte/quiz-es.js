// Preguntas del cuestionario del laboratorio de la ley de Boyle y Mariotte (español).
const QUIZ=[
 {q:"La ley de Boyle y Mariotte, pV = const., vale para una cantidad fija de gas…",o:["a temperatura constante","a presión constante","en cualquier proceso, mientras el gas sea ideal"],a:0,
  e:"De pV = nRT, el producto pV es constante solo si n y T son constantes."},
 {q:"¿Por qué se representa V frente a 1/p y no p frente a V?",o:["porque da una recta, de la que se leen fácilmente nRT y el volumen muerto","porque así desaparecen los errores de lectura","porque la presión no puede ir en el eje horizontal"],a:0,
  e:"V = nRT·(1/p) − V₀: la pendiente es nRT y la ordenada en el origen, −V₀."},
 {q:"Predice y luego comprueba: comprimes bruscamente el gas de 60 mL a 30 mL. Justo después la presión es…",o:["más del doble de la inicial, y luego baja","exactamente el doble de la inicial","menos del doble, y luego sube"],a:0,
  e:"La compresión brusca es casi adiabática: el gas se calienta y la presión baja después, a medida que se enfría hasta la temperatura del baño."},
 {q:"Predice y luego comprueba: la misma cantidad de aire, el baño pasa de 20 °C a 60 °C. Al mismo volumen la presión aumenta aproximadamente…",o:["un 14 %","un 200 %","nada, la ley de Boyle y Mariotte dice que pV = const."],a:0,
  e:"p ∝ T absoluta: 333/293 ≈ 1,14."},
 {q:`Mide en la aplicación: a 20 °C cierras la llave a 75 mL y comprimes lentamente hasta que la escala marca 37,5 mL. ¿Qué marca el manómetro? (Observa que no es exactamente el doble de la presión atmosférica.)`,a:1965,u:"hPa",tol:0.025,e:`p = p<sub>atm</sub>(75 + V₀)/(37,5 + V₀) ≈ 1,95·p<sub>atm</sub>: el volumen muerto impide que la presión se duplique exactamente.`},
 {q:`Mide en la aplicación: cierras la llave a 75 mL y 20 °C. ¿Qué cantidad de aire n obtienes (en mmol)?`,a:3.2,u:"mmol",tol:0.06,e:`n = p<sub>atm</sub>(V + V₀)/(RT) ≈ 101 kPa × 77·10⁻⁶ m³/(8,314 × 293 K) ≈ 3,2 mmol.`},
 {make(){const V1=qr(60,100,5),p1=qr(1000,1020),V2=qr(25,50,5),a=p1*V1/V2;return{q:`Calcula: un gas a ${p1} hPa ocupa ${V1} mL. Comprimido isotérmicamente hasta ${V2} mL, ¿qué presión tiene?`,a,u:"hPa",tol:0.01,e:`p₂ = p₁V₁/V₂ = ${qf(a,4)} hPa.`};}},
 {make(){const V0=qr(10,30)/10,b=qr(70,90)*1000,p1=qr(1000,1400),p2=qr(2000,3200),V1=Math.round((b/p1-V0)*10)/10,V2=Math.round((b/p2-V0)*10)/10,s=(V1-V2)/(1/p1-1/p2),a=s/p1-V1;
   return{q:`Calcula: a p₁ = ${p1} hPa la escala marca V₁ = ${qf(V1)} mL, y a p₂ = ${p2} hPa marca V₂ = ${qf(V2)} mL (temperatura constante). ¿Cuál es el volumen muerto V₀?`,a,u:"mL",abs:0.15,e:`De p(V + V₀) = const.: V₀ = (p₂V₂ − p₁V₁)/(p₁ − p₂) = ${qf(a,3)} mL.`};}}
];
