// Întrebările quizului pentru laboratorul viteza luminii (română).
const C0=2.998e8,KS=1002;   // speed of light (m/s); time-stretch factor
const QUIZ=[
 {q:"De ce semnalele de 50,1 MHz sunt mixate cu un semnal de 50,05 MHz?",o:["defazajul se păstrează la 50 kHz, deci întârzierea este dilatată de circa 1000 de ori", "mixarea amplifică semnalele, deci lumina pare de circa 1000 de ori mai intensă", "semnalul de 50,05 MHz elimină lumina ambiantă, care nu este modulată"],a:0,
  e:"Δt = Δφ/(2πν₁) = (ν/ν₁)Δt<sub>real</sub>, cu K = ν/ν₁ = 1002."},
 {q:"Întârzierea fixă Δt₀ a electronicii și a cablurilor…",o:["nu afectează panta dreptei Δt în funcție de s", "trebuie măsurată separat și scăzută", "face metoda inutilizabilă la distanțe mici"],a:0,
  e:"Δt = Δt₀ + (K/c)s: se folosește doar panta, c = K/pantă."},
 {q:"Anticipează, apoi verifică: pui tubul cu apă în calea luminii. Întârzierea de pe osciloscop…",o:["crește: lumina se propagă mai încet în apă", "scade: tubul cu apă scurtează drumul luminii", "nu se schimbă: scade doar amplitudinea"],a:0,
  e:"Întârzierea suplimentară este Δt′ = K(n − 1)L/c."},
 {q:"Anticipează, apoi verifică: îndepărtezi receptorul de emițător. Semnalul receptorului…",o:["întârzie mai mult și devine mai slab", "sosește mai devreme", "își păstrează întârzierea și doar slăbește"],a:0,
  e:"Întârzierea crește liniar cu distanța; amplitudinea scade deoarece la fotodiodă ajunge mai puțină lumină."},
 {q:`Măsoară în aplicație: doar aer. Cu cât se schimbă întârzierea Δt citită pe osciloscop când receptorul este deplasat cu exact 1 m?`,a:KS/C0*1e6,u:"µs",tol:0.06,e:`K/c = 1002/(2,998 × 10⁸ m/s) ≈ 3,34 µs pe metru (se acceptă 6%).`},
 {q:`Măsoară în aplicație: tubul cu apă (L = 1 m), receptorul fix. Cu cât crește întârzierea față de cazul doar cu aer?`,a:KS*0.333/C0*1e6,u:"µs",tol:0.1,e:`Δt′ = K(n − 1)L/c ≈ 1,11 µs pentru n = 1,333 (se acceptă 10%).`},
 {make(){const s=qr(300,360)/100,a=KS/(s*1e-6)/1e8;return{q:`Calculează: dreapta Δt(s) are panta ${qf(s)} µs/m, iar K = 1002. Ce viteză a luminii rezultă?`,a,u:"× 10⁸ m/s",tol:0.01,e:`c = K/pantă = ${qf(a,4)} × 10⁸ m/s.`};}},
 {make(){const L=[0.2,0.3,0.5,1][qr(0,3)],n0=qr(130,160)/100,dt=Math.round(KS*(n0-1)*L/C0*1e8)/100,a=1+C0*dt*1e-6/(KS*L);return{q:`Calculează: o bară transparentă de lungime L = ${qf(L)} m mărește întârzierea de pe osciloscop cu ${qf(dt)} µs (K = 1002, c = 2,998 × 10⁸ m/s). Cât este indicele ei de refracție?`,a,u:"",tol:0.005,e:`n = 1 + cΔt′/(KL) = ${qf(a,4)}.`};}}
];
