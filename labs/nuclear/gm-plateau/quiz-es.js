// Preguntas del cuestionario para el laboratorio de la característica del contador Geiger–Müller (español).
const QUIZ=[
 {q:"En la meseta, la tasa de recuento apenas depende de la tensión porque…",o:["cada partícula que ioniza el gas desencadena una descarga completa, suficientemente grande para contarse", "la fuente emite menos partículas cuando se sube la tensión del tubo", "el contador de pulsos está saturado y no puede contar más deprisa de cierta tasa"],a:0,
  e:"Por encima del codo todos los pulsos superan el umbral del contador; la pequeña pendiente se debe a los pulsos espurios."},
 {q:"¿Por qué no hay que subir la tensión más allá del final de la meseta?",o:["aparece la descarga continua, que deteriora rápidamente el tubo", "el tubo deja de contar y hay que sustituirlo por uno nuevo", "la fuente se vuelve más activa y la tasa de recuento queda falseada"],a:0,
  e:"El vapor de extinción ya no puede detener la descarga; la tensión de trabajo se elige en la primera parte de la meseta."},
 {q:"Predice y luego comprueba: el tubo envejecido C, comparado con el tubo nuevo A, tiene una meseta…",o:["más corta y con mayor pendiente", "más larga y con menor pendiente", "idéntica en longitud y pendiente"],a:0,
  e:"Al consumirse el vapor de extinción, los pulsos espurios se multiplican: la pendiente crece y la meseta se acorta."},
 {q:"Predice y luego comprueba: pasas la fuente del estante 1 al estante 3. El umbral y las tensiones de la meseta…",o:["no cambian; solo baja la tasa de recuento", "se desplazan a tensiones mayores; la tasa de recuento baja", "se desplazan a tensiones menores; la tasa de recuento baja"],a:0,
  e:"La característica es del tubo; la fuente solo fija cuántas partículas entran por la ventana."},
 {q:`Mide en la aplicación: tubo A. ¿A qué tensión empieza a contar el tubo (la tensión umbral)?`,a:340,u:"V",abs:18,e:`Unos 340 V para el tubo A (se acepta ±18 V: difiere unos pocos voltios de una sesión a otra, y la tensión cambia en pasos de 10 V).`},
 {q:`Mide en la aplicación: tubo A. ¿Qué longitud tiene la meseta, U₂ − U₁?`,a:240,u:"V",abs:40,e:`De unos 400 V a unos 640 V: aproximadamente 240 V (se acepta ±40 V).`},
 {make(){const U1=qr(40,46)*10,U2=U1+qr(10,20)*10,n1=qr(80,200),n2=Math.round(n1*(1+qr(3,15)/100*(U2-U1)/100)*10)/10,a=(n2-n1)/((n1+n2)/2)/(U2-U1)*1e4;return{q:`Calcula: en la meseta la tasa es ${qf(n1,4)} s⁻¹ a ${U1} V y ${qf(n2,4)} s⁻¹ a ${U2} V. ¿Cuál es la pendiente de la meseta, en tanto por ciento por 100 V?`,a,u:"%/100 V",tol:0.02,e:`S = (n₂ − n₁)/n̄ · 100%/(U₂ − U₁) · 100 V = ${qf(a,3)} %/100 V, con n̄ la media de las dos tasas.`};}},
 {make(){const N=qr(4,400)*100,a=100/Math.sqrt(N);return{q:`Calcula: registras N = ${N} pulsos. ¿Cuál es la incertidumbre estadística relativa, en tanto por ciento?`,a,u:"%",tol:0.01,e:`σ/N = 1/√N = ${qf(a,3)}%.`};}}
];
