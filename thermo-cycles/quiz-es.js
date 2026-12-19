// Preguntas del cuestionario para la aplicación de ciclos termodinámicos (español).
const QUIZ=[
 {q:"¿De qué depende el rendimiento de un ciclo de Carnot?",o:["solo de las temperaturas de las dos fuentes","del gas utilizado","de la relación de volúmenes en la isoterma"],a:0,
  e:"η = 1 − T<sub>fría</sub>/T<sub>caliente</sub>, para cualquier sustancia de trabajo."},
 {q:"¿Qué representa el área encerrada por el ciclo en el diagrama p–V?",o:["el trabajo realizado por ciclo","el calor recibido de la fuente caliente","la variación de energía interna"],a:0,
  e:"W = ∮p dV; en el diagrama T–S el mismo valor aparece como el área ∮T dS."},
 {q:"Predice y luego comprueba: subes la relación de compresión del ciclo Otto de 8 a 12. El rendimiento…",o:["aumenta","disminuye","no cambia"],a:0,
  e:"η = 1 − r<sup>1−γ</sup> crece con r."},
 {q:"Predice y luego comprueba: quitas el regenerador del ciclo Stirling. El rendimiento…",o:["cae por debajo del de Carnot","sigue siendo el de Carnot","aumenta"],a:0,
  e:"El calor del calentamiento isócoro debe tomarse ahora de la fuente caliente."},
 {q:`Lee en la aplicación: el rendimiento del ciclo Otto para aire (gas ideal) con r = 8.`,a:56.47,u:"%",tol:0.01,e:`η = 1 − 8^(−0,4) = 56,5 %.`},
 {q:`Lee en la aplicación: el rendimiento del ciclo de Carnot entre 300 K y 1500 K, para CO₂ de van der Waals.`,a:80,u:"%",tol:0.01,e:`1 − 300/1500 = 80 %, sea cual sea el gas y el modelo.`},
 {make(){const Tc=qr(280,350,10),Th=qr(500,1500,50),e=100*(1-Tc/Th);return{q:`Calcula: el rendimiento máximo de una máquina térmica que trabaja entre ${Tc} K y ${Th} K.`,a:e,u:"%",tol:0.01,e:`η = 1 − ${Tc}/${Th} = ${qf(e)} %.`};}},
 {make(){const r=qr(6,20),e=100*(1-Math.pow(r,-0.4));return{q:`Calcula: el rendimiento de un ciclo Otto ideal con relación de compresión ${r}, para aire (γ = 1,4).`,a:e,u:"%",tol:0.01,e:`η = 1 − ${r}^(−0,4) = ${qf(e)} %.`};}}
];
