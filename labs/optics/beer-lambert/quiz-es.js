// Preguntas del cuestionario para la ley de Beer–Lambert (español).
const QUIZ=[
 {q:"¿Qué significa una absorbancia A = 2?",o:["pasa el 1 % de la luz","pasa el 2 % de la luz","pasa la mitad de la luz"],a:0,e:"T = 10^(−A) = 0,01."},
 {q:"¿Por qué se calibra en el máximo de la banda de absorción?",o:["la sensibilidad es máxima y el ancho de la rendija importa menos","ahí la lámpara es más intensa","ahí la disolución no absorbe"],a:0,e:"En el máximo el espectro es plano y ε es mayor."},
 {q:"Predice y luego comprueba: si duplicas el espesor de la cubeta, una transmitancia del 50 % pasa a ser…",o:["25 %","0 %","12,5 %"],a:0,e:"T = 10^(−εcl): la absorbancia se duplica, la transmitancia se eleva al cuadrado."},
 {q:"Predice y luego comprueba: con la rendija de 20 nm en lugar de 2 nm, la absorbancia medida en el máximo estrecho del azul de metileno…",o:["disminuye","aumenta","no cambia"],a:0,e:"La rendija ancha mezcla longitudes de onda menos absorbidas."},
 {q:"Mide en la aplicación: ¿en qué longitud de onda está el máximo más alto del permanganato (nm)? (aproximadamente)",a:526,u:"nm",abs:5,e:"La banda del permanganato tiene su máximo principal en unos 525 nm."},
 {q:"Mide en la aplicación: ¿cuánto vale la absorbancia de la disolución de KMnO₄ de 0,20 mmol/L, en la cubeta de 1 cm, a 525 nm? (aproximadamente)",a:0.5,u:"",tol:0.1,e:"A = ε·c·l ≈ 2500 · 2·10⁻⁴ · 1."},
 {make(){const T=qr(5,90),A=-Math.log10(T/100);return{q:`Calcula: la absorbancia de una muestra con una transmitancia del ${T} %.`,a:A,u:"",tol:0.01,e:`A = −log(T) = ${qf(A,4)}.`};}},
 {make(){const e=qr(10,80)*100,l=[1,2,5][qr(0,2)],A=qr(20,90)/100,c=A/(e*l)*1000;return{q:`Calcula: una disolución con ε = ${e} L·mol⁻¹·cm⁻¹ tiene A = ${qf(A,3)} en una cubeta de ${l} cm. ¿Cuánto vale su concentración (mmol/L)?`,a:c,u:"mmol/L",tol:0.01,e:`c = A/(ε·l) = ${qf(c,4)} mmol/L.`};}}
];
