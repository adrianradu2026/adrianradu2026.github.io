// Întrebările quizului pentru laboratorul modulului lui Young (română).
const QUIZ=[
 {q:"De ce mărime depinde modulul lui Young?",o:["doar de materialul probei","de lungimea și diametrul firului","de forța aplicată"],a:0,
  e:"Dimensiunile și forța schimbă alungirea, dar raportul σ/ε este o constantă a materialului."},
 {q:"De ce o pârghie optică cu D = 1,5 m și b = 50 mm amplifică alungirea de 60 de ori?",o:["raza reflectată se rotește cu dublul unghiului oglinzii: Δn = 2D·ΔL/b","oglinda este concavă și mărește imaginea","luneta mărește de 60 de ori"],a:0,
  e:"Oglinda se rotește cu ΔL/b, raza cu 2ΔL/b, iar pe riglă deplasarea este 2D·ΔL/b."},
 {q:"Prezice, apoi verifică: înlocuiești firul de 0,6 mm cu unul de 0,3 mm din același material. Panta dreptei n(F)…",o:["crește de 4 ori","se dublează","rămâne aceeași"],a:0,
  e:"Alungirea este invers proporțională cu aria, deci cu pătratul diametrului."},
 {q:"Prezice, apoi verifică: încarci mult un fir subțire de cupru, apoi îl descarci. Ce arată citirile la descărcare?",o:["nu mai revin la valorile de la încărcare: a rămas o deformare permanentă","revin exact pe aceeași dreaptă","scad sub valoarea inițială"],a:0,
  e:"Dincolo de limita de elasticitate materialul curge plastic, iar o parte din alungire rămâne."},
 {make(){const t=window._t,d=t?t.DIA[0.5]:0.5;return{q:`Măsoară în aplicație: cât este diametrul firului de 0,5 mm, după corecția erorii de zero a micrometrului?`,a:d,u:"mm",abs:0.005,e:`${qf(d,3)} mm în această sesiune; fără corecția de zero poți greși cu câteva sutimi, adică cu câteva procente din diametru.`};}},
 {make(){const t=window._t,n=t?60*t.LW*5*9.81/(Math.PI*(t.DIA[0.5]/1000)**2/4*t.MAT.st[0]*1e9):80;return{q:`Măsoară în aplicație: pentru firul de oțel de 0,5 mm, cu cât se mută citirea riglei când adaugi 5 kg?`,a:n,u:"mm",tol:t?0.03:0.1,e:`Δn = 2D·L·F/(b·A·E) = ${qf(n,3)} mm în această sesiune (aproximativ 80 mm pentru oțel).`};}},
 {make(){const d=qr(5,8)/10,L=qr(8,15)/10,m=qr(1,4),E=qr(10,21)*10,dL=m*9.81*L/(E*1e9*Math.PI*(d/1000)**2/4)*1000;return{q:`Calculează: un fir de diametru ${qf(d)} mm și lungime ${qf(L)} m, cu E = ${E} GPa, este întins de o masă de ${m} kg. Cu cât se alungește?`,a:dL,u:"mm",tol:0.01,e:`ΔL = FL/(EA) = ${qf(dL,3)} mm.`};}},
 {make(){const l=qr(6,8)/10,b=qr(20,30),h=qr(5,10),E=qr(7,21)*10,F=qr(5,20),I=b*h**3/12*1e-12,f=F*l**3/(48*E*1e9*I)*1000;return{q:`Calculează: o bară de ${b} mm × ${h} mm (h pe verticală), cu E = ${E} GPa, stă pe muchii la ${qf(l)} m distanță și e încărcată la mijloc cu ${F} N. Cât este săgeata?`,a:f,u:"mm",tol:0.01,e:`f = Fl³/(48EI), cu I = bh³/12: ${qf(f,3)} mm.`};}}
];
