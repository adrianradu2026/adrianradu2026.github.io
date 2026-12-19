// Preguntas del cuestionario para las corrientes de Foucault (español).
const QUIZ=[
 {q:"¿Por qué cae despacio un imán por un tubo de cobre?",o:["las corrientes inducidas en la pared lo frenan (ley de Lenz)","el cobre atrae al imán","el aire del tubo lo frena"],a:0,e:"El flujo variable induce corrientes cuyo campo se opone al movimiento."},
 {q:"¿Por qué la velocidad se vuelve constante?",o:["la fuerza de frenado crece proporcionalmente a la velocidad hasta igualar el peso","el imán se desimanta","el tubo se calienta"],a:0,e:"F = kv; con v = mg/k la aceleración es nula."},
 {q:"Predice y luego comprueba: un cilindro de aluminio no magnético, por el tubo de cobre, cae…",o:["libremente, en unos 0,45 s","tan despacio como el imán","aún más despacio"],a:0,e:"Sin campo magnético no hay flujo variable ni corrientes inducidas."},
 {q:"Predice y luego comprueba: si enfrías el tubo de cobre en nitrógeno líquido, el imán cae…",o:["mucho más despacio","más deprisa","igual"],a:0,e:"La conductividad del cobre crece varias veces, y también k."},
 {q:"Mide en la aplicación: con un imán, en el tubo de cobre de 16 mm con pared de 1,5 mm, ¿cuál es la velocidad límite (cm/s)? (aproximadamente)",a:6.6,u:"cm/s",tol:0.1,e:"v = 0,6 m/Δt ≈ 6–7 cm/s."},
 {q:"Mide en la aplicación: la velocidad límite con tres imanes unidos, comparada con un solo imán, en el mismo tubo, es…",o:["mayor","menor","la misma"],a:0,e:"k crece más despacio que el peso: el frenado procede de las zonas de los polos."},
 {make(){const m=qr(8,30),t=qr(50,250)/10,v=1/t,k=m/1000*9.81/v;return{q:`Calcula: un imán de ${m} g recorre un tubo de 1 m en ${qf(t,3)} s a velocidad constante. ¿Cuánto vale el coeficiente de frenado k (N·s/m)?`,a:k,u:"N·s/m",tol:0.02,e:`v = L/t = ${qf(v,3)} m/s; k = mg/v = ${qf(k,3)} N·s/m.`};}},
 {make(){const kc=qr(10,30)/10,kx=qr(4,25)/10,s=5.8*kx/kc;return{q:`Calcula: en la misma geometría, k = ${qf(kc,2)} N·s/m para el cobre (σ = 5,8·10⁷ S/m) y k = ${qf(kx,2)} N·s/m para una aleación. ¿Cuánto vale σ de la aleación (en 10⁷ S/m)?`,a:s,u:"·10⁷ S/m",tol:0.02,e:`σ_X = σ_Cu·k_X/k_Cu = ${qf(s,3)}·10⁷ S/m.`};}}
];
