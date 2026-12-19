// Întrebările quizului pentru straturi subțiri (română).
const QUIZ=[
 {q:"De ce este întunecată linia de contact a unei pene de aer privite prin reflexie?",o:["una dintre cele două reflexii are un salt de fază π","acolo nu ajunge lumină","sticla absoarbe lumina"],a:0,e:"La grosime nulă, diferența de fază este doar saltul π: interferență distructivă."},
 {q:"Ce grosime optică are un strat antireflex simplu?",o:["un sfert de lungime de undă","o lungime de undă","jumătate de lungime de undă"],a:0,e:"nd = λ/4: undele reflectate sunt în opoziție de fază."},
 {q:"Prezice, apoi verifică: dacă înlocuiești sârma cu un distanțier mai subțire, franjele…",o:["se răresc","se îndesesc","rămân la fel"],a:0,e:"i = λL/(2nd)."},
 {q:"Prezice, apoi verifică: dacă introduci apă între lame, interfranja…",o:["scade de 1,33 ori","crește de 1,33 ori","nu se schimbă"],a:0,e:"i este invers proporțională cu indicele mediului dintre lame."},
 {q:"Măsoară în aplicație: cât este reflectanța sticlei fără strat (linia punctată la proba cu MgF₂), în procente? (aproximativ)",a:4.26,u:"%",abs:0.3,e:"R = ((n − 1)/(n + 1))² cu n = 1,52."},
 {make(){const film=window._t.FM.mgf,a=4*film.n*film.d;return{q:"Măsoară în aplicație: la ce lungime de undă este minimul reflexiei stratului de MgF₂ (nm)? (aproximativ)",a,u:"nm",abs:7,e:"Pentru acest strat, λ = 4nd dă "+qf(a,4)+" nm."};}},
 {make(){const l=[589.3,546.1,632.8][qr(0,2)],i=qr(10,60)/100,d=l*1e-6*50/(2*i)*1000;return{q:`Calculează: o pană de aer cu L = 50,0 mm are interfranja i = ${qf(i,3)} mm în lumină de ${qf(l,4)} nm. Cât este grosimea distanțierului (µm)?`,a:d,u:"µm",tol:0.01,e:`d = λL/(2i) = ${qf(d,4)} µm.`};}},
 {make(){const n=[1.38,1.46,1.59][qr(0,2)],l1=qr(600,700),l2=qr(480,560),d=1/(2*n*(1/l2-1/l1));return{q:`Calculează: un strat cu n = ${qf(n,3)} are două minime vecine de reflexie la ${l1} nm și ${l2} nm. Cât este grosimea lui (nm)?`,a:d,u:"nm",tol:0.01,e:`d = 1/(2n(1/λ₂ − 1/λ₁)) = ${qf(d,4)} nm.`};}}
];
