// Preguntas del cuestionario para el laboratorio de la calibración del termopar (español).
const QUIZ=[
 {q:"La tensión de un termopar depende de…",o:["la diferencia de temperatura entre sus dos uniones y del par de metales", "solo la temperatura de la unión caliente, sea cual sea la referencia", "la longitud y el grosor de los dos hilos"],a:0,
  e:"U ≈ S(T − T₀), con S el coeficiente Seebeck del par; por eso la unión de referencia se mantiene a una temperatura conocida."},
 {q:"¿Por qué se toma primero la lectura con los dos baños a la misma temperatura?",o:["para hallar el desplazamiento del instrumento, que no es una tensión termoeléctrica", "para calentar el termopar antes de las medidas propiamente dichas", "para medir directamente el coeficiente Seebeck, con una sola lectura"],a:0,
  e:"Con T = T₀ la tensión termoeléctrica es cero; lo que marque el instrumento es su desplazamiento. Usar la pendiente de la recta de calibración lo elimina."},
 {q:"Predice y luego comprueba: subes la temperatura de referencia T₀ de 0 °C a 20 °C, con la misma temperatura medida. La tensión…",o:["disminuye aproximadamente S × 20 K", "aumenta aproximadamente S × 20 K", "no cambia en absoluto"],a:0,
  e:"Solo importa la diferencia de temperatura."},
 {q:"Predice y luego comprueba: tipo J (Fe/CuNi) en lugar de tipo K (NiCr/NiAl), mismas temperaturas. La tensión es…",o:["mayor", "menor", "la misma"],a:0,
  e:"Unos 53 µV/K para el tipo J frente a unos 41 µV/K para el tipo K."},
 {q:`Mide en la aplicación: termopar K. ¿Qué sensibilidad obtienes de la pendiente de la recta de calibración?`,a:41,u:"µV/K",tol:0.04,e:`S ≈ 41 µV/K para el tipo K (se acepta un 4%).`},
 {q:`Mide en la aplicación: termopar J. ¿Qué sensibilidad obtienes?`,a:53,u:"µV/K",tol:0.04,e:`S ≈ 53 µV/K para el tipo J (se acepta un 4%).`},
 {make(){const S=[41,43,53][qr(0,2)],T0=[0,20,40][qr(0,2)],T=T0+qr(4,16)*5,a=S*(T-T0)/1000;return{q:`Calcula: termopar con S = ${S} µV/K, unión de referencia a ${T0} °C, unión de medida a ${T} °C. ¿Qué tensión da?`,a,u:"mV",tol:0.01,e:`U = S(T − T₀)/1000 = ${qf(a,3)} mV.`};}},
 {make(){const S=[41,43,53][qr(0,2)],T0=[0,20,40][qr(0,2)],U=qr(50,400)/100,a=T0+U*1000/S;return{q:`Calcula: termopar con S = ${S} µV/K, unión de referencia a ${T0} °C; la tensión es ${qf(U)} mV. ¿Cuál es la temperatura de la unión de medida?`,a,u:"°C",tol:0.01,e:`T = T₀ + 1000·U/S = ${qf(a,4)} °C.`};}}
];
