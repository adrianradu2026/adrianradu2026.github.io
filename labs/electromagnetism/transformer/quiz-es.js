// Preguntas del cuestionario para el laboratorio del transformador (español).
const QUIZ=[
 {q:"¿Por qué en un transformador con núcleo cerrado U₂/U₁ ≈ N₂/N₁?",o:["el flujo variable del núcleo induce la misma tensión en cada espira de ambas bobinas","la corriente es la misma en las dos bobinas","la resistencia de cada bobina es proporcional a su número de espiras"],a:0,
  e:"Cada espira recibe −dΦ/dt, y el flujo es prácticamente común a las dos bobinas."},
 {q:"¿Qué magnitud fija la amplitud de la inducción en el núcleo de un transformador alimentado a una tensión dada?",o:["la tensión por espira del primario, U₁/N₁","la corriente del secundario","la resistencia de carga"],a:0,
  e:"B_m = √2·U₁/(ωN₁A): el flujo lo impone la tensión aplicada."},
 {q:"Predice y luego comprueba: apoyas la culata sobre dos hojas de papel (entrehierro). La corriente de magnetización…",o:["aumenta mucho","sigue prácticamente igual","disminuye"],a:0,
  e:"El entrehierro aumenta la reluctancia del circuito magnético, así que la inductancia del primario disminuye."},
 {q:"Predice y luego comprueba: cargas el secundario con resistencias cada vez menores. La corriente del primario…",o:["aumenta, aproximadamente en (N₂/N₁)·I₂","sigue igual a la corriente de magnetización","disminuye, porque el flujo se reduce"],a:0,
  e:"El primario compensa la fuerza magnetomotriz del secundario: N₁ΔI₁ = N₂I₂."},
 {q:`Mide en la aplicación: con las bobinas 300/600, la culata cerrada, U₁ = 10 V y el secundario abierto, ¿qué indica V₂?`,a:19.9,u:"V",tol:0.04,e:`U₂ ≈ U₁·N₂/N₁ = 20 V, algo menos por la caída de tensión en el primario y la dispersión.`},
 {q:`Mide en la aplicación: con las bobinas 300/150, la culata cerrada, U₁ = 24 V y el secundario abierto, ¿qué potencia indica el vatímetro?`,a:0.8,u:"W",tol:0.2,e:`En vacío el vatímetro mide prácticamente solo las pérdidas en el hierro, unos 0,8 W con una inducción de unos 0,9 T.`},
 {make(){const N=qr(2,12)*50,U=qr(6,24),f=50,A=qr(2,6),B=Math.SQRT2*U/(2*Math.PI*f*N*A*1e-4);return{q:`Calcula: un primario de ${N} espiras se alimenta a ${U} V, 50 Hz; la sección del núcleo es de ${A} cm². ¿Qué amplitud tiene la inducción en el núcleo?`,a:B,u:"T",tol:0.01,e:`B_m = √2·U/(2πfNA) = ${qf(B,3)} T.`};}},
 {make(){const U2=qr(80,240)/10,I2=qr(5,40)/10,P1=U2*I2/(qr(80,95)/100),e=100*U2*I2/P1;return{q:`Calcula: el secundario da ${qf(U2)} V y ${qf(I2)} A sobre una carga resistiva, y el vatímetro del primario indica ${qf(P1,3)} W. ¿Cuál es el rendimiento?`,a:e,u:"%",tol:0.01,e:`η = U₂I₂/P₁ = ${qf(e,3)} %.`};}}
];
