// Preguntas del cuestionario de la aplicación sobre los modos de las membranas (español).
const QUIZ=[
 {make(){const a=qr(20,60)/100,m=qr(1,3),n=qr(1,3);const l=(m*m+n*n)*Math.PI**2/(a*a);return{q:`Calcula el valor propio λ del modo (${m}, ${n}) de una membrana cuadrada de lado ${qf(a)} m, fija en el borde.`,a:l,u:"m⁻²",tol:0.01,
  e:`λ = (m² + n²)π²/a² = ${m*m+n*n}·π²/${qf(a)}² ≈ ${qf(l)} m⁻².`};}},
 {make(){const R=qr(10,40)/100,c=qr(50,150);const f=c*2.404826/(2*Math.PI*R);return{q:`Calcula la frecuencia fundamental de un tambor circular de radio ${qf(R)} m, en el que las ondas transversales viajan a ${c} m/s (j₀₁ = 2,405).`,a:f,u:"Hz",tol:0.01,
  e:`ω = c·j₀₁/R, así que f = c·j₀₁/(2πR) = ${c}·2,405/(2π·${qf(R)}) ≈ ${qf(f)} Hz.`};}},
 {make(){const A=qr(20,90)/100,L=qr(25,40)/10,l=qr(100,600);const N=A*l/(4*Math.PI)-L*Math.sqrt(l)/(4*Math.PI);return{q:`Calcula con la ley de Weyl el número aproximado de modos con λ < ${l} para una membrana de área ${qf(A)} y perímetro ${qf(L)} (en las mismas unidades).`,a:N,u:"",tol:0.02,
  e:`N ≈ Aλ/4π − L√λ/4π = ${qf(A*l/(4*Math.PI))} − ${qf(L*Math.sqrt(l)/(4*Math.PI))} ≈ ${qf(N)}.`};}},
 {q:"Calcula la razón f₂/f₁ para una membrana cuadrada (modos (1, 2) y (1, 1)).",a:Math.sqrt(2.5),u:"",tol:0.01,e:"λ₂/λ₁ = 5/2, así que f₂/f₁ = √2,5 ≈ 1,581."},
 {q:"¿Por qué un tambor no tiene una altura musical tan clara como una cuerda?",o:["sus frecuencias propias no son múltiplos enteros de la fundamental","un tambor no tiene modos propios","un tambor vibra en un solo modo"],a:0,e:"Para el círculo, las razones son 1,593; 2,136; 2,295, etc., dadas por los ceros de las funciones de Bessel."},
 {q:"¿Qué son las líneas nodales?",o:["las líneas en las que la membrana queda quieta en un modo propio","los lados de los triángulos de la malla","las líneas de campo"],a:0,e:"En ellas el desplazamiento es siempre cero; la arena esparcida se acumula allí."},
 {q:"¿Cómo son los valores propios calculados con elementos finitos (masa consistente) respecto a los exactos?",o:["mayores o iguales","menores","pueden ser de cualquier forma"],a:0,e:"El método es de tipo Rayleigh–Ritz, así que da cotas superiores."},
 {q:"¿Por qué λ₁ converge más despacio en la forma de L que en el círculo?",o:["por la esquina entrante, donde el modo tiene una singularidad","porque la forma de L tiene menor área","porque la forma de L no tiene modos degenerados"],a:0,e:"Cerca de la esquina de 270°, el gradiente del modo se hace infinito y los elementos lineales lo aproximan peor."},
 {q:"¿En qué magnitud física se convierte λ en la interpretación de punto cuántico?",o:["la energía, en unidades con ħ²/2m = 1","la frecuencia angular","la carga del electrón"],a:0,e:"La ecuación −Δψ = (2mE/ħ²)ψ tiene la misma forma que la ecuación de la membrana."},
];
