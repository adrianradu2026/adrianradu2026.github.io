// Preguntas del cuestionario para el laboratorio de la doble rendija de Young (español).
const NF=(d,b)=>{const m=d/b,K=Math.abs(m-Math.round(m))<1e-9?Math.round(m)-1:Math.floor(m);return 2*K+1;};
const QUIZ=[
 {q:"La interfranja en el experimento de Young es i = λD/d. Si duplicas la separación de las rendijas d…",o:["las franjas quedan el doble de juntas", "las franjas quedan el doble de separadas", "la interfranja no cambia"],a:0,
  e:"i ∝ 1/d: fuentes más separadas dan una variación más rápida de la diferencia de camino a lo largo de la pantalla."},
 {q:"El brillo de las franjas disminuye lejos del centro porque…",o:["las franjas están moduladas por la figura de difracción de cada rendija", "el haz láser se debilita hacia sus bordes, como cualquier haz", "la pantalla está más lejos de las rendijas en los bordes de la figura"],a:0,
  e:"I(x) es el producto de la interferencia cos² y la envolvente (sen u/u)² de una rendija, cuyo primer cero está en x = λD/b."},
 {q:"Predice y luego comprueba: con el LED blanco, las franjas…",o:["son coloreadas, y solo se ven unas pocas", "son idénticas a las de un láser", "desaparecen por completo de la pantalla"],a:0,
  e:"Cada longitud de onda tiene su propia interfranja; solo coinciden en el centro, y lejos de él los colores se mezclan y las franjas se difuminan."},
 {q:"Predice y luego comprueba: mismas rendijas y misma distancia, el láser azul (450 nm) en lugar del rojo (650 nm). La interfranja…",o:["disminuye", "aumenta", "no cambia"],a:0,
  e:"i = λD/d disminuye con λ."},
 {q:`Mide en la aplicación: láser He-Ne, separación de las rendijas d = 0,25 mm, D = 2,0 m. ¿Cuál es la interfranja i?`,a:632.8e-9*2/0.25e-3*1000,u:"mm",tol:0.02,e:`i = λD/d = 632,8 nm × 2 m / 0,25 mm ≈ 5,06 mm (se acepta un 2%). Mide n interfranjas a la vez.`},
 {q:`Mide en la aplicación: diodo láser rojo (650 nm), d = 0,10 mm, D = 1,0 m. ¿Cuál es la interfranja?`,a:6.5,u:"mm",tol:0.02,e:`i = λD/d = 6,5 mm (se acepta un 2%).`},
 {make(){const d=[0.1,0.15,0.25,0.5][qr(0,3)],D=qr(10,60)/20,i=qr(10,150)/10,a=i*1e-3*d*1e-3/D*1e9;return{q:`Calcula: rendijas separadas ${qf(d)} mm, pantalla a D = ${qf(D)} m, interfranja i = ${qf(i)} mm. ¿Cuál es la longitud de onda?`,a,u:"nm",tol:0.01,e:`λ = id/D = ${qf(a,4)} nm.`};}},
 {make(){const d=[0.1,0.15,0.25,0.5][qr(0,3)],b=[0.02,0.04,0.08][qr(0,2)],a=NF(d,b);return{q:`Calcula: separación de las rendijas d = ${qf(d)} mm, anchura de cada rendija b = ${qf(b)} mm. ¿Cuántas franjas brillantes hay dentro del máximo central de difracción?`,a,u:"",abs:0.1,e:`El cero de difracción en x = λD/b corresponde al orden de interferencia d/b = ${qf(d/b,3)}; las franjas brillantes con |k| < d/b están dentro (una franja justo en el cero falta): ${a} franjas.`};}}
];
