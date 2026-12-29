// Întrebările quizului pentru laboratorul legile lui Kirchhoff (română).
const QUIZ=[
 {q:"Prima lege a lui Kirchhoff (suma curenților într-un nod este zero) exprimă…",o:["conservarea sarcinii electrice","conservarea energiei","legea lui Ohm pentru un nod"],a:0,
  e:"Sarcina nu se acumulează în nod în regim staționar: cât intră, atâta iese."},
 {q:"Un curent calculat din legile lui Kirchhoff iese negativ. Ce înseamnă?",o:["sensul lui real este opus celui ales pe schemă","circuitul nu respectă legile lui Kirchhoff","ampermetrul a fost legat greșit"],a:0,
  e:"Sensurile se aleg arbitrar la început; semnul rezultatului dă sensul real."},
 {q:"Anticipează, apoi verifică: cu ambele surse în funcțiune, inițial în același sens, inversezi polaritatea lui E₂. Curentul I₃ prin R₃…",o:["scade (poate chiar să-și schimbe sensul)","crește","rămâne același, R₃ nu este în ramura lui E₂"],a:0,
  e:"Prin superpoziție, contribuția lui E₂ la I₃ își schimbă semnul."},
 {q:"Anticipează, apoi verifică: cu sarcina R<sub>L</sub> și E<sub>Th</sub> pozitivă, mărești R<sub>L</sub>. Tensiunea pe sarcină…",o:["crește spre E<sub>Th</sub>","scade spre zero","rămâne constantă"],a:0,
  e:"U = E<sub>Th</sub>·R<sub>L</sub>/(R<sub>L</sub> + R<sub>Th</sub>), care tinde spre E<sub>Th</sub> în gol."},
 {q:`Măsoară în aplicație: ce rezistență R<sub>Th</sub> a generatorului echivalent obții din dreapta U(I)?`,a:68.8,u:"Ω",tol:0.05,e:`R<sub>Th</sub> = R₁R₂/(R₁ + R₂) ≈ 100·220/320 ≈ 69 Ω, cu abaterea dată de toleranța rezistoarelor.`},
 {q:`Măsoară în aplicație: cu E₁ = 9 V și E₂ = 5 V (același sens), ce curent I₃ măsori?`,a:35.4,u:"mA",tol:0.05,e:`I₃ = (E₁/R₁ + E₂/R₂)/(1/R₁ + 1/R₂ + 1/R₃) / R₃ ≈ 35 mA.`},
 {make(){const E1=qr(4,12),E2=qr(2,10),R1=qr(5,15)*10,R2=qr(10,30)*10,R3=qr(5,20)*10,VA=(E1/R1+E2/R2)/(1/R1+1/R2+1/R3),a=VA/R3*1000;return{q:`Calculează: E₁ = ${E1} V cu R₁ = ${R1} Ω, E₂ = ${E2} V cu R₂ = ${R2} Ω (același sens), R₃ = ${R3} Ω în a treia ramură. Cât este I₃?`,a,u:"mA",tol:0.01,e:`Potențialul nodului: V = (E₁/R₁ + E₂/R₂)/(1/R₁ + 1/R₂ + 1/R₃) = ${qf(VA,4)} V, deci I₃ = V/R₃ = ${qf(a,4)} mA.`};}},
 {make(){const E=qr(30,90)/10,R=qr(20,150),RL=qr(20,200),a=E*E*RL/((RL+R)**2)*1000;return{q:`Calculează: un generator echivalent cu E<sub>Th</sub> = ${qf(E)} V și R<sub>Th</sub> = ${R} Ω alimentează o sarcină de ${RL} Ω. Ce putere primește sarcina?`,a,u:"mW",tol:0.01,e:`P = E²R<sub>L</sub>/(R<sub>L</sub> + R<sub>Th</sub>)² = ${qf(a,4)} mW (maximă pentru R<sub>L</sub> = R<sub>Th</sub>).`};}}
];
