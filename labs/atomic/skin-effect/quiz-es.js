// Preguntas del cuestionario para el laboratorio del efecto pelicular (español).
const QDL=(s,f)=>1/Math.sqrt(Math.PI*f*4e-7*Math.PI*s)*1000;   // penetration depth (mm), σ in S/m, f in Hz
const QUIZ=[
 {q:"Un campo electromagnético alterno penetra en un metal solo en una capa delgada porque…",o:["las corrientes de Foucault que induce crean un campo que se le opone", "el metal es magnético y concentra el campo en su superficie", "el campo es absorbido por la fina capa de óxido de la superficie"],a:0,
  e:"La amplitud decae como e<sup>−x/δ</sup>, con δ = 1/√(πfμ₀σ)."},
 {q:"La profundidad de penetración es menor…",o:["a mayor frecuencia y en un mejor conductor", "a menor frecuencia y en un mejor conductor", "a mayor frecuencia y en un peor conductor"],a:0,
  e:"δ ∝ 1/√(fσ)."},
 {q:"Predice y luego comprueba: multiplicas la frecuencia por cuatro. La profundidad de penetración…",o:["se reduce a la mitad", "se hace cuatro veces menor", "se duplica"],a:0,
  e:"δ ∝ 1/√f."},
 {q:"Predice y luego comprueba: en la gráfica de ln U frente al espesor total de metal, los puntos con una o más láminas caen sobre…",o:["una recta que no pasa por el punto sin láminas", "una recta que pasa también por el punto sin láminas", "una recta horizontal, sea cual sea el número de láminas"],a:0,
  e:"La reflexión en la superficie del paquete da una caída adicional, la misma sea cual sea el número de láminas; solo se usa la pendiente."},
 {make(){const a=QDL(5.8e7,5e4);return{q:`Mide en la aplicación: cobre, f = 50 kHz. ¿Qué profundidad de penetración obtienes de la pendiente?`,a,u:"mm",tol:0.06,e:`δ = 1/√(πfμ₀σ) ≈ ${qf(a,3)} mm para σ = 5,8 × 10⁷ S/m (se acepta un 6%).`};}},
 {q:`Mide en la aplicación: cobre. ¿Qué conductividad obtienes?`,a:5.8,u:"× 10⁷ S/m",tol:0.09,e:`σ = 1/(πfμ₀δ²) ≈ 5,8 × 10⁷ S/m (se acepta un 9%).`},
 {make(){const s=qr(8,60)/10,f=qr(1,20)*10,a=QDL(s*1e7,f*1000);return{q:`Calcula: ¿cuál es la profundidad de penetración en un metal con σ = ${qf(s)} × 10⁷ S/m a f = ${f} kHz? (μ₀ = 4π × 10⁻⁷ H/m)`,a,u:"mm",tol:0.01,e:`δ = 1/√(πfμ₀σ) = ${qf(a,3)} mm.`};}},
 {make(){const d=qr(10,90)/100,dl=qr(15,60)/100,a=Math.exp(-d/dl);return{q:`Calcula: δ = ${qf(dl)} mm. ¿En qué factor se reduce la amplitud del campo en un espesor de ${qf(d)} mm de metal?`,a,u:"",tol:0.01,e:`e<sup>−d/δ</sup> = ${qf(a,3)}.`};}}
];
