// Întrebările quizului pentru aplicația despre atomul de hidrogen (română).
const QUIZ=[
 {q:"De ce se înghesuie liniile unei serii spre o limită?",o:["nivelurile superioare se apropie unele de altele spre energia zero","atomul se ionizează","fotonii au aceeași frecvență"],a:0,e:"E_n ∝ −1/n²: diferențele dintre nivelurile înalte devin tot mai mici."},
 {q:"Câte suprafețe nodale are în total un orbital cu numărul cuantic principal n?",o:["n − 1","n","n²"],a:0,e:"n − l − 1 noduri radiale plus l unghiulare."},
 {q:"Prezice, apoi verifică: linia Hα a deuteriului, față de cea a hidrogenului, are lungimea de undă…",o:["puțin mai mică","puțin mai mare","de două ori mai mică"],a:0,e:"Masa redusă mai mare mărește constanta Rydberg cu 0,027 %."},
 {q:"Prezice, apoi verifică: pentru He⁺, energia de ionizare față de hidrogen este…",o:["de 4 ori mai mare","de 2 ori mai mare","aceeași"],a:0,e:"E ∝ Z², iar Z = 2."},
 {q:"Măsoară în aplicație: care este lungimea de undă a liniei Hβ (4 → 2) a hidrogenului, în vid (nm)?",a:486.27,u:"nm",tol:0.002,e:"1/λ = R_H·(1/4 − 1/16)."},
 {q:"Măsoară în aplicație: care este raza cea mai probabilă a orbitalului 2p al hidrogenului (în a₀)?",a:4,u:"a₀",tol:0.02,e:"Pentru l = n − 1 maximul lui r²R² este la n²a₀ = 4a₀."},
 {make(){const nf=qr(1,3),ni=nf+qr(1,4),l=1e9/(10967758*(1/(nf*nf)-1/(ni*ni)));return{q:`Calculează: lungimea de undă a tranziției ${ni} → ${nf} în hidrogen (R_H = 1,09678·10⁷ m⁻¹), în nm.`,a:l,u:"nm",tol:0.005,e:`1/λ = R_H·(1/${nf*nf} − 1/${ni*ni}); λ = ${qf(l,5)} nm.`};}},
 {make(){const n=qr(2,6),l=qr(0,n-1),r=(3*n*n-l*(l+1))/2;return{q:`Calculează: raza medie a orbitalului cu n = ${n} și l = ${l} al hidrogenului (în a₀).`,a:r,u:"a₀",tol:0.01,e:`⟨r⟩ = [3n² − l(l + 1)]/2 = ${qf(r,4)} a₀.`};}}
];
