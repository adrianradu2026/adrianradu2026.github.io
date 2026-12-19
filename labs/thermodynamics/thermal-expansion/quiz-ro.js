// Întrebările quizului pentru laboratorul dilatării termice (română).
const QUIZ=[
 {q:"De ce trebuie corectată dilatarea măsurată cu dilatometrul cu capilar?",o:["pentru că se dilată și balonul de sticlă, iar capilarul arată doar dilatarea aparentă","pentru că lichidul se evaporă","pentru că termometrul are inerție"],a:0,e:"γ = γ_ap + 3α_sticlă."},
 {q:"De ce se folosește invarul la etaloanele de lungime?",o:["are un coeficient de dilatare foarte mic","este foarte dur","conduce bine căldura"],a:0,e:"α(invar) ≈ 1,3·10⁻⁶ K⁻¹, de zece ori mai mic decât al oțelului."},
 {q:"Prezice, apoi verifică: o tijă de două ori mai lungă, din același material, încălzită la fel. Alungirea…",o:["se dublează","rămâne aceeași","se înjumătățește"],a:0,e:"ΔL = αL₀Δt."},
 {q:"Prezice, apoi verifică: dilatometrul cu balon din sticlă obișnuită, plin cu apă, este în echilibru la temperatura camerei; încălzești brusc baia. În primele secunde nivelul din capilar…",o:["coboară puțin, apoi urcă","urcă imediat","rămâne constant"],a:0,e:"Sticla se încălzește și se dilată înaintea lichidului."},
 {q:"Măsoară în aplicație: cât este raportul alungirilor tijelor de aluminiu și de oțel pentru aceeași încălzire?",a:1.93,u:"",tol:0.05,e:"23,1/12 ≈ 1,9."},
 {q:"Măsoară în aplicație: cu balonul de borosilicat, la ce temperatură are nivelul apei din capilar un minim?",a:4.6,u:"°C",abs:0.6,e:"Minimul nivelului este acolo unde γ_apă = 3α_sticlă, puțin peste 3,98 °C, temperatura densității maxime."},
 {make(){const L=qr(400,1000),a=qr(80,300)/10,dt=qr(30,70),dl=a*1e-6*L*dt;return{q:`Calculează: o tijă lungă de ${L} mm se lungește cu ${qf(dl,3)} mm când este încălzită cu ${dt} K. Cât este α (în 10⁻⁶ K⁻¹)?`,a:a,u:"10⁻⁶ K⁻¹",tol:0.02,e:`α = ΔL/(L₀Δt) = ${qf(a,3)}·10⁻⁶ K⁻¹.`};}},
 {make(){const V=5,d=1.5,A=Math.PI*d*d/4,g=qr(50,110)*1e-5,dt=qr(20,40),ag=3.3e-6,dh=V*1000*(g-3*ag)*dt/A;return{q:`Calculează: în dilatometrul cu V₀ = ${V} cm³ și capilarul cu d = ${qf(d)} mm (din borosilicat, α = 3,3·10⁻⁶ K⁻¹), nivelul urcă cu ${qf(dh,3)} mm la o încălzire de ${dt} K. Cât este γ al lichidului (în 10⁻⁶ K⁻¹)?`,a:g*1e6,u:"10⁻⁶ K⁻¹",tol:0.02,e:`γ = AΔh/(V₀Δt) + 3α = ${qf(g*1e6,3)}·10⁻⁶ K⁻¹.`};}}
];
