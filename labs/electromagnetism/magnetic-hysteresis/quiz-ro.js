// Întrebările quizului pentru laboratorul histerezisul magnetic (română).
// the loop model of the app: [Bs (T), Hc (A/m), H0 (A/m)], amplitude hm (A/m)
function BR(m,hm,H,up){const[Bs,Hc,H0]=m,u=h=>Math.tanh((h+Hc)/H0),tc=Math.tanh(Hc/H0),Bt=Bs*(Math.tanh((hm-Hc)/H0)+tc)/(1+tc),dn=h=>Bt*(2*(u(h)-u(-hm))/(u(hm)-u(-hm))-1);return up?-dn(-H):dn(H);}
function HC(m,hm){let a=0,b=hm;for(let i=0;i<50;i++){const c=(a+b)/2;BR(m,hm,c,true)<0?a=c:b=c;}return(a+b)/2;}
const QUIZ=[
 {q:"Aria buclei de histerezis în planul (H, B) este…",o:["energia disipată în unitatea de volum într-un ciclu", "inducția de saturație a materialului", "permeabilitatea relativă la câmpuri mici"],a:0,
  e:"w = ∮H dB; de aceea miezurile de transformator se fac din materiale cu bucle înguste."},
 {q:"Un material magnetic moale are…",o:["câmp coercitiv mic, deci buclă îngustă", "câmp coercitiv mare, deci buclă lată", "nicio saturație, deci nicio buclă"],a:0,
  e:"Materialele moi se magnetizează și se demagnetizează ușor (miezuri); cele dure, cu H<sub>c</sub> mare, sunt bune pentru magneți permanenți."},
 {q:"Anticipează, apoi verifică: oțelul călit, față de fierul moale, are o buclă…",o:["mult mai lată (H<sub>c</sub> mai mare)", "mult mai îngustă (H<sub>c</sub> mai mic)", "identică (același H<sub>c</sub>)"],a:0,
  e:"Câmpul coercitiv al oțelului călit este de circa zece ori mai mare."},
 {q:"Anticipează, apoi verifică: la amplitudini tot mai mari ale curentului, vârful B<sub>m</sub> al buclei…",o:["crește din ce în ce mai încet: materialul se saturează", "crește proporțional cu curentul, fără limită", "scade: materialul se demagnetizează"],a:0,
  e:"Când toate domeniile sunt aliniate, B mai crește doar cu μ₀H; vârfurile buclelor descriu curba de magnetizare."},
 {make(){const a=HC([1.6,90,170],500*0.8/0.3);return{q:`Măsoară în aplicație: fier moale, amplitudinea curentului 0,8 A. Ce câmp coercitiv H<sub>c</sub> obții?`,a,u:"A/m",tol:0.12,e:`H<sub>c</sub> ≈ ${qf(a,3)} A/m (se acceptă 12%). Citește U<sub>x</sub> acolo unde bucla taie axa orizontală; H = N₁U<sub>x</sub>/(R₁l).`};}},
 {make(){const a=BR([1.5,45,90],500*0.4/0.3,0,false);return{q:`Măsoară în aplicație: tablă silicioasă, amplitudinea curentului 0,4 A. Ce inducție remanentă B<sub>r</sub> obții?`,a,u:"T",tol:0.1,e:`B<sub>r</sub> ≈ ${qf(a,3)} T (se acceptă 10%). Citește U<sub>y</sub> acolo unde bucla taie axa verticală; B = RC·U<sub>y</sub>/(N₂S).`};}},
 {make(){const U=qr(5,300),a=500*U/1000/(1*0.30);return{q:`Calculează: N₁ = 500 de spire, l = 0,30 m, R₁ = 1 Ω. Ce câmp H corespunde lui U<sub>x</sub> = ${U} mV?`,a,u:"A/m",tol:0.01,e:`H = N₁U<sub>x</sub>/(R₁l) = ${qf(a,3)} A/m.`};}},
 {make(){const U=qr(50,700)/100,a=0.1*U/(500*9e-4);return{q:`Calculează: N₂ = 500 de spire, S = 9 cm², RC = 0,1 s. Ce inducție B corespunde lui U<sub>y</sub> = ${qf(U)} V?`,a,u:"T",tol:0.01,e:`B = RC·U<sub>y</sub>/(N₂S) = ${qf(a,3)} T.`};}}
];
