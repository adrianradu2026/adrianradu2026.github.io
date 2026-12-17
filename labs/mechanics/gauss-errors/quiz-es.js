// Preguntas del cuestionario para el laboratorio de la distribución normal de errores (español).
const QUIZ=[
 {q:"En una distribución normal, ¿qué fracción de los resultados está entre x̄ − 2σ y x̄ + 2σ?",o:["alrededor del 95%", "alrededor del 68%", "alrededor del 99,7%"],a:0,
  e:"Las áreas bajo la curva de Gauss son 68,3% en ±σ, 95,4% en ±2σ y 99,7% en ±3σ."},
 {q:"Las medias de muestras de n medidas cada una se dispersan con la desviación típica…",o:["σ/√n", "σ", "σ/n"],a:0,
  e:"Promediar n resultados independientes reduce la dispersión en un factor √n: la media es mucho más fiable que una sola medida, y el resultado se escribe x̄ ± σ/√n."},
 {q:"Predice y luego comprueba: mides el diámetro (σ ≈ 0,02 mm) con el calibre de 1/10 mm. El histograma…",o:["se reduce a muy pocas clases y ya no se ve la distribución real", "muestra con mucha claridad la curva de Gauss", "se hace mucho más ancho que con el micrómetro, con la misma forma"],a:0,
  e:"La resolución del instrumento (0,1 mm) es varias veces mayor que la dispersión que se quiere estudiar: casi todas las lecturas caen en uno o dos valores. El instrumento debe ser mucho más fino que σ."},
 {q:"Un error sistemático, como un cero incorrecto del instrumento, al promediar muchas medidas…",o:["no se reduce: desplaza toda la curva", "disminuye como 1/√n, igual que los errores aleatorios", "ensancha la curva de Gauss sin desplazarla"],a:0,
  e:"Promediar solo reduce los errores aleatorios, que tienen ambos signos; un desplazamiento constante es el mismo en cada lectura, así que la media queda desplazada exactamente en esa cantidad."},
 {q:`Mide en la aplicación: forma una población de unos cientos de valores (tus lecturas más las muestras de los compañeros). ¿Qué porcentaje de los resultados está dentro de ±σ de la media?`,a:68.3,u:"%",abs:4,e:`Para una distribución normal debe estar cerca del 68,3% (se aceptan ±4 puntos porcentuales, por la población finita y la anchura de las clases).`},
 {q:`Mide en la aplicación: longitud de las piezas, micrómetro, una población de unos cientos de valores. ¿Cuál es la desviación típica σ de la población?`,a:0.06,u:"mm",abs:0.012,e:`Las piezas se fabrican con una dispersión de unos 0,06 mm en longitud; el micrómetro añade muy poco, así que σ ≈ 0,06 mm (se acepta ±0,012 mm).`},
 {make(){const s=qr(5,80)/1000,a=2*Math.sqrt(2*Math.log(2))*s;return{q:`Calcula: una distribución de Gauss tiene σ = ${qf(s,2)} mm. ¿Cuál es su anchura a media altura?`,a,u:"mm",tol:0.01,e:`Anchura a media altura = 2σ√(2 ln 2) ≈ 2,355σ = ${qf(a,3)} mm.`};}},
 {make(){const s=qr(10,90)/1000,n=[10,20,25,50,100][qr(0,4)],a=s/Math.sqrt(n);return{q:`Calcula: las medidas individuales se dispersan con σ = ${qf(s,2)} mm. ¿Cuál es la desviación típica de la media de n = ${n} medidas?`,a,u:"mm",tol:0.01,e:`σ<sub>m</sub> = σ/√n = ${qf(a,3)} mm.`};}}
];
