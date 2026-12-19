// Întrebările quizului pentru laboratorul punctul Curie (română).
const QUIZ=[
 {q:"Peste temperatura Curie, o ferită devine…",o:["paramagnetică, cu permeabilitatea apropiată de 1", "supraconductoare, cu rezistență electrică nulă", "un magnet permanent, cu remanență mare"],a:0,
  e:"Agitația termică distruge ordonarea momentelor magnetice; magnetizarea spontană se anulează la T<sub>C</sub>."},
 {q:"De ce cele două înfășurări secundare sunt legate în opoziție?",o:["fără ferită tensiunile lor se compensează, deci indicația depinde doar de ferită", "pentru a dubla tensiunea indusă și a ușura citirea milivoltmetrului", "pentru a proteja dioda redresoare de vârfurile de tensiune ale transformatorului"],a:0,
  e:"Este un montaj diferențial (de zero): miezul de ferită dintr-o înfășurare strică simetria, iar semnalul măsoară permeabilitatea lui."},
 {q:"Anticipează, apoi verifică: pe măsură ce ferita este încălzită spre T<sub>C</sub>, indicația milivoltmetrului…",o:["rămâne mare (chiar crește puțin), apoi scade brusc aproape de T<sub>C</sub>", "scade liniar de la temperatura camerei până la zero la T<sub>C</sub>", "crește nelimitat, tot mai repede aproape de T<sub>C</sub>"],a:0,
  e:"Permeabilitatea are adesea un mic maxim chiar sub T<sub>C</sub> (efectul Hopkinson), apoi se prăbușește când ordinea magnetică dispare."},
 {q:"Anticipează, apoi verifică: la răcire, semnalul revine…",o:["practic la aceeași temperatură, puțin decalat din cauza întârzierii termice", "niciodată: odată depășit punctul Curie, tranziția este ireversibilă", "doar după ce ferita a fost magnetizată din nou cu un câmp intens"],a:0,
  e:"Tranziția Curie este reversibilă; mica diferență dintre încălzire și răcire este o întârziere termică, iar media celor două este cea mai bună estimare."},
 {q:`Măsoară în aplicație: ferita A. La ce temperatură dispare semnalul (punctul Curie)?`,a:72,u:"°C",abs:4,e:`T<sub>C</sub> ≈ 72 °C pentru ferita A (se acceptă ±4 °C; fă media estimărilor de la încălzire și de la răcire).`},
 {q:`Măsoară în aplicație: ferita C. Ce temperatură Curie găsești?`,a:128,u:"°C",abs:5,e:`T<sub>C</sub> ≈ 128 °C (se acceptă ±5 °C).`},
 {make(){const tc=qr(60,140),t=qr(20,tc-10),a=Math.pow((tc-t)/(tc-20),1/3);return{q:`Calculează: aproape de punctul Curie magnetizarea spontană urmează M ∝ (T<sub>C</sub> − T)<sup>1/3</sup>. Pentru T<sub>C</sub> = ${tc} °C, cât este M(${t} °C)/M(20 °C)?`,a,u:"",tol:0.01,e:`M(t)/M(20) = [(T<sub>C</sub> − t)/(T<sub>C</sub> − 20)]<sup>1/3</sup> = ${qf(a,3)}.`};}},
 {make(){const tc=qr(60,140),a=tc+273.15;return{q:`Calculează: o ferită are punctul Curie la ${tc} °C. Cât este această temperatură în kelvini?`,a,u:"K",abs:0.2,e:`T = t + 273,15 = ${qf(a,5)} K.`};}}
];
