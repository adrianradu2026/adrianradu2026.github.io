// Întrebările quizului pentru laboratorul legea lui Planck (română).
const QUIZ=[
 {q:"Spectrul radiației termice a unui corp negru depinde…",o:["doar de temperatura lui", "de materialul din care este făcut", "de forma lui"],a:0,
  e:"Legea lui Planck conține doar temperatura și constante universale; un corp real, ca wolframul, diferă prin emisivitate."},
 {q:"Când temperatura crește, maximul curbei lui Planck…",o:["se deplasează spre lungimi de undă mai mici", "se deplasează spre lungimi de undă mai mari", "rămâne pe loc; îi crește doar înălțimea"],a:0,
  e:"λ<sub>max</sub>T = 2898 µm·K."},
 {q:"Prezice, apoi verifică: tensiunea lămpii mărită de la 6 V la 12 V. Semnalul prin filtrul de 450 nm, față de cel prin filtrul de 1600 nm,…",o:["crește mult mai mult", "crește mai puțin", "crește cu același factor"],a:0,
  e:"La lungimi de undă mici radianța depinde de temperatură aproape exponențial, e<sup>−hc/(λkT)</sup>; în infraroșu dependența este mult mai slabă."},
 {q:"Prezice, apoi verifică: cu roata în poziția opacă, aparatul arată…",o:["un semnal mic S₀, care trebuie scăzut din toate citirile", "exact zero, deci nu trebuie scăzut nimic", "cel mai mare semnal, fiindcă niciun filtru nu absoarbe lumina"],a:0,
  e:"Detectorul vede și radiația mediului și are o derivă proprie."},
 {q:`Măsoară în aplicație: lampa la 12 V. Ce temperatură a filamentului obții?`,a:3150,u:"K",tol:0.06,e:`Circa 3150 K (se acceptă 6%).`},
 {q:`Măsoară în aplicație: lampa la 6 V. Ce temperatură a filamentului obții?`,a:2400,u:"K",tol:0.06,e:`Circa 2400 K (se acceptă 6%).`},
 {make(){const T=qr(20,60)*100,a=2897.8e3/T;return{q:`Calculează: la ce lungime de undă este maximul spectrului unui corp negru la T = ${T} K?`,a,u:"nm",tol:0.01,e:`λ<sub>max</sub> = 2897,8 µm·K/T = ${qf(a,4)} nm.`};}},
 {make(){const T1=qr(20,28)*100,T2=T1+qr(2,8)*100,a=Math.pow(T2/T1,4);return{q:`Calculează: temperatura unui filament crește de la ${T1} K la ${T2} K. De câte ori crește puterea totală radiată (legea Stefan–Boltzmann)?`,a,u:"",tol:0.01,e:`P ∝ T⁴: (T₂/T₁)⁴ = ${qf(a,3)}.`};}}
];
