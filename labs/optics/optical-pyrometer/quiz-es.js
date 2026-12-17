// Preguntas del cuestionario para el laboratorio del pirómetro óptico (español).
const C2=1.4388e-2,LAM=650e-9,TB=(T,e)=>1/(1/T-LAM/C2*Math.log(e));
const QUIZ=[
 {q:"Para un cuerpo que no es un cuerpo negro (ε < 1), la temperatura de brillo T<sub>b</sub> medida por el pirómetro es…",o:["menor que la temperatura real", "mayor que la temperatura real", "igual a la temperatura real"],a:0,
  e:"El cuerpo radia ε veces menos que un cuerpo negro a la misma T, así que un cuerpo negro más frío parecería igual de brillante: 1/T = 1/T<sub>b</sub> + (λ/c₂) ln ε, con ln ε < 0."},
 {q:"¿Por qué el pirómetro usa un filtro rojo estrecho?",o:["la comparación se hace a una sola longitud de onda, donde se aplica la ley de Wien", "la luz roja es la más intensa a todas las temperaturas del horno", "el filtro protege el filamento del calor del horno"],a:0,
  e:"A una sola longitud de onda la radiancia depende solo de T y de ε(λ); comparar colores mezclaría longitudes de onda con emisividades distintas."},
 {q:"Predice y luego comprueba: a la misma temperatura real, ¿qué cuerpo da la menor temperatura de brillo?",o:["la cinta de wolframio (ε ≈ 0,43)", "la barra de grafito (ε ≈ 0,88)", "la abertura del horno (cuerpo negro)"],a:0,
  e:"Cuanto menor es la emisividad, mayor es la diferencia T − T<sub>b</sub>; para el cuerpo negro T<sub>b</sub> = T."},
 {q:"Predice y luego comprueba: subes la temperatura del horno. La corriente del filamento necesaria para que este desaparezca…",o:["aumenta", "disminuye", "no cambia"],a:0,
  e:"Un cuerpo más caliente es más brillante en el rojo, así que el filamento debe calentarse más (más corriente) para igualarlo."},
 {make(){const a=TB(2000,0.43);return{q:`Mide en la aplicación: cinta de wolframio a 2000 K. ¿Qué temperatura de brillo T<sub>b</sub> lees en la curva de calibración?`,a,u:"K",abs:15,e:`1/T<sub>b</sub> = 1/T − (λ/c₂) ln ε con ε = 0,43: T<sub>b</sub> ≈ ${qf(a,4)} K (se acepta ±15 K).`};}},
 {make(){const a=TB(1500,0.88);return{q:`Mide en la aplicación: barra de grafito a 1500 K. ¿Qué temperatura de brillo obtienes?`,a,u:"K",abs:15,e:`Con ε = 0,88, T<sub>b</sub> ≈ ${qf(a,4)} K (se acepta ±15 K): el grafito es casi negro.`};}},
 {make(){const Tb=qr(110,240)*10,e=qr(20,95)/100,a=1/(1/Tb+LAM/C2*Math.log(e));return{q:`Calcula: el pirómetro (λ = 650 nm) da T<sub>b</sub> = ${Tb} K para un cuerpo con ε = ${qf(e)}. ¿Cuál es su temperatura real? (c₂ = 1,4388 × 10⁻² m·K)`,a,u:"K",tol:0.003,e:`1/T = 1/T<sub>b</sub> + (λ/c₂) ln ε, así que T = ${qf(a,4)} K.`};}},
 {make(){const T=qr(120,250)*10,e0=qr(20,95)/100,Tb=Math.round(TB(T,e0)),a=Math.exp((1/T-1/Tb)*C2/LAM);return{q:`Calcula: un termopar da T = ${T} K y el pirómetro (λ = 650 nm) da T<sub>b</sub> = ${Tb} K. ¿Cuál es la emisividad a 650 nm?`,a,u:"",abs:0.01,e:`ε = exp[(c₂/λ)(1/T − 1/T<sub>b</sub>)] = ${qf(a,2)}.`};}}
];
