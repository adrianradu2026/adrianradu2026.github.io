// Întrebările quizului pentru laboratorul legea Boyle–Mariotte (română).
const QUIZ=[
 {q:"Legea Boyle–Mariotte, pV = const., este valabilă pentru o cantitate fixă de gaz…",o:["la temperatură constantă","la presiune constantă","în orice proces, cât timp gazul este ideal"],a:0,
  e:"Din pV = nRT, produsul pV este constant doar dacă n și T sunt constante."},
 {q:"De ce se reprezintă V în funcție de 1/p, nu p în funcție de V?",o:["pentru că dă o dreaptă, din care se citesc ușor nRT și volumul mort","pentru că așa erorile de citire dispar","pentru că presiunea nu poate fi pusă pe abscisă"],a:0,
  e:"V = nRT·(1/p) − V₀: panta este nRT, ordonata la origine −V₀."},
 {q:"Prezice, apoi verifică: comprimi brusc gazul de la 60 mL la 30 mL. Imediat după comprimare presiunea este…",o:["mai mare decât dublul presiunii inițiale, apoi scade","exact dublul presiunii inițiale","mai mică decât dublul, apoi crește"],a:0,
  e:"Comprimarea bruscă este aproape adiabatică: gazul se încălzește, iar presiunea scade apoi pe măsură ce el se răcește la temperatura băii."},
 {q:"Prezice, apoi verifică: aceeași cantitate de aer, baia trece de la 20 °C la 60 °C. La același volum presiunea crește cu aproximativ…",o:["14%","200%","nimic, legea Boyle–Mariotte spune că pV = const."],a:0,
  e:"p ∝ T absolută: 333/293 ≈ 1,14."},
 {q:`Măsoară în aplicație: la 20 °C închizi robinetul la 75 mL și comprimi lent până când scala arată 37,5 mL. Ce presiune arată manometrul? (Observă că nu este exact dublul presiunii atmosferice.)`,a:1965,u:"hPa",tol:0.025,e:`p = p<sub>atm</sub>(75 + V₀)/(37,5 + V₀) ≈ 1,95·p<sub>atm</sub>: volumul mort face ca presiunea să nu se dubleze exact.`},
 {q:`Măsoară în aplicație: închizi robinetul la 75 mL și 20 °C. Ce cantitate de aer n obții (în mmol)?`,a:3.2,u:"mmol",tol:0.06,e:`n = p<sub>atm</sub>(V + V₀)/(RT) ≈ 101 kPa × 77·10⁻⁶ m³/(8,314 × 293 K) ≈ 3,2 mmol.`},
 {make(){const V1=qr(60,100,5),p1=qr(1000,1020),V2=qr(25,50,5),a=p1*V1/V2;return{q:`Calculează: un gaz la ${p1} hPa ocupă ${V1} mL. Comprimat izoterm la ${V2} mL, ce presiune are?`,a,u:"hPa",tol:0.01,e:`p₂ = p₁V₁/V₂ = ${qf(a,4)} hPa.`};}},
 {make(){const V0=qr(10,30)/10,b=qr(70,90)*1000,p1=qr(1000,1400),p2=qr(2000,3200),V1=Math.round((b/p1-V0)*10)/10,V2=Math.round((b/p2-V0)*10)/10,s=(V1-V2)/(1/p1-1/p2),a=s/p1-V1;
   return{q:`Calculează: la p₁ = ${p1} hPa scala arată V₁ = ${qf(V1)} mL, iar la p₂ = ${p2} hPa arată V₂ = ${qf(V2)} mL (temperatură constantă). Cât este volumul mort V₀?`,a,u:"mL",abs:0.15,e:`Din p(V + V₀) = const.: V₀ = (p₂V₂ − p₁V₁)/(p₁ − p₂) = ${qf(a,3)} mL.`};}}
];
