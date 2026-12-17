// Preguntas del cuestionario para el laboratorio de lentes delgadas (español).
const QUIZ=[
 {q:"Una lente convergente da una imagen real en la pantalla solo si…",o:["el objeto está más lejos de la lente que la distancia focal", "el objeto está entre la lente y su foco", "la pantalla está más cerca de la lente que la distancia focal"],a:0,
  e:"1/s₂ = 1/f − 1/s₁ es positivo solo para s₁ > f; dentro de la distancia focal la imagen es virtual."},
 {q:"¿Por qué el método de Bessel elimina el error del índice del soporte de la lente?",o:["usa solo las distancias l y d, ambas no afectadas por el desplazamiento del índice", "usa dos lentes distintas, cuyos errores de índice se cancelan", "mide el tamaño de la imagen, que no depende de la posición de la lente"],a:0,
  e:"f = (l² − d²)/(4l): un desplazamiento constante del índice se cancela en d, y l no involucra la lente."},
 {q:"Predice y luego comprueba: la lente se aleja del objeto (s₁ crece, todavía > f). La imagen nítida…",o:["se acerca a la lente y se hace más pequeña", "se aleja de la lente y se hace mayor", "queda en el mismo sitio y mantiene su tamaño"],a:0,
  e:"Al crecer s₁, s₂ = s₁f/(s₁ − f) disminuye hacia f, y el aumento s₂/s₁ disminuye."},
 {q:"Predice y luego comprueba: distancia objeto–pantalla l = 35 cm con la lente de f = 10 cm. ¿Cuántas posiciones de la lente dan una imagen nítida?",o:["ninguna, porque l < 4f", "una, porque l < 4f", "dos, porque l < 4f"],a:0,
  e:"Solo hay dos posiciones si l > 4f; para l = 4f se funden en una, en el centro; por debajo de 4f ninguna imagen real llega a la pantalla."},
 {q:`Mide en la aplicación: lente de f = 15 cm, objeto en la marca de 5,0 cm, índice de la lente en 35,0 cm. ¿En qué lectura de la pantalla es nítida la imagen?`,a:65,u:"cm",abs:0.8,e:`s₁ = 30 cm, así que s₂ = s₁f/(s₁ − f) = 30 cm: pantalla a unos 65 cm (se acepta ±0,8 cm, porque el índice del soporte puede estar desplazado y la nitidez se juzga a ojo).`},
 {q:`Mide en la aplicación: método de Bessel, lente de f = 10 cm, distancia objeto–pantalla l = 60 cm. ¿Cuál es la distancia d entre las dos posiciones de la lente?`,a:Math.sqrt(60*20),u:"cm",abs:0.5,e:`d = √(l(l − 4f)) = √(60 × 20) ≈ 34,6 cm (se acepta ±0,5 cm).`},
 {make(){const s1=qr(15,60),s2=qr(15,90),a=s1*s2/(s1+s2);return{q:`Calcula: objeto a s₁ = ${s1} cm, imagen nítida a s₂ = ${s2} cm detrás de la lente. ¿Cuál es la distancia focal?`,a,u:"cm",tol:0.01,e:`f = s₁s₂/(s₁ + s₂) = ${qf(a,3)} cm.`};}},
 {make(){const l=qr(60,140),f0=qr(8,l/4.5),d=Math.round(Math.sqrt(l*(l-4*f0))*10)/10,a=(l*l-d*d)/(4*l);return{q:`Calcula: método de Bessel, distancia objeto–pantalla l = ${l} cm, las dos posiciones de la lente están separadas d = ${qf(d)} cm. ¿Cuánto vale f?`,a,u:"cm",tol:0.01,e:`f = (l² − d²)/(4l) = ${qf(a,3)} cm.`};}}
];
