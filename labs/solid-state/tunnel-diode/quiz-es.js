// Preguntas del cuestionario para el laboratorio del diodo túnel (español).
const QUIZ=[
 {q:"Entre el pico y el valle, la corriente de un diodo túnel disminuye al aumentar la tensión porque…",o:["cada vez menos estados ocupados de un lado quedan frente a estados vacíos del otro", "el diodo se calienta, y su resistencia crece con la temperatura como en un metal", "la barrera se hace cada vez más gruesa al aumentar la tensión aplicada"],a:0,
  e:"Más allá del pico las bandas dejan de estar alineadas y la corriente túnel cae; más adelante toma el relevo la corriente ordinaria de difusión."},
 {q:"¿Por qué pueden los electrones atravesar por efecto túnel la unión de este diodo?",o:["el dopado muy fuerte hace la barrera extremadamente delgada", "la barrera es muy baja, menor que la energía térmica kT", "el diodo trabaja a una temperatura muy baja"],a:0,
  e:"La transmisión de una barrera disminuye exponencialmente con su espesor; una zona de agotamiento de unos pocos nanómetros es suficientemente delgada."},
 {q:"Predice y luego comprueba: diodo de germanio, resistencia en serie de 50 Ω, tensión de la fuente aumentada lentamente. Cerca del pico, el punto de trabajo…",o:["salta de golpe a la rama de difusión", "recorre suavemente toda la característica", "se detiene en el pico, sea cual sea la tensión de la fuente"],a:0,
  e:"La recta de carga corta la característica en tres puntos; el circuito sigue en su rama hasta que esta desaparece. Con 2 Ω se puede medir toda la curva."},
 {q:"Predice y luego comprueba: diodo de arseniuro de galio en lugar de germanio. El pico está…",o:["a mayor tensión (unos 120 mV)", "a menor tensión (unos 30 mV)", "a la misma tensión (unos 65 mV)"],a:0,
  e:"La tensión de pico depende del dopado y del material; también el valle y la rama de difusión se desplazan a tensiones mayores."},
 {q:`Mide en la aplicación: diodo de germanio, resistencia en serie de 2 Ω. ¿Cuál es la corriente de pico?`,a:10,u:"mA",tol:0.08,e:`I<sub>p</sub> ≈ 10 mA (se acepta un 8%).`},
 {q:`Mide en la aplicación: diodo de germanio. ¿A qué tensión está el pico?`,a:65,u:"mV",tol:0.12,e:`U<sub>p</sub> ≈ 65 mV (se acepta un 12%: el máximo es plano, así que la tensión se localiza peor que la corriente).`},
 {make(){const Up=qr(50,130),a=1000/Up;return{q:`Calcula: la corriente túnel se describe con i = C·U·e<sup>−αU</sup>. Si el pico está en U<sub>p</sub> = ${Up} mV, ¿cuánto vale α?`,a,u:"V⁻¹",tol:0.01,e:`El máximo de U·e<sup>−αU</sup> está en U = 1/α, así que α = 1/U<sub>p</sub> = ${qf(a,3)} V⁻¹.`};}},
 {make(){const Up=qr(50,130),Ip=qr(30,120)/10,a=Ip*Math.E/(Up/1000);return{q:`Calcula: pico en U<sub>p</sub> = ${Up} mV con I<sub>p</sub> = ${qf(Ip)} mA. ¿Cuánto vale la constante C en i = C·U·e<sup>−αU</sup>?`,a,u:"mA/V",tol:0.01,e:`I<sub>p</sub> = C·U<sub>p</sub>/e, así que C = e·I<sub>p</sub>/U<sub>p</sub> = ${qf(a,3)} mA/V (e = 2,718).`};}}
];
