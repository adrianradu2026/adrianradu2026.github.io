// Preguntas del cuestionario para el punto crítico (español).
const QUIZ=[
 {q:"¿Por qué la presión se mantiene constante en la meseta aunque el volumen disminuya?",o:["el vapor se convierte en líquido","el gas se vuelve ideal","el mercurio se comprime"],a:0,e:"A la presión de saturación, la compresión solo pasa sustancia de la fase de vapor a la líquida."},
 {q:"¿Qué le ocurre a un gas comprimido isotérmicamente por encima de la temperatura crítica?",o:["no se licúa, por mucho que se comprima","se licúa a presiones muy altas","se solidifica directamente"],a:0,e:"Por encima de T_c no hay coexistencia líquido–vapor."},
 {q:"Predice y luego comprueba: a una temperatura mayor (por debajo de la crítica), la meseta es…",o:["más corta y a mayor presión","más larga y a mayor presión","más corta y a menor presión"],a:0,e:"La presión de saturación crece con la temperatura y las densidades del líquido y del vapor se acercan."},
 {q:"Predice y luego comprueba: a 20 °C y 4 cm³, el producto p·V (con la presión absoluta), respecto a ν·R·T, es…",o:["menor","mayor","igual"],a:0,e:"A estas densidades domina la atracción entre las moléculas."},
 {make(){const tc=qr(300,330),pc=qr(35,50),a=27*8.314*8.314*tc*tc/(64*pc*1e5);return{q:`Calcula: la constante a de un gas con T_c = ${tc} K y p_c = ${pc} bar (en Pa·m⁶/mol²).`,a:a,u:"Pa·m⁶/mol²",tol:0.02,e:`a = 27·R²·T_c²/(64·p_c) = ${qf(a,3)} Pa·m⁶/mol².`};}},
 {make(){const tc=qr(300,330),pc=qr(35,50),b=8.314*tc/(8*pc*1e5)*1e6;return{q:`Calcula: la constante b de un gas con T_c = ${tc} K y p_c = ${pc} bar (en cm³/mol).`,a:b,u:"cm³/mol",tol:0.02,e:`b = R·T_c/(8·p_c) = ${qf(b,3)} cm³/mol.`};}},
 {q:"Mide en la aplicación: a 20 °C, el manómetro marca en la meseta aproximadamente…",o:["25–26 bar","5 bar","45 bar"],a:0,e:"La presión de saturación del fluido a 20 °C es de unos 26,7 bar absolutos."},
 {q:"Mide en la aplicación: a 50 °C, comprimiendo hasta el límite de presión permitido, en el capilar…",o:["no aparece ningún menisco","aparece un menisco a 1 cm³","el líquido llena el capilar y el menisco sigue visible"],a:0,e:"50 °C está por encima de la temperatura crítica."}
];
