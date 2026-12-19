// Preguntas del cuestionario para la humedad del aire (español).
const QUIZ=[
 {q:"¿Por qué el termómetro húmedo marca menos que el seco?",o:["la evaporación del agua de la mecha consume calor","el agua de la mecha está más fría","el ventilador solo enfría la mecha"],a:0,e:"El calor latente de vaporización se toma del bulbo del termómetro."},
 {q:"¿Qué marcan los dos termómetros en aire saturado (φ = 100 %)?",o:["la misma temperatura","el húmedo 5 °C menos","el húmedo más que el seco"],a:0,e:"En aire saturado el agua ya no se evapora, así que no hay enfriamiento."},
 {q:"Predice y luego comprueba: sin ventilador, el termómetro húmedo marca, respecto al caso con ventilador…",o:["más","menos","lo mismo"],a:0,e:"El aire quieto alrededor de la mecha se humedece y la evaporación se debilita."},
 {q:"Predice y luego comprueba: la diferencia t − t′ en el sótano, respecto al laboratorio, es…",o:["menor","mayor","igual"],a:0,e:"El aire del sótano está más cerca de la saturación."},
 {make(){const t=qr(18,28),h=qr(30,80),es=6.112*Math.exp(17.62*t/(243.12+t)),e=h/100*es;return{q:`Calcula: la presión de vapor a t = ${t} °C y φ = ${h} % (en hPa).`,a:e,u:"hPa",tol:0.02,e:`e = φ·e_s(t) = ${qf(e,3)} hPa, con e_s = ${qf(es,3)} hPa.`};}},
 {make(){const t=qr(15,28),h=qr(30,90),e=Math.round(h/100*6.112*Math.exp(17.62*t/(243.12+t))*100)/100,a=216.7*e/(t+273.15);return{q:`Calcula: la humedad absoluta para e = ${qf(e,3)} hPa a ${t} °C (en g/m³).`,a:a,u:"g/m³",tol:0.02,e:`a = 216,7·e/T = ${qf(a,3)} g/m³.`};}},
 {q:"Mide en la aplicación: tras mojar la mecha, con el ventilador encendido, la temperatura húmeda se estabiliza en aproximadamente…",o:["1–2 minutos","2 segundos","una hora"],a:0,e:"La constante de tiempo del termómetro ventilado es de unos 15 s."},
 {q:"Mide en la aplicación: cuando el espejo está muy por debajo del punto de rocío, la reflexión baja hacia…",o:["un 40 %","0 %","se mantiene en 100 %"],a:0,e:"El condensado dispersa la mayor parte de la luz, pero no toda."}
];
