// Întrebările quizului pentru laboratorul legea inducției (română).
const QUIZ=[
 {q:"Aria unui lob al tensiunii induse de magnetul care cade este egală cu…",o:["N·ΔΦ, variația totală a fluxului prin bobină","produsul dintre tensiunea maximă și viteza magnetului","energia cinetică a magnetului"],a:0,
  e:"∫ε dt = −N·ΔΦ, independent de cât de repede variază fluxul."},
 {q:"De ce tensiunea indusă trece prin zero când magnetul este în centrul bobinei?",o:["fluxul este maxim acolo, deci derivata lui este zero","magnetul nu se mai mișcă în acel moment","câmpul magnetului este zero în centrul bobinei"],a:0,
  e:"ε = −N dΦ/dt; la maximul fluxului dΦ/dt = 0."},
 {q:"Anticipează, apoi verifică: lași magnetul de la o înălțime de patru ori mai mare. Aria lobilor…",o:["rămâne aceeași","se dublează","crește de patru ori"],a:0,
  e:"Viteza crește, impulsurile sunt mai înalte și mai înguste, dar ΔΦ rămâne același."},
 {q:"Anticipează, apoi verifică: dublezi turația bobinei rotitoare. Amplitudinea tensiunii…",o:["se dublează, iar frecvența se dublează și ea","se dublează, frecvența rămâne aceeași","rămâne aceeași, doar frecvența se dublează"],a:0,
  e:"ε₀ = NBAω și f = ω/2π."},
 {q:`Măsoară în aplicație: la 900 rpm și 1,00 A, ce amplitudine ε₀ măsori?`,a:11.0,u:"mV",tol:0.06,e:`ε₀ = NBAω, cu B ≈ 0,78 mT, N = 100, A = 16 cm², ω = 94,2 rad/s: aproximativ 11 mV.`},
 {q:`Măsoară în aplicație: ce inducție B dau bobinele Helmholtz la 1,00 A?`,a:0.78,u:"mT",tol:0.06,e:`B = 0,7155·μ₀·130·1 A/0,15 m ≈ 0,78 mT.`},
 {make(){const N=qr(100,400,50),a=qr(10,25)/10,m=qr(4,12)/10,A=N*4e-7*Math.PI*m/(2*a/100)*1000;return{q:`Calculează: un magnet cu momentul m = ${qf(m)} A·m² trece prin centrul unei bobine cu ${N} spire de rază ${qf(a)} cm. Cât este aria unui lob al tensiunii induse?`,a:A,u:"mV·s",tol:0.01,e:`Aria = N·μ₀m/(2a) = ${qf(A,3)} mV·s.`};}},
 {make(){const N=qr(50,200,10),B=qr(5,30)/10,s=qr(3,6),rpm=qr(10,30)*60,a=N*B*1e-3*(s/100)**2*2*Math.PI*rpm/60*1000;return{q:`Calculează: o bobină de ${N} spire, ${s} cm × ${s} cm, se rotește cu ${rpm} rpm într-un câmp de ${qf(B)} mT. Cât este amplitudinea tensiunii induse?`,a,u:"mV",tol:0.01,e:`ε₀ = NBAω = ${qf(a,3)} mV.`};}}
];
