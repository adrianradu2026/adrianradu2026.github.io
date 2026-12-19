// Preguntas del cuestionario para la rodadura por un plano inclinado (español).
const QUIZ=[
 {q:"¿De qué depende la aceleración de un cuerpo que rueda sin deslizar por un plano inclinado?",o:["del ángulo y de la relación I/(mr²)","de la masa del cuerpo","del radio del cuerpo"],a:0,e:"a = g·sen θ/(1 + β), con β = I/(mr²); la masa y el radio se simplifican."},
 {q:"¿Qué trabajo realiza el rozamiento estático en la rodadura sin deslizamiento?",o:["cero","negativo, igual a la energía de rotación","positivo"],a:0,e:"El punto de contacto no se desplaza respecto al plano; el rozamiento solo reparte la energía entre traslación y rotación."},
 {q:"Predice y luego comprueba: ¿cuál llega primero a la puerta, desde la misma altura?",o:["la esfera maciza","el cilindro macizo","el tubo delgado"],a:0,e:"La esfera maciza tiene la menor β (0,4) y, por tanto, la mayor aceleración."},
 {q:"Predice y luego comprueba: con una inclinación grande, ¿qué cuerpo empieza a deslizar primero?",o:["el tubo delgado","la esfera maciza","todos con el mismo ángulo"],a:0,e:"tg θ_c = μ(1 + β)/β es mínima para β grande."},
 {make(){const h=qr(4,15)*10,b=[0.4,0.5,2/3,1][qr(0,3)],a=9.81*h/1000/(1+b);return{q:`Calcula: la aceleración de un cuerpo con I/(mr²) = ${qf(b,3)} en un plano con h = ${h} mm y L = 1000 mm, sin resistencia a la rodadura (m/s²).`,a,u:"m/s²",tol:0.01,e:`a = g·(h/L)/(1 + β) = ${qf(a,3)} m/s².`};}},
 {make(){const s=qr(40,100),t=qr(90,220)/100,a=2*s/100/(t*t);return{q:`Calcula: la aceleración si un cuerpo que parte del reposo recorre ${s} cm en ${qf(t,3)} s (m/s²).`,a,u:"m/s²",tol:0.01,e:`a = 2s/t² = ${qf(a,3)} m/s².`};}},
 {q:"Mide en la aplicación: ¿cuánto tarda el cilindro macizo en recorrer 80 cm con h = 100 mm (s)? (aproximadamente)",a:1.58,u:"s",tol:0.03,e:"a ≈ 0,64 m/s², luego t = √(2s/a) ≈ 1,58 s."},
 {q:"Mide en la aplicación: con h = 100 mm, la relación entre el tiempo del tubo delgado y el de la esfera maciza, en la misma distancia, es aproximadamente…",a:1.19,u:"",tol:0.03,e:"t ∝ 1/√a, con a = g·sen θ/(1 + β) menos una pequeña resistencia a la rodadura; con β ≈ 0,96 para el tubo real de pared delgada y 0,4 para la esfera, el cociente es de aproximadamente 1,19."}
];
