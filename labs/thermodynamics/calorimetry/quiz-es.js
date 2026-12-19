// Preguntas del cuestionario del laboratorio de calorimetría (español).
const QUIZ=[
 {q:"¿Por qué se extrapolan las rectas de deriva al instante de la mezcla en lugar de leer el máximo de la curva?",o:["para corregir el calor intercambiado con la sala durante la mezcla","para eliminar el retraso del termómetro, que si no duplicaría el error","porque el agua se evapora mucho justo después de la mezcla"],a:0,
  e:"El calorímetro pierde (o gana) calor todo el tiempo; la extrapolación da las temperaturas que tendríamos si la mezcla fuera instantánea y sin pérdidas."},
 {q:"La ley de Dulong y Petit afirma que, a temperatura ambiente,…",o:["la capacidad calorífica molar de muchos sólidos es aproximadamente 3R ≈ 25 J/(mol·K)","el calor específico de todos los metales es aproximadamente el mismo","el calor específico de un metal crece en proporción a su masa molar"],a:0,
  e:"Cada átomo tiene tres grados de libertad de vibración, cada uno con energía media k<sub>B</sub>T, así que U<sub>m</sub> = 3RT y C<sub>m</sub> = 3R."},
 {q:"Predice y luego comprueba: la misma agua, la muestra de plomo (400 g) en lugar de la de cobre (200 g). El aumento de temperatura del agua…",o:["es menor, aunque la muestra de plomo pesa el doble","es mayor, porque la muestra de plomo pesa más","es el mismo: solo importa la temperatura del baño"],a:0,
  e:"Lo que importa es la capacidad calorífica m·c: 400 g × 129 J/(kg·K) ≈ 52 J/K, frente a 200 g × 385 J/(kg·K) ≈ 77 J/K."},
 {q:"Predice y luego comprueba: la misma muestra, pero el doble de agua en el calorímetro. El aumento de temperatura del agua…",o:["baja casi a la mitad","no cambia","se duplica"],a:0,
  e:"El calor cedido por la muestra se reparte en una capacidad calorífica casi doble (m₁c + K), así que ΔT baja casi a la mitad."},
 {q:`Mide en la aplicación: ¿qué calor específico obtienes para el aluminio?`,a:897,u:"J/(kg·K)",tol:0.06,e:`El valor de tablas es 897 J/(kg·K); se acepta un 6 %.`},
 {q:`Mide en la aplicación: ¿qué capacidad calorífica molar c·M obtienes para el cobre?`,a:24.5,u:"J/(mol·K)",tol:0.06,e:`c·M = 385 J/(kg·K) × 0,06355 kg/mol ≈ 24,5 J/(mol·K), cerca de 3R = 24,9 J/(mol·K).`},
 {make(){const m1=qr(150,250,10),K=qr(35,60),T1=qr(180,230)/10,m=qr(100,300,10),Tb=qr(985,999)/10,c=[897,385,449,129][qr(0,3)],Tf=Math.round(((m1/1000*4180+K)*T1+m/1000*c*Tb)/(m1/1000*4180+K+m/1000*c)*100)/100,a=(m1/1000*4180+K)*(Tf-T1)/(m/1000*(Tb-Tf));
   return{q:`Calcula: m₁ = ${m1} g de agua a T₁ = ${qf(T1)} °C, K = ${K} J/K; se introduce una muestra de ${m} g llevada a ${qf(Tb)} °C; T<sub>f</sub> = ${qf(Tf)} °C. ¿Cuál es el calor específico de la muestra (c<sub>agua</sub> = 4180 J/(kg·K))?`,a,u:"J/(kg·K)",tol:0.01,e:`c = (m₁c<sub>agua</sub> + K)(T<sub>f</sub> − T₁)/[m(T<sub>b</sub> − T<sub>f</sub>)] = ${qf(a,3)} J/(kg·K).`};}},
 {make(){const U=qr(115,125)/10,I=qr(250,300)/100,t=qr(120,180,10),m1=qr(150,250,10),K=qr(35,60),dT=Math.round(U*I*t/(m1/1000*4180+K)*100)/100,a=U*I*t/dT-m1/1000*4180;
   return{q:`Calcula: una resistencia a U = ${qf(U)} V, I = ${qf(I)} A durante ${t} s calienta ${m1} g de agua del calorímetro en ΔT = ${qf(dT)} K (tras la corrección de deriva). ¿Cuál es el equivalente en agua K (c<sub>agua</sub> = 4180 J/(kg·K))?`,a,u:"J/K",tol:0.03,e:`K = UIt/ΔT − m₁c<sub>agua</sub> = ${qf(a,3)} J/K. Observa lo sensible que es K al redondeo de ΔT.`};}}
];
