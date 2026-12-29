// Întrebările quizului pentru balanța Cavendish (română).
const QUIZ=[
 {q:"De ce nu trebuie cunoscută dinainte constanta de torsiune a firului?",o:["rezultă din perioada oscilațiilor","este neglijabilă","se simplifică odată cu masa bilelor mari"],a:0,e:"T = 2π√(I/κ), deci κ = 4π²I/T²."},
 {q:"Cu cât se deplasează spotul când bara se rotește cu unghiul θ?",o:["cu 2Lθ","cu Lθ","cu Lθ/2"],a:0,e:"Raza reflectată se rotește cu dublul unghiului oglinzii."},
 {q:"Prezice, apoi verifică: dacă scala ar fi de două ori mai departe, ΔS ar fi…",o:["de două ori mai mare","același","de patru ori mai mare"],a:0,e:"ΔS = 4Lθ₀ este proporțional cu L."},
 {q:"Prezice, apoi verifică: după mutarea bilelor mari, spotul…",o:["oscilează amortizat în jurul noului echilibru","sare direct în noua poziție","rămâne pe loc"],a:0,e:"Pendulul de torsiune este slab amortizat și are perioada de minute."},
 {make(){const a=qr(-60,60),b=a+qr(40,90),c=Math.round(b-qr(78,86)/100*(b-a)),e=(a+2*b+c)/4;return{q:`Calculează: echilibrul din trei puncte de întoarcere succesive ${a} mm, ${b} mm și ${c} mm (în mm).`,a:e,u:"mm",abs:0.3,e:`(S₁ + 2S₂ + S₃)/4 = ${qf(e,4)} mm.`};}},
 {make(){const m=qr(10,20)/10,b=qr(45,60),F=6.674e-11*0.015*m/(b*b*1e-6)*1e10;return{q:`Calculează: forța de atracție dintre o bilă de 15 g și una de ${qf(m,2)} kg cu centrele la ${b} mm (în 10⁻¹⁰ N).`,a:F,u:"·10⁻¹⁰ N",tol:0.01,e:`F = G·m·M/b² = ${qf(F,3)}·10⁻¹⁰ N.`};}},
 {q:"Măsoară în aplicație: perioada oscilațiilor spotului este de ordinul…",o:["a 8–10 minute","a 10 secunde","a unei ore"],a:0,e:"Firul foarte subțire dă o perioadă de 480–600 s."},
 {q:"Măsoară în aplicație: în poziția neutră a bilelor mari, echilibrul spotului față de cele din pozițiile I și II este…",o:["la mijloc între ele","egal cu cel din poziția I","în afara lor"],a:0,e:"Cuplul gravitațional este zero în poziția neutră și egal și de semn opus în I și II."}
];
