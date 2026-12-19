// Întrebările quizului pentru laboratorul efectului Zeeman (română).
const QUIZ=[
 {q:"De ce se despică linia roșie a cadmiului în exact trei componente?",o:["ambele niveluri au spinul total zero și același factor g, deci tranzițiile cu ΔM = 0, ±1 au doar trei deplasări diferite","atomul de cadmiu are trei electroni de valență","etalonul produce trei imagini ale fiecărui inel"],a:0,
  e:"Cu g egal la ambele niveluri, deplasarea depinde doar de ΔM."},
 {q:"De ce lipsește componenta π în observația longitudinală?",o:["dipolul care oscilează paralel cu B nu emite de-a lungul direcției în care oscilează","câmpul magnetic absoarbe componenta π","gaura din pol este prea mică"],a:0,
  e:"Undele luminoase sunt transversale: un dipol nu radiază de-a lungul axei lui."},
 {q:"Prezice, apoi verifică: dublezi câmpul magnetic (în zona fără saturație). Ce se întâmplă cu δ/Δ?",o:["se dublează","rămâne același","crește de patru ori"],a:0,
  e:"Despicarea Δ(1/λ) = μ_B·B/(hc) este proporțională cu B."},
 {q:"Prezice, apoi verifică: când observi transversal linia roșie a cadmiului, introduci un polarizor paralel cu B. Ce inele rămân?",o:["doar inelele centrale (nedeplasate) ale fiecărui ordin","doar inelele interior și exterior","toate trei, mai slabe"],a:0,
  e:"Componenta π este polarizată paralel cu B; componentele σ, perpendicular."},
 {q:`Măsoară în aplicație: cât este panta dreptei Δ(1/λ) în funcție de B?`,a:0.467,u:"cm⁻¹/T",tol:0.04,e:`μ_B/(hc) ≈ 0,467 cm⁻¹/T.`},
 {q:`Măsoară în aplicație: câte componente are linia verde în observație transversală, fără polarizor, la un câmp de circa 0,5 T?`,a:9,u:"",abs:0.1,e:`Nouă: trei π și șase σ (efectul Zeeman anomal).`},
 {make(){const B=qr(2,15)/10,l=qr(400,700),dl=l*l*1e-9*9.274e-24*B/1.98645e-25*1e3;return{q:`Calculează: cu cât se deplasează (în pm) componentele σ ale unei linii de ${l} nm, cu efect Zeeman normal, într-un câmp de ${qf(B)} T?`,a:dl,u:"pm",tol:0.01,e:`Δλ = λ²·μ_B·B/(hc) = ${qf(dl,3)} pm.`};}},
 {make(){const r=qr(5,30)/100,d=qr(2,5),n=1.4567,s=r/(4*n*d/10);return{q:`Calculează: într-un etalon cu d = ${d} mm și n = 1,4567, raportul δ/Δ dintre componentele σ ale aceluiași ordin este ${qf(r)}. Cât este deplasarea Δ(1/λ) a fiecărei componente σ?`,a:s,u:"cm⁻¹",tol:0.01,e:`Δ(1/λ) = (δ/Δ)/(4nd) = ${qf(s,3)} cm⁻¹.`};}}
];
