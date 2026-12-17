// Preguntas del cuestionario para el laboratorio de la atenuación de la radiación gamma (español).
const QUIZ=[
 {q:"La intensidad de un haz gamma estrecho disminuye exponencialmente con el espesor porque…",o:["cada fotón es eliminado del haz en un solo suceso", "los fotones se frenan gradualmente a lo largo de su recorrido", "el detector se satura cuando las placas son demasiado delgadas"],a:0,
  e:"dN = −μN dx da N = N₀e<sup>−μx</sup>; las partículas cargadas, en cambio, pierden su energía gradualmente y tienen un alcance."},
 {q:"En la geometría de haz ancho, el coeficiente de atenuación aparente es menor porque…",o:["los fotones dispersados en las placas siguen llegando al detector", "la fuente parece más intensa cuando no está colimada", "las placas son efectivamente más delgadas para un haz ancho"],a:0,
  e:"Los fotones dispersados se cuentan como si no hubieran interaccionado (build-up); el colimador ante el detector los elimina."},
 {q:"Predice y luego comprueba: placas de plomo, ⁶⁰Co en lugar de ¹³⁷Cs. La radiación es…",o:["más penetrante: el coeficiente de atenuación es menor", "menos penetrante: el coeficiente de atenuación es mayor", "igual de penetrante: el coeficiente es el mismo"],a:0,
  e:"En el plomo, μ/ρ baja de 0,110 cm²/g a 662 keV a 0,059 cm²/g a 1,25 MeV."},
 {q:"Predice y luego comprueba: la misma masa por unidad de área (g/cm²) de aluminio, hierro o cobre atenúa los fotones de 662 keV…",o:["casi por igual: μ/ρ es casi el mismo", "de forma muy distinta: μ/ρ crece con la densidad", "nada: solo el plomo los atenúa"],a:0,
  e:"A estas energías domina la dispersión Compton, que depende del número de electrones por gramo, casi igual para los elementos ligeros y medios; el plomo difiere por el efecto fotoeléctrico."},
 {q:`Mide en la aplicación: ¹³⁷Cs, placas de plomo, haz estrecho. ¿Qué coeficiente másico de atenuación obtienes?`,a:0.110,u:"cm²/g",tol:0.08,e:`μ/ρ ≈ 0,110 cm²/g para el plomo a 662 keV (se acepta un 8%).`},
 {q:`Mide en la aplicación: ¹³⁷Cs, plomo, haz estrecho. ¿Cuál es el espesor de semirreducción?`,a:Math.LN2/(0.110*11.35),u:"cm",tol:0.08,e:`d<sub>½</sub> = ln 2/μ, con μ = 0,110 cm²/g × 11,35 g/cm³ ≈ 1,25 cm⁻¹: unos 0,56 cm (se acepta un 8%).`},
 {make(){const mu=qr(20,150)/100,d=qr(5,40)/10,a=Math.exp(-mu*d);return{q:`Calcula: μ = ${qf(mu)} cm⁻¹. ¿Qué fracción de los fotones de un haz estrecho atraviesa ${qf(d)} cm?`,a,u:"",tol:0.01,e:`N/N₀ = e<sup>−μd</sup> = ${qf(a,3)}.`};}},
 {make(){const mu=qr(20,150)/100,a=Math.LN2/mu;return{q:`Calcula: μ = ${qf(mu)} cm⁻¹. ¿Cuál es el espesor de semirreducción?`,a,u:"cm",tol:0.01,e:`d<sub>½</sub> = ln 2/μ = ${qf(a,3)} cm.`};}}
];
