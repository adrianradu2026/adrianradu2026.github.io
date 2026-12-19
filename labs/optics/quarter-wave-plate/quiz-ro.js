// Întrebările quizului pentru laboratorul lama sfert de undă (română).
const QUIZ=[
 {q:"O lamă sfert de undă transformă polarizarea liniară la 45° față de axele ei în…",o:["polarizare circulară", "polarizare liniară la 90°", "lumină nepolarizată"],a:0,
  e:"Cele două componente după axe sunt egale și defazate cu 90°: vârful câmpului descrie un cerc."},
 {q:"După o lamă sfert de undă, axele elipsei de polarizare sunt…",o:["după axele lamei", "după axa polarizorului", "la 45° față de axele lamei"],a:0,
  e:"Cele două componente, E₀cos α și E₀sin α, sunt în cuadratură după axele lamei, deci acestea sunt axele elipsei, cu b/a = tg α."},
 {q:"Prezice, apoi verifică: lama λ/4 la α = 45°. Când rotești analizorul, fotocurentul…",o:["rămâne practic constant", "variază între un maxim și zero", "are patru maxime"],a:0,
  e:"Lumina polarizată circular are aceeași componentă după orice direcție: I<sub>min</sub>/I<sub>max</sub> = 1."},
 {q:"Prezice, apoi verifică: lama semiundă la unghiul α față de polarizor. Lumina care iese este…",o:["polarizată liniar, rotită cu 2α", "polarizată circular, oricare ar fi α", "polarizată eliptic, cu raportul axelor tg α"],a:0,
  e:"Un defazaj de π inversează o componentă: polarizarea rămâne liniară, simetrică față de axa lamei, adică rotită cu 2α."},
 {q:`Măsoară în aplicație: lama λ/4 la α = 30°. Cât este I<sub>min</sub>/I<sub>max</sub> când rotești analizorul (fondul scăzut)?`,a:1/3,u:"",abs:0.02,e:`b/a = tg 30°, deci I<sub>min</sub>/I<sub>max</sub> = tg²30° = 1/3 (se acceptă ±0,02).`},
 {q:`Măsoară în aplicație: lama λ/2 la α = 20°. La ce unghi al analizorului θ<sub>max</sub> (față de direcția polarizorului) intensitatea este maximă? Indicați soluția dintre 0° și 180°.`,a:40,u:"°",abs:1,e:`Polarizarea este rotită cu 2α = 40° (se acceptă ±1°).`},
 {make(){const al=qr(5,45),a=Math.tan(al*Math.PI/180)**2;return{q:`Calculează: lumina polarizată liniar intră într-o lamă λ/4 la α = ${al}° față de axa rapidă. Cât este raportul I<sub>min</sub>/I<sub>max</sub> măsurat cu un analizor?`,a,u:"",abs:0.005,e:`b/a = tg α, deci I<sub>min</sub>/I<sub>max</sub> = tg²α = ${qf(a,3)}.`};}},
 {make(){const dn=[0.0042,0.0091,0.005][qr(0,2)],l=[532,632.8][qr(0,1)],a=l*1e-9/(4*dn)*1e6;return{q:`Calculează: un cristal cu birefringența Δn = ${qf(dn)}; ce grosime dă o lamă sfert de undă pentru λ = ${qf(l)} nm (ordinul zero)?`,a,u:"µm",tol:0.01,e:`δ = 2πΔn d/λ = π/2 dă d = λ/(4Δn) = ${qf(a,3)} µm.`};}}
];
