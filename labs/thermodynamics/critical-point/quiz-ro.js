// Întrebările quizului pentru punctul critic (română).
const QUIZ=[
 {q:"De ce presiunea rămâne constantă pe palier, deși volumul scade?",o:["vaporii se transformă în lichid","gazul devine ideal","mercurul se comprimă"],a:0,e:"La presiunea de saturație, comprimarea doar mută substanță din faza de vapori în cea lichidă."},
 {q:"Ce se întâmplă cu un gaz comprimat izoterm deasupra temperaturii critice?",o:["nu se lichefiază, oricât ar fi comprimat","se lichefiază la presiuni foarte mari","se solidifică direct"],a:0,e:"Deasupra lui T_c nu există coexistență lichid–vapori."},
 {q:"Prezice, apoi verifică: la o temperatură mai mare (sub cea critică), palierul este…",o:["mai scurt și la presiune mai mare","mai lung și la presiune mai mare","mai scurt și la presiune mai mică"],a:0,e:"Presiunea de saturație crește cu temperatura, iar densitățile lichidului și vaporilor se apropie."},
 {q:"Prezice, apoi verifică: la 20 °C și 4 cm³, produsul p·V (cu presiunea absolută), față de ν·R·T, este…",o:["mai mic","mai mare","egal"],a:0,e:"La aceste densități domină atracția dintre molecule."},
 {make(){const tc=qr(300,330),pc=qr(35,50),a=27*8.314*8.314*tc*tc/(64*pc*1e5);return{q:`Calculează: constanta a pentru un gaz cu T_c = ${tc} K și p_c = ${pc} bar (în Pa·m⁶/mol²).`,a:a,u:"Pa·m⁶/mol²",tol:0.02,e:`a = 27·R²·T_c²/(64·p_c) = ${qf(a,3)} Pa·m⁶/mol².`};}},
 {make(){const tc=qr(300,330),pc=qr(35,50),b=8.314*tc/(8*pc*1e5)*1e6;return{q:`Calculează: constanta b pentru un gaz cu T_c = ${tc} K și p_c = ${pc} bar (în cm³/mol).`,a:b,u:"cm³/mol",tol:0.02,e:`b = R·T_c/(8·p_c) = ${qf(b,3)} cm³/mol.`};}},
 {q:"Măsoară în aplicație: la 20 °C, manometrul arată pe palier aproximativ…",o:["25–26 bar","5 bar","45 bar"],a:0,e:"Presiunea de saturație a fluidului la 20 °C este de circa 26,7 bar absolut."},
 {q:"Măsoară în aplicație: la 50 °C, comprimând până la limita de presiune admisă, în capilar…",o:["nu apare niciun menisc","apare un menisc pe la 1 cm³","lichidul umple tot capilarul și meniscul rămâne vizibil"],a:0,e:"50 °C este peste temperatura critică."}
];
