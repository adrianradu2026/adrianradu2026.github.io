// Preguntas del cuestionario para el laboratorio de radiometría (español).
const QUIZ=[
 {q:"La tasa de dosis producida por una fuente gamma puntual, lejos de cualquier blindaje, disminuye con la distancia…",o:["como 1/r²", "como 1/r", "exponencialmente"],a:0,
  e:"Los mismos fotones atraviesan esferas de área cada vez mayor: Ḋ = ΓA/r²."},
 {q:"Con la constante de tiempo larga, la aguja del radiómetro…",o:["oscila menos, pero tarda más en llegar al nuevo valor", "oscila más, pero llega antes al nuevo valor", "marca una tasa de dosis menor a cualquier distancia"],a:0,
  e:"El instrumento promedia durante más tiempo: menores fluctuaciones a cambio de una respuesta lenta, útil a tasas bajas."},
 {q:"Predice y luego comprueba: 10 mm de plomo delante del ⁶⁰Co y delante del ¹³⁷Cs. La tasa de dosis se reduce…",o:["menos para el ⁶⁰Co: sus fotones son más penetrantes", "más para el ⁶⁰Co: sus fotones son menos penetrantes", "por igual: el plomo atenúa todos los fotones del mismo modo"],a:0,
  e:"En el plomo μ ≈ 0,66 cm⁻¹ a 1,25 MeV y 1,24 cm⁻¹ a 662 keV."},
 {q:"Predice y luego comprueba: duplicas la distancia a la fuente. La tasa de dosis, tras restar el fondo,…",o:["baja a la cuarta parte", "baja a la mitad", "no cambia"],a:0,
  e:"Solo la tasa neta cumple la ley del inverso del cuadrado; el fondo no depende de la distancia."},
 {q:`Mide en la aplicación: ¹³⁷Cs, sin blindaje. ¿Cuál es el cociente entre las tasas de dosis netas (restado el fondo) a 0,5 m y a 1 m?`,a:4,u:"",tol:0.1,e:`(1/0,5)² = 4 (se acepta un 10%).`},
 {q:`Mide en la aplicación: ¹³⁷Cs con los blindajes de plomo. ¿Qué espesor de semirreducción del plomo obtienes?`,a:Math.LN2/1.24*10,u:"mm",tol:0.12,e:`d<sub>½</sub> = ln 2/μ, con μ = 1,24 cm⁻¹: unos 5,6 mm (se acepta un 12%).`},
 {make(){const D=qr(5,80)/10,r=qr(5,30)/10,a=D*r*r/0.0927;return{q:`Calcula: una fuente de ¹³⁷Cs da una tasa de dosis neta de ${qf(D)} µSv/h a ${qf(r)} m. ¿Cuál es su actividad? (Γ = 0,0927 µSv·m²/(h·MBq))`,a,u:"MBq",tol:0.01,e:`A = Ḋr²/Γ = ${qf(a,3)} MBq.`};}},
 {make(){const A=qr(5,40),L=[0.5,1,2.5,5][qr(0,3)],a=Math.sqrt(0.0927*A/L);return{q:`Calcula: una fuente de ¹³⁷Cs tiene A = ${A} MBq. ¿A partir de qué distancia la tasa de dosis es inferior a ${qf(L)} µSv/h? (Γ = 0,0927 µSv·m²/(h·MBq))`,a,u:"m",tol:0.01,e:`r₁ = √(ΓA/Ḋ) = ${qf(a,3)} m.`};}}
];
