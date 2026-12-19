// Întrebările quizului pentru forța centripetă (română).
const QUIZ=[
 {q:"Ce forță reală joacă rolul de forță centripetă pentru cărucior?",o:["tensiunea din fir","forța centrifugă","greutatea"],a:0,e:"Firul trage căruciorul spre ax; forța centrifugă există doar în sistemul rotitor."},
 {q:"Brațul pare oprit la 1,5 Hz, iar la 3 Hz pare tot oprit, cu o singură imagine. La 6 Hz apar două imagini. Care este frecvența de rotație?",o:["3 Hz","1,5 Hz","6 Hz"],a:0,e:"Frecvența căutată este cea mai mare la care se vede o singură imagine."},
 {q:"Prezice, apoi verifică: dacă dublezi frecvența de rotație, forța din fir…",o:["crește de 4 ori","se dublează","rămâne aceeași"],a:0,e:"F este proporțională cu f²."},
 {q:"Prezice, apoi verifică: dacă dublezi viteza de lansare a bilei, unghiul urmei pe margine…",o:["se înjumătățește","se dublează","nu se schimbă"],a:0,e:"φ = ωR/v₀: bila ajunge mai repede la margine, iar discul apucă să se rotească mai puțin."},
 {make(){const m=qr(1,5)*50,r=qr(10,24),f=qr(10,25)/10,F=m/1000*4*Math.PI*Math.PI*r/100*f*f;return{q:`Calculează: forța centripetă pentru m = ${m} g, r = ${r} cm și f = ${qf(f,2)} Hz (în N).`,a:F,u:"N",tol:0.01,e:`F = 4π²·m·r·f² = ${qf(F,3)} N.`};}},
 {make(){const w=qr(5,30)/10,v=qr(4,10)/10,p=w*0.2/v*180/Math.PI;return{q:`Calculează: unghiul urmei la marginea unui disc cu R = 20 cm, pentru ω = ${qf(w,2)} rad/s și v₀ = ${qf(v,2)} m/s (în grade).`,a:p,u:"°",tol:0.01,e:`φ = ωR/v₀ = ${qf(p,3)}°.`};}},
 {q:"Măsoară în aplicație: cu motorul oprit, senzorul de forță arată exact zero?",o:["nu, are o mică eroare de zero","da","arată greutatea căruciorului"],a:0,e:"Eroarea de zero apare ca ordonată la origine a dreptei F(m·r·f²)."},
 {q:"Măsoară în aplicație: în experimentul B, spre ce parte se curbează urma dacă discul se rotește în sens trigonometric?",o:["în sens orar față de raza de lansare","în sens trigonometric","rămâne dreaptă"],a:0,e:"Bila merge drept, iar discul fuge de sub ea în sens trigonometric."}
];
