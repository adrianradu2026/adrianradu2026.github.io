// Întrebările quizului pentru laboratorul fotometrie (română).
const QUIZ=[
 {q:"Pentru o sursă punctiformă, când distanța se dublează, iluminarea…",o:["devine de 4 ori mai mică", "devine de 2 ori mai mică", "nu se schimbă deloc"],a:0,
  e:"Același flux se distribuie pe o sferă a cărei arie crește ca r²: E = I/r²."},
 {q:"Într-un grafic log–log al lui E în funcție de r pentru o sursă punctiformă, dreapta are panta…",o:["−2", "−1", "+2"],a:0,
  e:"lg E = lg I − 2 lg r; ordonata la origine dă intensitatea luminoasă I."},
 {q:"Prezice, apoi verifică: cu panoul difuzant extins, la distanțe mici iluminarea crește…",o:["mai încet decât 1/r²", "mai repede decât 1/r²", "exact ca 1/r²"],a:0,
  e:"Pentru un disc de rază a, E = I/(r² + a²): legea 1/r² este valabilă doar pentru r ≫ a."},
 {q:"Prezice, apoi verifică: rotești luxmetrul cu 60° față de direcția sursei. Iluminarea…",o:["se înjumătățește", "scade la zero", "nu se schimbă"],a:0,
  e:"Legea lui Lambert: E = I cos θ/r², iar cos 60° = 0,5."},
 {"q": "Măsurați iluminarea produsă de becul mic la 50 cm și la 100 cm, cu detectorul orientat spre sursă. După scăderea fondului, ce raport E(50 cm)/E(100 cm) obțineți?", "a": 4, "u": "", "tol": 0.06, "e": "Legea inversului pătratului distanței dă (100/50)² = 4. Factorul de etalonare se simplifică în raport."},
 {q:`Măsoară în aplicație: becul mic, luxmetrul la distanță fixă, rotit cu 60°. Cât este E(60°)/E(0°) (fondul scăzut)?`,a:0.5,u:"",abs:0.03,e:`cos 60° = 0,5 (se acceptă ±0,03).`},
 {make(){const I=qr(20,200),r=qr(20,150),t=qr(0,8)*10,a=I*Math.cos(t*Math.PI/180)/(r/100)**2;return{q:`Calculează: o sursă punctiformă de ${I} cd, o suprafață la r = ${r} cm, înclinată cu θ = ${t}° față de raze. Cât este iluminarea?`,a,u:"lx",tol:0.01,e:`E = I cos θ/r² = ${qf(a,3)} lx.`};}},
 {make(){const A=qr(2,10),r=qr(10,60),a=(1-r*r/(r*r+A*A))*100;return{q:`Calculează: un disc luminos de rază a = ${A} cm, observat pe axa lui la r = ${r} cm. Cu cât (în %) este E mai mică decât valoarea pentru o sursă punctiformă I/r²?`,a,u:"%",tol:0.01,e:`E = I/(r² + a²), deci deficitul relativ este a²/(r² + a²) = ${qf(a,3)}%.`};}}
];
