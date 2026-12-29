/* Textos en español. Las mismas claves que lang-ro.js, el original. */
(function (global) {
  'use strict';
  const n_ = (n, one, many = one + 's') => `${n} ${n === 1 ? one : many}`;
  const degrees = n => n_(n, 'grado') + ' de libertad';

  const err = {
    range: 'Los valores distintos de cero deben estar, en módulo, entre 10⁻⁵⁰ y 10⁵⁰. Usa una unidad más adecuada.',
    offset: name => `Los valores de ${name} solo se diferencian a partir de la décima cifra, y los cálculos perderían precisión. Resta a todos el mismo valor de referencia.`,
    header: (i, t) => `La fila ${i} («${t}») se ha considerado encabezado de la tabla.`,
    twoColumns: i => `Fila ${i}: se necesitan exactamente dos columnas, ambas rellenas.`,
    notNumbers: (i, t) => `Fila ${i}: «${t}» no contiene dos números.`,
    lonePair: (i, t) => `Fila ${i}: «${t}» puede ser un solo número con coma decimal o un par. Separa los dos valores como en las demás filas.`,
    commaPairs: (t, r) => `La coma sin espacio se ha leído como separador de columnas: «${t}» significa ${r[0]} y ${r[1]}. Si es una coma decimal, falta la segunda columna.`,
    thousands: 'La coma se ha leído como separador decimal (1,250 significa 1.25). Si separa los millares, bórrala.',
    more: n => `Otras observaciones del mismo tipo: ${n}.`,
    fewPoints: n => `Se necesitan al menos ${n === 4 ? 'cuatro' : 'tres'} puntos; de lo contrario no se puede estimar su dispersión.`,
    fewInterp: n => n === 2 ? 'La interpolación lineal necesita al menos dos puntos.' : 'La interpolación con spline necesita al menos tres puntos. Con dos, elige el método lineal.',
    manyPoints: 'La tabla puede tener como máximo 200 puntos.',
    repeatedX: 'Para interpolar, cada valor de x debe aparecer una sola vez.',
    sameX: 'Todos los valores de x son iguales: la pendiente no está definida.',
    threeX: 'Una parábola necesita al menos tres valores de x distintos.',
    sameY: 'Todos los valores de y son iguales: no hay ninguna dependencia que estudiar.',
    fewValues: 'Un histograma necesita al menos cinco valores.',
    sameValues: 'Todos los valores son iguales. La desviación estándar es cero, así que no se puede construir una distribución.',
    mixedCommas: 'La coma parece usarse a la vez como separador decimal y entre valores. Separa los valores con espacios o con punto y coma.',
    notNumber: t => `«${t}» no es un número.`,
    skipped: t => `Se ha ignorado el texto inicial «${t}».`,
    csv: 'La coma se ha leído en todas partes como separador entre valores, no como coma decimal.',
    twoInList: 'Cada fila tiene dos valores. Si los datos son una tabla de valores y frecuencias, bórralos, cambia «Formato de los datos» y pégalos de nuevo.',
    longList: n => `La lista puede tener como máximo ${n} valores. Para más, usa una tabla de valores y frecuencias.`,
    badFrequency: 'Las frecuencias de la segunda columna deben ser números enteros, iguales o mayores que cero.',
    manyRows: 'La tabla de frecuencias puede tener como máximo 300 filas.',
    manyMeasurements: 'El número total de mediciones puede ser como máximo 100 000.',
    cluster: 'Los valores de x están demasiado agrupados: en la práctica solo hay dos valores distintos, y una parábola necesita al menos tres. Añade puntos más separados.',
    badStep: 'No todos los valores encajan con este paso. Deja la casilla vacía para que el paso se estime a partir de los datos.',
    badWidth: (r, h, guessed) => `El paso de las lecturas es ${r}${guessed ? ' (estimado a partir de los datos)' : ''}, así que la anchura del intervalo debe ser un múltiplo suyo, por ejemplo ${h}. De lo contrario, algunos intervalos abarcarían más valores posibles que otros.`,
    manyBins: 'La anchura del intervalo es demasiado pequeña: resultarían más de 300 intervalos.',
    tinyU: 'La incertidumbre es menor que la precisión de los cálculos. Comprueba el valor o escribe 0.',
    farA: 'Los valores de x están tan lejos de cero que no se puede calcular A. Resta a x un valor de referencia, por ejemplo el primero.',
    numeric: 'El resultado supera la precisión de los cálculos. Usa unidades más adecuadas.',
    empty: 'Pega o escribe tus datos en la tabla.',
    uncertainty: name => `La incertidumbre de ${name} debe ser un número positivo o cero.`,
    width: h => `La anchura del intervalo debe ser un número positivo, por ejemplo ${h}.`,
    step: 'El paso de las lecturas debe ser un número positivo. Deja la casilla vacía para que se estime a partir de los datos.',
    poissonCounts: 'La distribución de Poisson describe conteos: todos los valores deben ser enteros y no negativos. Elige Gauss para magnitudes continuas.',
    poissonWide: 'Los valores están demasiado dispersos para representar la distribución de Poisson. Elige Gauss.',
    logY: 'El logaritmo exige valores de y estrictamente positivos.',
    powX: 'Una ley de potencias exige valores de x estrictamente positivos.',
    x0missing: (a, b) => `Escribe el valor de x en el que buscas y, entre ${a} y ${b}.`,
    x0outside: (a, b) => `El valor de x buscado debe estar entre ${a} y ${b}. Fuera del intervalo medido sería una extrapolación.`
  };

  const formulas = {
    linie: { panta: 'la propia pendiente', minus: '−pendiente (resistencia interna)', pendul: '4π² / pendiente (péndulo)' },
    parabola: { a: 'coeficiente a', dublu: '2a (aceleración)' },
    exp: { minus: '−pendiente (coeficiente de atenuación, tasa de decaimiento)', plus: 'pendiente (tasa de crecimiento)', tau: '−1 / pendiente (constante de tiempo)', half: '−ln 2 / pendiente (semivida, espesor mitad)' },
    pow: { panta: 'pendiente (el exponente)' }
  };
  const symbols = { acc: 'aceleración', a: 'coeficiente a' };
  const labels = { slope: 'pendiente', intercept: 'ordenada', mean: 'media', deviation: 'desviación estándar', ratio: 's^2/media', residuals: 'Residuos', frequency: 'Frecuencia', result: 'resultado' };

  const code = {
    names: { panta: 'pendiente', panta0: 'pendiente0', u_panta: 'u_pendiente', ordonata: 'ordenada', u_ordonata: 'u_ordenada', reziduuri: 'residuos', rezultat: 'resultado', u_rezultat: 'u_resultado',
      x_dreapta: 'x_recta', y_dreapta: 'y_recta', x_curba: 'x_curva', y_curba: 'y_curva', curba: 'curva', ordine: 'orden', metoda: 'metodo', culoare: 'color_datos', puncte: 'puntos',
      valori: 'valores', aparitii: 'repeticiones', pas: 'paso', inceput: 'inicio', limite: 'limites', frecvente: 'frecuencias', centre: 'centros', raport: 'razon', u_raport: 'u_razon',
      parametri: 'parametros', asteptate: 'esperadas', ast: 'esp' },
    comments: {
      'simbolurile pe care consola nu le poate scrie apar ca ?': 'los simbolos que la consola no puede escribir aparecen como ?', 'de cate ori apare fiecare': 'cuantas veces aparece cada uno',
      'latimea unui interval, multiplu al pasului': 'anchura de un intervalo, multiplo del paso', 'cea mai mica diferenta posibila intre valori': 'la menor diferencia posible entre valores',
      'incertitudinea lui x': 'incertidumbre de x', 'incertitudinea lui y': 'incertidumbre de y', 'punctul in care cautam valoarea': 'el punto en el que buscamos el valor',
      'prima estimare a pantei': 'primera estimacion de la pendiente', 'incertitudinea fiecarui punct, apoi ponderile': 'incertidumbre de cada punto y despues los pesos',
      'valorile sunt departe de zero, deci le raportam la medie': 'los valores estan lejos de cero, asi que los referimos a la media', 'prima estimare': 'primera estimacion',
      'panta in fiecare punct': 'pendiente en cada punto', 'incertitudinea fiecarui punct': 'incertidumbre de cada punto', 'inapoi de la x - xm la x': 'de vuelta de x - xm a x',
      'probabilitatea pana la fiecare limita': 'probabilidad hasta cada limite', 'frecventa asteptata in fiecare interval': 'frecuencia esperada en cada intervalo',
      'probabilitatea pana la fiecare limita, apoi frecventa asteptata': 'probabilidad hasta cada limite y despues la frecuencia esperada',
      'intervalele de la capete includ si cozile': 'los intervalos extremos incluyen tambien las colas', 'grupul are destule evenimente, incepe altul': 'el grupo tiene bastantes sucesos, empieza otro',
      'restul trece la grupul anterior': 'el resto pasa al grupo anterior', conturul: 'contorno', 'cate 30 de puncte intre doua masuratori vecine': '30 puntos entre cada dos mediciones vecinas',
      'segmente drepte intre puncte vecine': 'segmentos rectos entre puntos vecinos', 'fiecare ecuatie se imparte la u': 'cada ecuacion se divide entre u', 'loc pentru legenda': 'espacio para la leyenda' },
    png: 'grafico.png', png2: 'residuos.png',
    text: { positive: 'El logaritmo exige valores estrictamente positivos.', zeroSlope: 'La pendiente es cero: la magnitud no se puede calcular.', outside: 'Aviso: x0 esta fuera del intervalo medido.',
      data: 'Datos experimentales', mean: 'media', spline: 'Interpolación con spline', linear: 'Interpolación lineal', interpolated: 'Valor interpolado' },
    heads: { start: 'Preparacion', data: 'Datos medidos', fit: 'Recta de regresion', unc: 'Incertidumbres', result: 'Magnitud fisica', print: 'Resultados en pantalla', plot: 'Grafico',
      style: 'Etiquetas, aspecto y guardado', resid: 'Grafico de residuos', save: 'Mostrar los graficos', test: 'Prueba chi cuadrado', func: 'Funcion para la prueba chi cuadrado',
      'parabola.fit': 'Parabola de regresion', 'log.fit': 'Regresion tras tomar logaritmos', 'interp.fit': 'Ordenacion de los puntos', 'interp.result': 'Valor interpolado',
      'hist.fit': 'Intervalos y frecuencias', 'hist.unc': 'Media y dispersion', 'hist.result': 'Distribucion teorica' },
    files: { linie: 'regresion_lineal', parabola: 'ajuste_parabola', log: 'ajuste_logaritmico', interp: 'interpolacion', hist: 'histograma' },
    simulated: 'Datos simulados, no mediciones reales'
  };

  const examples = {
    pendulum: { name: 'Péndulo simple', context: 'La tabla contiene el cuadrado del período, T², tras cronometrar y promediar diez oscilaciones. De la pendiente de T² en función de la longitud se obtiene g.' },
    ohm: { name: 'Ley de Ohm', context: 'Determina la resistencia de un conductor a partir de medidas de intensidad y tensión.' },
    source: { name: 'Fuente real de tensión', context: 'Se mide la tensión en bornes en función de la corriente. La característica decreciente da la fuerza electromotriz y la resistencia interna.' },
    hooke: { name: 'Ley de Hooke', context: 'Se mide el alargamiento de un resorte para varias fuerzas. La pendiente de la fuerza en función del alargamiento es la constante elástica.' },
    cart: { name: 'Movimiento uniformemente acelerado', context: 'Posición de un carrito en un plano inclinado, en distintos instantes.' },
    gamma: { name: 'Atenuación de la radiación gamma', context: 'Tasa de conteo, tras restar el fondo, para distintos espesores del absorbente. La simulación supone la misma incertidumbre para todas las tasas; en mediciones reales se calcula a partir del número bruto de cuentas.' },
    cooling: { name: 'Enfriamiento de un cuerpo', context: 'La magnitud medida es el exceso de temperatura respecto al ambiente, ΔT, que disminuye exponencialmente.' },
    power: { name: 'Ley de la distancia', context: 'Irradiancia de una fuente pequeña, medida a distintas distancias. El gráfico doblemente logarítmico permite determinar el exponente.' },
    thermistor: { name: 'Calibración de un termistor', title: 'Curva de calibración del termistor', context: 'Resistencia de un termistor a varias temperaturas, calculada sin errores aleatorios. El valor exacto a 25 °C es 10 kΩ.' },
    rutherford: { name: 'Partículas alfa, Rutherford y Geiger', title: 'Conteo de partículas alfa (1910)', xs: 'Partículas en un intervalo', ys: 'Número de intervalos',
      origin: 'Datos reales: Rutherford y Geiger, Phil. Mag. 20, 698 (1910)',
      context: 'Centelleos producidos por las partículas alfa de una fuente de polonio, contados en 2608 intervalos de 7,5 s cada uno. Los autores señalan los centelleos no advertidos como la principal fuente de error.',
      source: 'E. Rutherford, H. Geiger, H. Bateman, Philosophical Magazine 20 (1910), págs. 698–707, tabla de la pág. 701' },
    michelson: { name: 'Velocidad de la luz, Michelson', title: 'Velocidad de la luz, Michelson (1879)', xs: 'c − 299 000', ys: 'Frecuencia',
      origin: 'Datos reales: A. A. Michelson, velocidad de la luz en el aire (1879)',
      context: 'Cien determinaciones de la velocidad de la luz en el aire, de 1879, a las que se han restado 299 000 km/s. En esta escala, el valor de referencia usado por Stigler es 734,5 km/s. La media lo supera en 118 km/s, aunque su incertidumbre estadística es de solo 8 km/s: el histograma no muestra los errores sistemáticos. Las cinco series de 20 valores (las filas de la tabla) tienen medias de 909, 856, 845, 820,5 y 831,5 km/s, así que tampoco son perfectamente comparables.',
      source: 'A. A. Michelson, Astronomical Papers 1 (1882), págs. 109–145, según S. M. Stigler, The Annals of Statistics 5 (1977), págs. 1055–1098, tabla 6' }
  };

  const purpose = {
    linie: 'Para dos magnitudes relacionadas linealmente. La pendiente de la recta suele dar la magnitud física.',
    parabola: 'Para una dependencia de segundo grado, y = ax² + bx + c.',
    log: 'Para leyes que se convierten en rectas al tomar logaritmos: atenuación, desintegración, enfriamiento, leyes de potencias.',
    interp: 'Para leer un valor entre los puntos de una curva de calibración. No determina una ley ni da una pendiente.',
    hist: 'Para una misma magnitud medida muchas veces: conteos de pulsos o mediciones repetidas.'
  };

  const POISSON_UNC = { t: 'Media y dispersión', all: ['La desviación estándar s describe la dispersión de una sola medición. La media tiene aquí dos incertidumbres: <code>u_media</code> = s/√N procede de la dispersión observada, mientras que <code>u_lambda</code> = √(media/N) solo es válida si los datos siguen una distribución de Poisson. En ese caso la varianza s² es igual a la media, así que el cociente entre ambas debe ser próximo a 1.', 'La incertidumbre del cociente, √(2/(N−1)), es aproximada y supone conteos independientes. Si el cociente difiere de 1 en mucho más, usa <code>u_media</code>, no <code>u_lambda</code>. Posibles causas son una fuente inestable o el tiempo muerto del detector.'] };
  const P_VALUE = 'El valor p responde a la pregunta: si la distribución supuesta es la correcta, ¿con qué frecuencia aparece una desviación al menos igual de grande? Aquí p es aproximado, porque la media y s se calculan con los mismos datos: una distribución de Gauss correcta da p inferior a 0,05 en alrededor del 6–8 % de los casos, no en el 5 %. No saques conclusiones firmes cerca del umbral. Un valor grande no demuestra la distribución; solo indica que los datos no la contradicen.';
  const PARABOLA_TIP = 'No aumentes el grado solo para acercar la curva a los puntos: estarías ajustando los errores de medida, no la ley física.';
  const LIST_U = { python: 'Si cada punto tiene una incertidumbre distinta, escribe un vector con tantos valores como puntos: <code>uy = np.array([0.04, 0.05, …])</code>.', matlab: 'Si cada punto tiene una incertidumbre distinta, escribe un vector fila con tantos valores como puntos: <code>uy = [0.04, 0.05, …];</code>.' };
  const both = f => ({ python: f('python'), matlab: f('matlab') });
  const explain = {
    start: { t: 'Preparación',
      python: ['Carga las bibliotecas: NumPy para los cálculos, Matplotlib para los gráficos y, en algunas recetas, funciones de SciPy. Los nombres cortos <code>np</code> y <code>plt</code> son convenciones usadas casi en todas partes.', 'Si aparece <code>ModuleNotFoundError</code>, instala las bibliotecas con el comando que hay debajo del programa, escrito en un terminal, no en Python. Después ejecuta de nuevo.'],
      matlab: ['Borra todas las variables del espacio de trabajo, cierra las figuras y limpia la ventana de comandos, para que los resultados no dependan de lo que hayas ejecutado antes.', 'Si aún necesitas variables o gráficos, guárdalos antes de pulsar Run o borra esta línea.'] },
    data: { t: 'Datos medidos', all: ['Los valores de x e y están en dos vectores de la misma longitud. A cada valor de x le corresponde el valor de y que ocupa la misma posición.', 'Sustituye los números por los tuyos. En el programa se usa el punto como separador decimal: <code>0.21</code>, no <code>0,21</code>. Si cambias la unidad, cambia también los valores: la etiqueta no los convierte.'] },
    'interp.data': { t: 'Datos medidos', all: ['Los puntos de calibración están en dos vectores de la misma longitud, y <code>x0</code> es el valor de x en el que buscas y.', 'Para la lectura inversa, por ejemplo la temperatura T que corresponde a una resistencia R, pon R en la columna x y T en la columna y.'] },
    'hist.data': { t: 'Datos medidos', all: ['Los valores medidos están en un solo vector, en cualquier orden. Si has introducido una tabla de frecuencias, el vector se obtiene repitiendo cada valor tantas veces como apareció. La variable <code>h</code> es la anchura de un intervalo (de una barra), y <code>paso</code> es la menor diferencia posible entre dos lecturas.', 'El paso se estima a partir de las cifras usadas. Si el instrumento tiene otra resolución, escríbela en «Paso de las lecturas». Prueba varias anchuras, pero solo múltiplos del paso: con lecturas de 0,01 en 0,01, por ejemplo 0,02, 0,03 o 0,05. De lo contrario, algunos intervalos abarcarían más valores posibles que otros y aparecerían picos falsos.'] },
    fit: { t: 'Recta de regresión', all: ['<code>polyfit</code> encuentra la recta para la que la suma de los cuadrados de las desviaciones verticales es mínima. La cifra 1 es el grado del polinomio. La recta pasa <em>entre</em> los puntos, no por cada uno de ellos: esto es regresión, no interpolación.', 'Si los puntos se desvían sistemáticamente de la recta, comprueba primero el instrumento y las condiciones de medida. Si todo está en orden, puede que la ley no sea lineal: prueba la receta de la parábola o la de los ejes logarítmicos.'] },
    'fit.w': { t: 'Regresión ponderada', ...both(l => ['Cada punto tiene el peso 1/u², así que los puntos más precisos cuentan más. Si has introducido también la incertidumbre de x, se traslada a y multiplicándola por una primera estimación de la pendiente. El procedimiento es aproximado y supone errores independientes. Cuando todos los puntos tienen las mismas incertidumbres, los pesos son iguales: la pendiente no cambia y solo varía su incertidumbre.', LIST_U[l] + ' Si la incertidumbre de x es grande respecto a las distancias entre puntos, se necesita un método especial, por ejemplo la regresión de Deming.']) },
    'parabola.fit': { t: 'Parábola de regresión',
      python: ['El grado 2 pide una parábola. Los coeficientes aparecen en el orden a, b, c, empezando por la potencia mayor. Con <code>cov=True</code> obtienes también la matriz de covarianza, de la que se deducen las incertidumbres.', PARABOLA_TIP],
      matlab: ['El grado 2 pide una parábola. Los coeficientes aparecen en el orden a, b, c, empezando por la potencia mayor. La estructura <code>S</code> contiene lo necesario para la matriz de covarianza, de la que se deducen las incertidumbres.', PARABOLA_TIP] },
    'parabola.fit.w': { t: 'Parábola ponderada', ...both(l => ['La desviación de cada punto se divide entre su incertidumbre, así que los puntos más precisos cuentan más. Si has introducido también la incertidumbre de x, se traslada a y mediante la pendiente de la parábola, 2ax + b, distinta en cada punto.', LIST_U[l]]) },
    'log.fit': { t: 'Regresión tras tomar logaritmos',
      exp: ['De y = A·exp(b·x) resulta ln y = ln A + b·x, es decir, una recta. La regresión se hace sobre ln y, la pendiente es b y A = exp(ordenada).', 'En ambos lenguajes <code>log</code> es el logaritmo <em>natural</em>. No lo sustituyas por <code>log10</code> solo aquí: habría que cambiar también la pendiente (multiplicada por ln 10), A (10 elevado a la ordenada) y la curva del gráfico.'],
      pow: ['De y = A·xⁿ resulta ln y = ln A + n·ln x, es decir, una recta en coordenadas doblemente logarítmicas. La pendiente es el propio exponente n.', 'En ambos lenguajes <code>log</code> es el logaritmo <em>natural</em>. Con <code>log10</code> en ambas líneas el exponente no cambia, pero habría que cambiar A (10 elevado a la ordenada) y la curva del gráfico.'] },
    'log.fit.w': { t: 'Regresión ponderada tras tomar logaritmos',
      exp: ['La regresión se hace sobre ln y, y la incertidumbre de un punto pasa a ser u(ln y) ≈ uy/y, una buena aproximación mientras uy sea mucho menor que y. Los puntos con y pequeña reciben, por tanto, un peso pequeño. La incertidumbre de x se añade a través de la pendiente.', 'Comprueba el valor de <code>uy</code>. Si y es un número <em>bruto</em> de cuentas, su incertidumbre es √y. Si y es una tasa a la que se ha restado el fondo, u² = N/t² + N_f/t_f², donde N y N_f son los números brutos de cuentas de la muestra y del fondo. Cuando la incertidumbre varía de un punto a otro, escribe un vector con tantos valores como puntos.'],
      pow: ['La regresión relaciona ln y con ln x, y las incertidumbres pasan a ser relativas: uy/y y ux/x. La segunda se traslada a y multiplicándola por la pendiente. La aproximación es buena mientras las incertidumbres sean mucho menores que los valores.', 'Si tus incertidumbres son porcentuales, escribe la fracción correspondiente en lugar del cociente entre <code>uy</code> e <code>y</code>: para el 2 %, <code>0.02</code>.'] },
    'interp.fit': { t: 'Ordenación de los puntos', all: ['La interpolación exige valores de x crecientes. Los puntos se ordenan según x, y los valores de y se reordenan del mismo modo, para que no se mezclen los pares.', 'No ordenes x e y por separado: romperías los pares sin que apareciera ningún error.'] },
    'hist.fit': { t: 'Intervalos y frecuencias', ...both(l => ['El rango de valores se divide en intervalos de anchura h y después se cuentan las mediciones que caen en cada uno. Los límites se sitúan a mitad de camino entre dos valores posibles (por ejemplo 6,5 con números enteros o 1,255 con lecturas de 0,01 en 0,01), para que ningún valor caiga en un borde.',
      `Como comprobación, añade al final del bloque <code>${l === 'python' ? 'print(np.sum(frecuencias), len(x))' : 'disp([sum(frecuencias) numel(x)])'}</code>. Los dos números deben ser iguales.`]) },
    unc: { t: 'Incertidumbres', all: ['Los residuos muestran a qué distancia está cada punto de la recta. A partir de su dispersión se estima la incertidumbre estándar de la pendiente y de la ordenada en el origen. Se divide entre n − 2 porque ya se han determinado dos parámetros a partir de los datos.', 'Las incertidumbres que has introducido aparecen en el gráfico, pero solo entran en el cálculo si marcas la regresión ponderada. Con solo tres o cuatro puntos, la dispersión se estima de forma aproximada. Un R² próximo a 1 no demuestra por sí solo que el modelo sea correcto: observa también los residuos.'] },
    'unc.w': { t: 'Incertidumbres', all: ['Las incertidumbres de los resultados proceden ahora de las incertidumbres introducidas, no de la dispersión de los puntos. La magnitud <code>chi2</code> compara ambas: χ² = Σ(r/u)², donde r es el residuo de un punto y u su incertidumbre.', 'Si las incertidumbres son correctas y los errores independientes, <code>chi2</code> es próximo a <code>nu</code>, el número de grados de libertad, con una dispersión de aproximadamente √(2·nu). Un valor mucho mayor indica incertidumbres subestimadas o un modelo inadecuado. Uno mucho menor puede significar incertidumbres sobrestimadas, errores correlacionados o valores procesados. Con uno o dos grados de libertad, la comparación dice poco.'] },
    'parabola.unc': { t: 'Incertidumbres', all: ['En la diagonal de la matriz de covarianza están los cuadrados de las incertidumbres estándar de los coeficientes. Se estiman a partir de la dispersión de los puntos respecto a la parábola.', 'Las incertidumbres que has introducido solo entran en el cálculo si marcas la regresión ponderada. Si la incertidumbre de a es comparable a la propia a, los datos no justifican una parábola.'] },
    'log.unc': { t: 'Incertidumbres', all: ['El cálculo es el mismo que para una recta, aplicado a los logaritmos. R² también se refiere a los logaritmos.', 'Aquí todos los puntos tienen el mismo peso en ln y. Si los valores pequeños son mucho menos precisos, como ocurre con pocos conteos, influyen demasiado en el resultado. En ese caso marca la regresión ponderada.'] },
    'hist.unc': { t: 'Media y dispersión', all: ['La desviación estándar s describe la dispersión de una sola medición. Si las mediciones son independientes y se hacen en las mismas condiciones, la incertidumbre de la media es √N veces menor, porque los errores aleatorios se compensan en parte.', 'Más mediciones reducen la incertidumbre de la media, pero no s. Tampoco se reducen así los errores sistemáticos, por ejemplo un cronómetro desajustado.'] },
    'hist.unc.p': POISSON_UNC, 'hist.unc.g.p': POISSON_UNC,
    result: { t: 'Magnitud física', all: ['La magnitud buscada se calcula a partir de los coeficientes del ajuste, y su incertidumbre a partir de la del coeficiente utilizado.', 'Para otro experimento, cambia la fórmula y, con ella, la incertidumbre. Si el resultado es k·pendiente, la incertidumbre es |k|·u_pendiente. Si usas varios coeficientes, importa también la covarianza entre ellos.'] },
    'result.rel': { t: 'Magnitud física', all: ['La magnitud se obtiene dividiendo entre la pendiente, así que su incertidumbre <em>relativa</em> es igual a la de la pendiente. Una pendiente cero no se puede invertir: el programa lo comprueba antes de calcular.', 'La fórmula de la incertidumbre es una buena aproximación solo cuando la incertidumbre de la pendiente es mucho menor que la pendiente. Si cambias únicamente la constante de la fórmula, la incertidumbre se actualiza sola.'] },
    'interp.result': { t: 'Valor interpolado',
      spline: ['La curva spline une los puntos mediante polinomios de tercer grado enlazados suavemente; con tres puntos se reduce a una parábola. Es adecuada cuando la magnitud varía con suavidad y los puntos son precisos.', 'El programa no calcula la incertidumbre de y0. Depende de las incertidumbres de los puntos, de la posición de x0 y de lo bien que la curva describa la variación real. La diferencia respecto a la interpolación lineal muestra cuánto importa el método, pero no es una incertidumbre. No uses la curva fuera del intervalo medido.'],
      linear: ['Entre dos puntos vecinos se supone una variación lineal. Es el método que se usa al leer tablas.', 'El programa no calcula la incertidumbre de y0. A mitad de camino entre dos puntos con errores independientes e iguales u, vale u/√2; a ella se añade la desviación de la curva real respecto a la recta. Fuera del intervalo medido, <code>np.interp</code> devuelve el valor del extremo, mientras que <code>interp1</code> devuelve <code>NaN</code>.'] },
    'hist.result.g': { t: 'Distribución de Gauss', all: ['La curva usa la media y la desviación estándar calculadas a partir de los datos, así que no hace falta un ajuste aparte. La densidad de probabilidad se multiplica por N·h para poder compararla con las frecuencias.', 'La comparación directa con la altura de las barras solo es buena si h es menor que s. Si el histograma es claramente asimétrico o tiene dos picos, la media y s ya no bastan para describirlo.'] },
    'hist.result.p': { t: 'Distribución de Poisson', all: ['La distribución tiene un solo parámetro, la media lambda, calculada a partir de los datos. La función <code>gammaincc</code> (en MATLAB, <code>gammainc</code>) da la probabilidad de contar como máximo k sucesos. La diferencia entre dos límites, multiplicada por N, es la frecuencia esperada en ese intervalo.', 'Poisson describe conteos brutos hechos en intervalos de tiempo iguales: valores enteros, sin restar el fondo y sin dividir entre el tiempo. Cuando la media supera aproximadamente 20, se aproxima bien por una distribución de Gauss con s = √media.'] },
    'hist.result.g.p': { t: 'Distribuciones de Gauss y Poisson', all: ['Gauss usa la media y la desviación estándar de los datos, mientras que Poisson usa solo la media. La curva de Gauss es la densidad multiplicada por N·h, y los puntos de Poisson son las frecuencias esperadas en cada intervalo.', 'Compara las anchuras: en Poisson la dispersión es obligatoriamente √media, mientras que en Gauss es la medida. Cuando la media supera aproximadamente 20 y los datos siguen a Poisson, ambas casi coinciden.'] },
    test: { t: 'Prueba χ²',
      python: ['Compara las frecuencias medidas O con las esperadas E: χ² = Σ(O − E)²/E. Los intervalos vecinos con menos de 5 sucesos esperados se agrupan; de lo contrario la prueba no es fiable. El número de grados de libertad es el número de grupos menos 1, menos el número de parámetros calculados a partir de los datos: uno para Poisson, dos para Gauss.', P_VALUE],
      matlab: ['Compara las frecuencias medidas O con las esperadas E: χ² = Σ(O − E)²/E. El cálculo lo hace la función <code>test_chi2</code>, escrita al final del programa. El último argumento es el número de parámetros calculados a partir de los datos: uno para Poisson, dos para Gauss.', P_VALUE] },
    func: { t: 'Función para la prueba χ²', all: ['Agrupa los intervalos vecinos hasta que cada grupo tiene al menos 5 sucesos esperados y después calcula χ², el número de grados de libertad y el valor p. <code>gammainc</code> forma parte de MATLAB, así que no necesitas ninguna toolbox.', 'Mantén la función al final del archivo: en las versiones anteriores a R2024a es el único lugar permitido en un script.'] },
    print: { t: 'Resultados en pantalla', all: ['El código <code>.6g</code> significa seis cifras significativas, y <code>.2g</code>, dos. Los ceros finales no se muestran: 9.800 aparece como 9.8.', 'En el informe, redondea el resultado a la misma posición decimal que su incertidumbre, como en la línea que hay debajo del gráfico.'] },
    'interp.print': { t: 'Resultado en pantalla', all: ['El código <code>.6g</code> significa como máximo seis cifras significativas, y <code>.12g</code> conserva todas las cifras de x0.', 'No todas las cifras mostradas tienen significado físico. En el informe conserva tantos decimales como tengan los puntos de calibración.'] },
    'hist.print': { t: 'Resultados en pantalla', all: ['El código <code>.6g</code> significa seis cifras significativas; las incertidumbres tienen dos, p tiene tres y χ², cuatro. Los ceros finales no se muestran.', 'En el informe, redondea la media a la misma posición decimal que su incertidumbre, como en la línea que hay debajo del gráfico.'] },
    'log.print': { t: 'Resultados en pantalla',
      exp: ['El código <code>.6g</code> significa seis cifras significativas, y <code>.2g</code>, dos. Los ceros finales no se muestran: 9.800 aparece como 9.8.', 'En el informe, redondea el resultado a la misma posición decimal que su incertidumbre, como en la línea que hay debajo del gráfico.'],
      pow: ['El código <code>.6g</code> significa seis cifras significativas, y <code>.2g</code>, dos. La unidad de A no se muestra porque depende del exponente: es la unidad de y dividida entre la unidad de x elevada a n.', 'En el informe, redondea el exponente a la misma posición decimal que su incertidumbre y compáralo con el valor teórico.'] },
    plot: { t: 'Gráfico', all: ['Los datos se representan como puntos separados, y el modelo como una línea continua. La línea se dibuja solo en el intervalo medido.', 'Sustituye <code>"o"</code> por <code>"s"</code> para obtener cuadrados o por <code>"^"</code> para triángulos. En MATLAB se usan comillas simples.'] },
    'interp.plot': { t: 'Gráfico', all: ['Los puntos medidos y la curva de interpolación, que pasa por cada uno de ellos. El rombo negro es el valor buscado.', 'Observa la curva entre los puntos: si presenta ondulaciones que los datos no justifican, elige la interpolación lineal o mide más puntos.'] },
    'log.plot': { t: 'Gráfico',
      exp: ['En el gráfico aparecen los valores medidos, no sus logaritmos. El eje y logarítmico convierte la exponencial en una recta.', 'Borra la línea que contiene <code>log</code> al final del bloque y verás la curva en ejes lineales.'],
      pow: ['En el gráfico aparecen los valores medidos, no sus logaritmos. Cuando ambos ejes son logarítmicos, una ley de potencias se convierte en una recta.', 'Borra las dos líneas que contienen <code>log</code> al final del bloque y verás la curva en ejes lineales.'] },
    'log.plot.lin': { t: 'Gráfico', all: ['En el gráfico aparecen los valores medidos y la curva obtenida de la regresión logarítmica, en ejes lineales.', 'Marca «Usar ejes logarítmicos» para ver si los puntos se sitúan sobre una recta. Es la comprobación más sencilla de la ley.'] },
    'hist.plot': { t: 'Gráfico', all: ['Las barras se tocan porque los intervalos son contiguos. Si eliges las barras de incertidumbre, tienen longitud √n, una estimación adecuada cuando la frecuencia n es pequeña respecto al total.', 'Si un intervalo reúne gran parte de las N mediciones, su barra es demasiado larga: la incertidumbre es √(n(1 − n/N)). Un intervalo vacío no tiene barra de incertidumbre, pero eso no significa que su frecuencia sea exactamente cero. El número <code>0.5</code> fija la transparencia de las barras.'] },
    style: { t: 'Etiquetas, aspecto y guardado', all: ['Cada eje necesita el símbolo de la magnitud y su unidad, si la tiene. El gráfico se guarda como <code>grafico.png</code> en la carpeta de trabajo, a 300 ppp, suficiente para un informe impreso. El archivo se sobrescribe en cada ejecución.', 'Los límites de un eje se fijan con <code>ax.set_xlim(0, 1)</code> en Python o con <code>xlim([0 1])</code> en MATLAB. En un eje logarítmico, ambos límites deben ser positivos.'] },
    resid: { t: 'Gráfico de residuos', all: ['El residuo es la diferencia entre el valor medido y el que da el modelo. Si el modelo es adecuado, los puntos se reparten al azar a ambos lados de la línea cero.', 'Busca una forma regular: un arco sugiere que la ley no es la supuesta, y un solo punto muy alejado puede ser un error de lectura. El gráfico se guarda como <code>residuos.png</code> y se sobrescribe en cada ejecución.'] },
    'log.resid': { t: 'Gráfico de residuos', all: ['Los residuos se calculan para ln y, porque ahí se hizo la regresión. Un residuo de 0,02 significa una desviación de aproximadamente el 2 % en y.', 'Si los residuos crecen hacia los valores pequeños de y, esos valores son menos precisos. Usa la regresión ponderada. El gráfico se guarda como <code>residuos.png</code>.'] },
    save: { t: 'Mostrar los gráficos', all: ['<code>plt.show()</code> abre las ventanas de los gráficos, y el programa espera hasta que las cierres. En un cuaderno (notebook), los gráficos aparecen directamente debajo de la celda.', 'Deja esta línea en último lugar: lo que se escriba después solo se ejecuta tras cerrar las ventanas.'] }
  };

  const quiz = {
    linie: [
      { q: 'Encuentra el error. Para el péndulo, el programa se ejecuta, pero g sale demasiado grande. ¿Por qué?', code: { python: 'pendiente, ordenada = np.polyfit(y, x, 1)', matlab: 'p = polyfit(y, x, 1);' },
        a: ['x e y están intercambiadas', 'El grado debe ser 2', 'Hay muy pocos puntos'], ok: 0,
        e: 'El primer argumento es la variable independiente, x. Intercambiadas, dan la pendiente de l en función de T², y el ordenador no avisa de nada.' },
      { q: 'En la tabla has escrito el período T en la columna y, no T². ¿Qué línea añades antes de la regresión?', a: { python: ['y = y**2', 'y = y^2', 'y = 2*y'], matlab: ['y = y.^2;', 'y = y^2;', 'y = 2*y;'] }, ok: 0,
        e: { python: 'En Python las potencias se escriben con **. El signo ^ es una operación de bits, que no existe para números decimales, así que aparece un error. Cambia también la etiqueta del eje; la incertidumbre pasa a ser u(T²) = 2T·u(T).', matlab: 'El punto de .^ eleva al cuadrado cada elemento. Sin él, MATLAB intenta una potencia de matrices y da error. Cambia también la etiqueta del eje; la incertidumbre pasa a ser u(T²) = 2T·u(T).' } },
      { q: '¿De dónde tomas la pendiente para calcular g?', a: ['Del primer y el último punto medidos', 'De una curva spline que pasa por todos los puntos', 'De la recta de regresión'], ok: 2,
        e: 'La regresión usa todas las mediciones y atenúa los errores aleatorios. Una curva spline pasa por cada punto, así que sigue también los errores.' }
    ],
    parabola: [
      { q: 'Para s = s₀ + v₀t + (acc/2)·t², ¿cómo obtienes la aceleración a partir del coeficiente a de t²?', a: ['acc = a', 'acc = 2a', 'acc = a/2'], ok: 1, e: 'El coeficiente de t² es la mitad de la aceleración.' },
      { q: 'Un polinomio de grado 9 pasa exactamente por los 10 puntos. ¿Es un modelo mejor?', a: ['Sí, los residuos son nulos', 'No, sigue también los errores de medida'], ok: 1, e: 'Por diez puntos cualesquiera con valores de x distintos pasa un polinomio de grado nueve como máximo. La coincidencia exacta no comprueba, por tanto, nada.' }
    ],
    log: [
      { q: 'Quieres el coeficiente de atenuación μ de n = n₀·exp(−μd). ¿Qué línea es correcta?', a: { python: ['Y = np.log(y)', 'Y = np.log10(y)', 'Y = np.exp(y)'], matlab: ['Y = log(y);', 'Y = log10(y);', 'Y = exp(y);'] }, ok: 0, e: 'Con el logaritmo natural, la pendiente es directamente −μ. Con log10 habría que multiplicarla además por ln 10.' },
      { q: 'Tras restar el fondo, una tasa ha resultado −3 ± 10. ¿Qué haces?', a: ['Borro el punto y conservo el resto', 'Detengo la serie en un espesor elegido de antemano, antes de que la señal se pierda en el fondo'], ok: 1, e: 'El logaritmo de un valor negativo no es un número real. Aquí el valor es compatible con cero, porque su incertidumbre es mayor que 3; un resultado de −3 ± 0,1 indicaría, en cambio, un fondo erróneo. Si borras solo los valores negativos, conservas los demasiado grandes y la pendiente sale mal. Elige el final de la serie con un criterio fijado de antemano o ajusta directamente una exponencial más el fondo.' },
      { q: 'Todos los puntos tienen la misma incertidumbre uy. Tras tomar logaritmos, ¿qué punto es el menos preciso?', a: ['El de y grande', 'El de y pequeña', 'Todos por igual'], ok: 1, e: 'u(ln y) ≈ uy/y, así que crece cuando y disminuye. Por eso la regresión ponderada da menos peso a los valores pequeños.' }
    ],
    interp: [
      { q: 'Tus puntos tienen errores de medida visibles y buscas una ley física. ¿Qué eliges?', a: ['Interpolación con spline', 'Regresión'], ok: 1, e: 'La curva spline pasa por cada punto y, por tanto, también por los errores. Para una ley, usa la regresión.' },
      { q: 'El termistor se calibró entre 0 y 60 °C. ¿Puedes leer en la misma curva la resistencia a 90 °C?', a: ['Sí, la curva se prolonga', 'No, sería una extrapolación'], ok: 1, e: 'Fuera del intervalo medido nada limita ya la curva, y el error puede crecer muy rápido.' }
    ],
    hist: [
      { q: 'Has registrado 100 pulsos en un minuto. ¿Cuál es la incertidumbre estadística del conteo?', a: ['1', '10', '100'], ok: 1, e: 'En los conteos de Poisson, la incertidumbre se estima como √n = √100 = 10, es decir, el 10 %. La regla se aplica al número bruto de pulsos, no a la tasa ni al resultado tras restar el fondo.' },
      { q: 'Repites la medición 400 veces en lugar de 100, en las mismas condiciones. ¿Cómo cambian s y la incertidumbre de la media?', a: ['Ambas se reducen a la mitad', 's se mantiene más o menos igual y la incertidumbre de la media se reduce a la mitad', 'Ambas quedan igual'], ok: 1, e: 'La desviación estándar s describe una sola medición. La incertidumbre de la media es s/√N, si las mediciones son independientes.' },
      { q: 'La prueba χ² para Poisson da p = 0,40. ¿Qué puedes decir?', a: ['Los datos siguen con seguridad una distribución de Poisson', 'Los datos son compatibles con una distribución de Poisson', 'La probabilidad de que la distribución sea de Poisson es del 40 %'], ok: 1, e: 'La prueba puede rechazar una distribución, pero no demostrarla. El valor p se refiere a las desviaciones aleatorias, no a la probabilidad de la hipótesis.' },
      { q: '¿Qué distribución suele ajustarse a un tiempo cronometrado a mano 80 veces?', a: ['Poisson', 'Gauss'], ok: 1, e: 'El tiempo es una magnitud continua, afectada por muchos errores pequeños e independientes, así que la distribución de Gauss suele ser una buena aproximación. Poisson describe conteos.' }
    ]
  };

  const ui = {
    real: 'Datos reales', simulated: 'Datos simulados', source: 'Fuente', forReport: 'Para el informe', meanOf: s => `media de ${s}`,
    renamed: 'Has cambiado una unidad o una incertidumbre, pero los valores siguen siendo los del ejemplo: cambiar la unidad no los convierte.',
    leftovers: list => `Los datos son tuyos, pero del ejemplo han quedado: ${list}. Comprueba si son adecuados.`,
    left: { title: 'el título', symbols: 'los símbolos', units: 'las unidades', uncertainties: 'las incertidumbres', formula: 'la fórmula de la magnitud buscada' },
    shared: 'Tu tabla pasa también a las demás recetas de ajuste y a la interpolación. Se conserva solo mientras la página siga abierta.',
    undo: 'Deshacer la sustitución', recover: 'Recuperar la tabla anterior',
    ysHist: 'Etiqueta del eje y', ys: 'Magnitud y',
    table: 'Tabla: x e y, un par por fila (puedes pegar desde Excel)', tableFreq: 'Tabla: el valor y cuántas veces apareció, un par por fila', tableList: 'Lista de valores medidos, separados por espacios o en filas',
    readRows: (r, n) => `${n_(r, 'fila')}, en total ${n_(n, 'medición', 'mediciones')}`, readValues: (n, a) => `${n_(n, 'valor', 'valores')}, el primero de ellos ${a}`, readPairs: (n, a) => `${n_(n, 'par', 'pares')}, el primero de ellos ${a}`, read: t => `Se han leído ${t}.`,
    stale: 'Los datos introducidos contienen un error. El gráfico y el programa son los anteriores a él.',
    weightedOff: 'La regresión ponderada no se aplica: necesita una incertidumbre de y o de x distinta de cero.', weightedOffParabola: 'La regresión ponderada no se aplica: para la parábola necesita la incertidumbre de y.', weightedZero: 'La regresión ponderada no se aplica: algunos puntos tendrían incertidumbre cero. Introduce la incertidumbre de y.',
    estimated: r => `estimado: ${r}`,
    aboutHist: (n, k) => `Histograma de ${n_(n, 'valor', 'valores')} en ${n_(k, 'intervalo')}`, aboutPoints: n => `Gráfico con ${n_(n, 'punto')}`,
    aboutAxis: (name, label, a, b) => `Eje ${name}: ${label}, de ${a} a ${b}.`, aboutMost: (label, n) => `Eje y: ${label}, como máximo ${n}.`, bothLog: 'Ambos ejes son logarítmicos.', yLog: 'El eje y es logarítmico.',
    aboutResiduals: (n, r) => `Gráfico de residuos para ${n_(n, 'punto')}. Mayor residuo, en módulo: ${r}. Todos los valores están en la tabla situada debajo del gráfico.`,
    model: 'modelo', residual: 'residuo', interval: 'intervalo', counted: 'frecuencia', expected: 'frecuencia esperada', to: 'a',
    exact: 'Los puntos están exactamente sobre la curva. En lugar de cero, el programa puede mostrar números muy pequeños, del orden de 10⁻¹⁵, debidos al redondeo.',
    emf: b => `La ordenada en el origen es la tensión con corriente nula, es decir, la fuerza electromotriz: ${b}.`,
    throughZero: b => `La ordenada en el origen, ${b}, es compatible con cero.`,
    notZero: b => `La ordenada en el origen, ${b}, difiere de cero en más de dos incertidumbres. Si la ley exige una recta que pase por el origen, busca un error sistemático, por ejemplo un aparato sin ajustar a cero.`,
    chi: (x, n) => `Regresión ponderada: χ² = ${x} con ${degrees(n)}.`,
    chiBig: 'Las desviaciones son mayores de lo que permiten las incertidumbres introducidas: o están subestimadas o el modelo no es adecuado.',
    chiSmall: 'Las desviaciones son inusualmente pequeñas respecto a las incertidumbres introducidas. Estas pueden estar sobrestimadas, y los errores pueden estar correlacionados.', chiGood: 'Las desviaciones concuerdan con las incertidumbres introducidas.', chiFew: 'Hay muy pocos puntos para comprobar las incertidumbres.',
    weightedWould: (a, b) => `Aquí la incertidumbre procede solo de la dispersión de los puntos. Con las incertidumbres introducidas y la regresión ponderada, la incertidumbre de la pendiente sería ${a} en lugar de ${b}.`,
    chiTest: (x, n, p) => `χ² = ${x} con ${degrees(n)}, p ≈ ${p}`,
    impossible: name => `La prueba χ² para ${name} no se puede hacer: tras agrupar los intervalos con menos de 5 sucesos esperados quedan muy pocos grupos. Se necesitan más mediciones; si ya tienes muchas, prueba con intervalos más estrechos.`,
    spread: (r, u, level) => `Poisson, dispersión: la varianza dividida entre la media es ${r} ± ${u}, ${['compatible con el', 'en el límite respecto al', 'distinta del'][level]} valor teórico 1.`,
    shape: t => `Poisson, forma: ${t}.`,
    poissonGood: 'Los datos son compatibles con una distribución de Poisson.', poissonBad: 'Los datos no se ajustan a una distribución de Poisson. Usa la media con la incertidumbre s/√N.',
    poissonSpread: 'La forma es aceptable, pero la dispersión no. El cociente entre varianza y media es más sensible a una dispersión incorrecta, así que la distribución de Poisson no es adecuada.',
    poissonShape: 'La dispersión es la esperada, pero la forma no. Busca en el gráfico valores aislados o dos picos.',
    poissonEdge: 'El resultado está en el límite. Más mediciones podrían aclarar si la distribución es de Poisson.',
    gauss: ['Los datos son compatibles con una distribución de Gauss.', 'El resultado está en el límite y la prueba es aproximada: ni confirma ni excluye una distribución de Gauss.', 'Los datos se ajustan mal a una distribución de Gauss.'],
    fewValues: n => `Con solo ${n_(n, 'valor', 'valores')}, la prueba detecta únicamente las desviaciones grandes.`,
    tooGood: 'Un acuerdo tan bueno es inusual. Comprueba si las mediciones son independientes.',
    otherMethod: (spline, y) => `Con interpolación ${spline ? 'lineal' : 'spline'} obtendrías ${y}. La diferencia muestra cuánto importa el método, pero no es una incertidumbre. El programa no calcula la incertidumbre del valor interpolado.`,
    zeroSlope: 'La pendiente es cero, así que la magnitud obtenida al dividir entre ella no se puede calcular. En lugar de una pendiente cero, el programa puede mostrar un número muy pequeño, debido al redondeo.',
    wideSlope: 'La pendiente es compatible con cero, así que la magnitud obtenida al dividir entre ella queda prácticamente indeterminada. No la incluyas en el informe.',
    signs: { minus: 'La pendiente es positiva, así que la resistencia interna saldría negativa. Comprueba los signos y el orden de las columnas.', pendul: 'La pendiente es negativa, así que la fórmula del péndulo no tiene sentido para estos datos.',
      grows: 'La pendiente es positiva: los datos crecen exponencialmente. En «Magnitud buscada» elige «pendiente (tasa de crecimiento)».', falls: 'La pendiente es negativa: los datos decrecen exponencialmente. En «Magnitud buscada» elige una fórmula con signo menos.' },
    pendulumY: u => `La fórmula 4π²/pendiente exige T² en el eje y, en s². La unidad de y es ahora «${u || 'sin rellenar'}».`,
    pendulumX: u => `La fórmula 4π²/pendiente exige la longitud en el eje x. Con la unidad «${u || 'sin rellenar'}», g no sale en m/s².`,
    farLine: 'Los valores de x están lejos de cero, así que la ordenada en el origen es extrapolada y tiene una incertidumbre grande. La pendiente no se ve afectada.',
    farExp: 'Los valores de x están lejos de cero, y A es el valor extrapolado a x = 0. Resta a x un valor de referencia, por ejemplo el primero.',
    farParabola: 'Los valores de x están lejos de cero, así que b y c son extrapolados y tienen incertidumbres grandes. Resta a x un valor de referencia, por ejemplo el primero.',
    wideX: 'La incertidumbre de x es grande respecto al intervalo medido. En ese caso la regresión habitual subestima la pendiente, incluso si es ponderada.',
    wideLog: 'Algunas incertidumbres superan el 30 % del valor. Tras tomar logaritmos, el cálculo de las incertidumbres es solo orientativo.',
    poissonUnit: u => `Has escrito la unidad «${u}». La distribución de Poisson se aplica solo a conteos brutos hechos en intervalos iguales, no a magnitudes con unidades ni a tasas.`,
    wideBins: 'Los intervalos son más anchos que la desviación estándar. La curva de Gauss ya no se puede comparar directamente con la altura de las barras; la prueba χ² sigue siendo válida.',
    wavy: 'Entre los puntos, la curva spline se sale mucho de los valores medidos. Elige la interpolación lineal o mide más puntos.',
    paleColor: 'Uno de los colores elegidos se ve mal sobre fondo blanco.',
    badlyConditioned: 'Con valores de x tan grandes o tan pequeños, MATLAB puede mostrar el aviso «badly conditioned». Lo evitas si expresas x en un múltiplo de la unidad, por ejemplo THz en lugar de Hz.',
    change: 'Qué puedes modificar o comprobar.', changed: 'modificado',
    howtoPython: (file, scipy) => `Guarda el programa como <code>${file}.py</code>. Abre un terminal en la carpeta donde lo has guardado y ejecuta <code>python ${file}.py</code>. La primera vez, instala las bibliotecas en el mismo terminal con <code>python -m pip install numpy matplotlib${scipy ? ' scipy' : ''}</code>.`,
    howtoMatlab: file => `Guarda el programa como <code>${file}.m</code>, ábrelo en MATLAB y pulsa Run. El nombre del archivo no puede contener espacios ni guiones. El programa empieza borrando las variables y cerrando las figuras abiertas.`,
    right: 'Correcto.', wrong: 'No, inténtalo de nuevo.', copied: 'Copiado.', blocked: 'El navegador ha bloqueado la copia. Usa Descargar.',
    feedback: 'Enviar una opinión', rate: 'Valora la aplicación', thanks: '¡Gracias!', rateFailed: 'No se ha podido enviar la valoración. Inténtalo más tarde o desactiva el bloqueo de contenido.'
  };

  global.LabText = { lang: 'es', comma: true, err, formulas, symbols, labels, code, examples, purpose, explain, quiz, ui };
})(globalThis);
