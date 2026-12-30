// Preguntas del cuestionario para el laboratorio de pulsaciones y efecto Doppler (español).
const QUIZ=[
 {q:"¿Qué frecuencia tienen las pulsaciones entre sonidos de 440 Hz y 443 Hz?",o:["3 Hz","441,5 Hz","883 Hz"],a:0,e:"f<sub>b</sub> = |f₂ − f₁|."},
 {q:"¿Cómo averiguas si el diapasón desconocido está por encima o por debajo del de referencia?",o:["bajas un poco su frecuencia (con un jinete) y ves si las pulsaciones se hacen más lentas o más rápidas","mides con más precisión la frecuencia de las pulsaciones","lo golpeas más fuerte"],a:0,e:"Si f₂ > f₁, bajar f₂ reduce la diferencia, así que las pulsaciones se hacen más lentas."},
 {q:"Predice y luego comprueba: duplicas la velocidad del carrito que se acerca. El desplazamiento Doppler…",o:["se duplica (casi exactamente)","se reduce a la mitad","no cambia"],a:0,e:"f′ − f₀ ≈ f₀v/c."},
 {q:"Predice y luego comprueba: con la misma velocidad, cambias la fuente móvil por el receptor móvil. El desplazamiento…",o:["sigue prácticamente igual","cambia de signo","se duplica"],a:0,e:"La diferencia solo aparece en el orden (v/c)²."},
  {q:"Mide en la aplicación: ¿cuánto vale la razón de los desplazamientos Doppler con el nivel 4 y con el nivel 2 (mismo sentido)?",a:2,u:"",tol:0.1,e:"El desplazamiento es proporcional a la velocidad, y los niveles 4 y 2 dan velocidades en una razón de aproximadamente 2."},
 {q:"Mide en la aplicación: ¿cuánto vale la razón de los desplazamientos Doppler al acercarse y al alejarse (en valor absoluto), con el mismo nivel de velocidad?",a:1,u:"",tol:0.03,e:"|f′ − f₀| es prácticamente igual en los dos sentidos."},
 {make(){const N=qr(3,12),t=qr(15,60)/10,f=N/t;return{q:`Calcula: entre dos mínimos de la envolvente, separados ${qf(t)} s, hay ${N} pulsaciones. ¿Cuál es la frecuencia de las pulsaciones?`,a:f,u:"Hz",tol:0.01,e:`f<sub>b</sub> = N/Δt = ${qf(f,3)} Hz.`};}},
 {make(){const v=qr(30,120)/100,c=qr(340,348),f0=2000,df=f0*v/c;return{q:`Calcula: un altavoz de ${f0} Hz se acerca a un micrófono a ${qf(v)} m/s; la velocidad del sonido es ${c} m/s. ¿Cuánto aumenta la frecuencia recibida (para v ≪ c)?`,a:df,u:"Hz",tol:0.01,e:`Δf ≈ f₀v/c = ${qf(df,3)} Hz.`};}}
];
