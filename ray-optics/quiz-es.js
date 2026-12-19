// Preguntas del cuestionario de la aplicación de óptica geométrica (español).
const QUIZ=[
 {q:"¿Dónde hay que colocar el objeto respecto a una lente convergente para que funcione como lupa?",o:["entre el foco y la lente","más allá del doble de la distancia focal","exactamente al doble de la distancia focal"],a:0,e:"Para p < f la imagen es virtual, derecha y ampliada."},
 {q:"¿Por qué no se puede eliminar la aberración cromática diafragmando?",o:["la distancia entre los focos de los colores no depende de la abertura","el diafragma absorbe el azul","el índice de refracción crece con la abertura"],a:0,e:"f_C − f_F ≈ f/V solo depende del vidrio y de la distancia focal."},
 {q:"Predice y luego comprueba: una lente plano-convexa enfoca mejor un haz paralelo si tiene hacia la luz…",o:["la cara curva","la cara plana","da igual"],a:0,e:"Con la cara curva delante, la desviación se reparte entre las dos superficies y la aberración esférica es unas cuatro veces menor."},
 {q:"Predice y luego comprueba: en un anteojo de Kepler con f₁ = 40 cm y f₂ = 10 cm, un haz inclinado 1° sale inclinado…",o:["4°, al otro lado del eje","4°, al mismo lado","0,25°"],a:0,e:"M = −f₁/f₂ = −4: la imagen se amplía 4 veces y se invierte."},
 {q:"Mide en la aplicación: ¿dónde se forma la imagen de un objeto situado a 40 cm de una lente convergente con f = 15 cm (cm)?",a:24,u:"cm",tol:0.02,e:"1/p′ = 1/15 − 1/40, luego p′ = 24 cm."},
 {q:"Mide en la aplicación: ¿cuánto vale la desviación mínima para el amarillo en un prisma de flint de 60° (grados)? (aproximadamente)",a:59.6,u:"°",tol:0.02,e:"D_min = 2·arcsen(n·sen 30°) − 60°, con n = 1,728."},
 {make(){const f=qr(8,25),p=qr(30,60),q=1/(1/f-1/p);return{q:`Calcula: la distancia de la imagen para una lente convergente con f = ${f} cm y un objeto a ${p} cm (en cm).`,a:q,u:"cm",tol:0.01,e:`p′ = f·p/(p − f) = ${qf(q,4)} cm.`};}},
 {make(){const A=[45,60][qr(0,1)],n=qr(150,175)/100,D=(2*Math.asin(n*Math.sin(A*Math.PI/360))-A*Math.PI/180)*180/Math.PI;return{q:`Calcula: la desviación mínima en un prisma con A = ${A}° y n = ${qf(n,3)} (en grados).`,a:D,u:"°",tol:0.01,e:`D_min = 2·arcsen(n·sen(A/2)) − A = ${qf(D,4)}°.`};}}
];
