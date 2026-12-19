// Întrebările quizului pentru rostogolirea pe plan înclinat (română).
const QUIZ=[
 {q:"De ce depinde accelerația unui corp care se rostogolește fără alunecare pe un plan înclinat?",o:["de unghi și de raportul I/(mr²)","de masa corpului","de raza corpului"],a:0,e:"a = g·sin θ/(1 + β), cu β = I/(mr²); masa și raza se simplifică."},
 {q:"Ce lucru mecanic efectuează frecarea statică la rostogolirea fără alunecare?",o:["zero","negativ, egal cu energia de rotație","pozitiv"],a:0,e:"Punctul de contact nu se deplasează față de plan; frecarea doar împarte energia între translație și rotație."},
 {q:"Prezice, apoi verifică: care ajunge primul la poartă, de la aceeași înălțime?",o:["sfera plină","cilindrul plin","tubul subțire"],a:0,e:"Sfera plină are cel mai mic β (0,4), deci cea mai mare accelerație."},
 {q:"Prezice, apoi verifică: la o înclinare mare, care corp începe primul să alunece?",o:["tubul subțire","sfera plină","toate la același unghi"],a:0,e:"tg θ_c = μ(1 + β)/β este cel mai mic pentru β mare."},
 {make(){const h=qr(4,15)*10,b=[0.4,0.5,2/3,1][qr(0,3)],a=9.81*h/1000/(1+b);return{q:`Calculează: accelerația unui corp cu I/(mr²) = ${qf(b,3)} pe un plan cu h = ${h} mm și L = 1000 mm, fără rezistență la rulare (m/s²).`,a,u:"m/s²",tol:0.01,e:`a = g·(h/L)/(1 + β) = ${qf(a,3)} m/s².`};}},
 {make(){const s=qr(40,100),t=qr(90,220)/100,a=2*s/100/(t*t);return{q:`Calculează: accelerația dacă un corp pornit din repaus parcurge ${s} cm în ${qf(t,3)} s (m/s²).`,a,u:"m/s²",tol:0.01,e:`a = 2s/t² = ${qf(a,3)} m/s².`};}},
 {q:"Măsoară în aplicație: cât durează coborârea cilindrului plin pe 80 cm, la h = 100 mm (s)? (aproximativ)",a:1.58,u:"s",tol:0.03,e:"a ≈ 0,64 m/s², deci t = √(2s/a) ≈ 1,58 s."},
 {q:"Măsoară în aplicație: la h = 100 mm, raportul dintre timpul tubului subțire și cel al sferei pline, pe aceeași distanță, este de aproximativ…",a:1.19,u:"",tol:0.03,e:"t ∝ 1/√a, cu a = g·sin θ/(1 + β) minus o mică rezistență la rulare; cu β ≈ 0,96 pentru tubul real cu perete subțire și 0,4 pentru sferă, raportul este de aproximativ 1,19."}
];
