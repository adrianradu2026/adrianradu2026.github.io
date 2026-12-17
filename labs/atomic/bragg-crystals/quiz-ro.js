// Întrebările quizului pentru laboratorul legea lui Bragg (română).
const DEG=180/Math.PI;
const QUIZ=[
 {q:"Un cristal reflectă intens radiația X de lungime de undă λ doar la unghiurile θ pentru care…",o:["2d sin θ = nλ", "d sin θ = nλ/2 + λ/4", "2d cos θ = λ/n"],a:0,
  e:"Undele reflectate de plane succesive au diferența de drum 2d sin θ; ele se întăresc reciproc când aceasta este un număr întreg de lungimi de undă."},
 {q:"Fondul continuu al spectrului începe brusc la o lungime de undă minimă deoarece…",o:["un foton nu poate avea mai multă energie decât energia cinetică eU a unui electron", "cristalul absoarbe toate lungimile de undă mai mici decât distanța dintre planele lui", "contorul nu este sensibil la fotoni cu lungime de undă atât de mică"],a:0,
  e:"hc/λ<sub>min</sub> = eU (legea Duane–Hunt); măsurând λ<sub>min</sub> la mai multe tensiuni se obține constanta lui Planck."},
 {q:"Prezice, apoi verifică: anod de molibden, tensiunea coborâtă sub 20 kV. Liniile Kα și Kβ…",o:["dispar: electronii nu mai pot ioniza pătura K", "devin mai intense: fondul de sub ele este mai slab", "se mută la unghiuri mai mari: lungimea lor de undă crește"],a:0,
  e:"Liniile caracteristice apar doar peste pragul de excitare al anodului (20,0 kV pentru Mo); pozițiile lor nu depind de tensiune."},
 {q:"Prezice, apoi verifică: introduci filtrul de zirconiu (anod de Mo). În spectru…",o:["linia Kβ este puternic atenuată, iar Kα rămâne", "dispar ambele linii", "dispare doar fondul continuu"],a:0,
  e:"Muchia de absorbție K a zirconiului se află între cele două linii, deci Kβ este absorbită mult mai mult decât Kα."},
 {q:`Măsoară în aplicație: cristal de NaCl, anod de molibden, 35 kV. La ce unghi θ este maximul de ordinul întâi al liniei Kα?`,a:Math.asin(71.08/(2*282.01))*DEG,u:"°",abs:0.2,e:`sin θ = λ/(2d) = 71,08 pm/564,02 pm, deci θ ≈ 7,24° (se acceptă ±0,2°).`},
 {q:`Măsoară în aplicație: cristal de LiF, anod de molibden. La ce unghi θ este maximul Kα de ordinul întâi?`,a:Math.asin(71.08/(2*201.4))*DEG,u:"°",abs:0.2,e:`sin θ = 71,08 pm/402,8 pm, deci θ ≈ 10,16° (se acceptă ±0,2°).`},
 {make(){const d=[282.01,201.4,329.5][qr(0,2)],n=qr(1,3),th=qr(50,250)/10,a=2*d*Math.sin(th/DEG)/n;return{q:`Calculează: distanța dintre plane d = ${qf(d,5)} pm; maximul de ordinul ${n} este la θ = ${qf(th)}°. Cât este lungimea de undă?`,a,u:"pm",tol:0.01,e:`λ = 2d sin θ/n = ${qf(a,4)} pm.`};}},
 {make(){const U=qr(15,35),a=1239.84/U;return{q:`Calculează: cât este lungimea de undă minimă a spectrului continuu la o tensiune a tubului de ${U} kV? (hc = 1239,84 keV·pm)`,a,u:"pm",tol:0.01,e:`λ<sub>min</sub> = hc/(eU) = ${qf(a,4)} pm.`};}}
];
