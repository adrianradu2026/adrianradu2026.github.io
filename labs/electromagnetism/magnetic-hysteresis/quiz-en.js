// Quiz questions for the magnetic hysteresis lab (English).
// the loop model of the app: [Bs (T), Hc (A/m), H0 (A/m)], amplitude hm (A/m)
function BR(m,hm,H,up){const[Bs,Hc,H0]=m,u=h=>Math.tanh((h+Hc)/H0),tc=Math.tanh(Hc/H0),Bt=Bs*(Math.tanh((hm-Hc)/H0)+tc)/(1+tc),dn=h=>Bt*(2*(u(h)-u(-hm))/(u(hm)-u(-hm))-1);return up?-dn(-H):dn(H);}
function HC(m,hm){let a=0,b=hm;for(let i=0;i<50;i++){const c=(a+b)/2;BR(m,hm,c,true)<0?a=c:b=c;}return(a+b)/2;}
const QUIZ=[
 {q:"The area of the hysteresis loop in the (H, B) plane is…",o:["the energy dissipated per unit volume in one cycle", "the saturation flux density of the material", "the relative permeability at small fields"],a:0,
  e:"w = ∮H dB; this is why transformer cores are made of materials with narrow loops."},
 {q:"A magnetically soft material has…",o:["a small coercive field, hence a narrow loop", "a large coercive field, hence a wide loop", "no saturation, hence no loop at all"],a:0,
  e:"Soft materials are easily magnetised and demagnetised (cores); hard ones, with large H<sub>c</sub>, make permanent magnets."},
 {q:"Predict, then check: hardened steel, compared with soft iron, has a loop that is…",o:["much wider (larger H<sub>c</sub>)", "much narrower (smaller H<sub>c</sub>)", "identical (the same H<sub>c</sub>)"],a:0,
  e:"The coercive field of hardened steel is about ten times larger."},
 {q:"Predict, then check: at larger and larger current amplitudes, the tip B<sub>m</sub> of the loop…",o:["rises more and more slowly: the material saturates", "rises in proportion to the current, without limit", "decreases: the material is demagnetised"],a:0,
  e:"When all the domains are aligned, B increases only by μ₀H; the tips of the loops trace the magnetisation curve."},
 {make(){const a=HC([1.6,90,170],500*0.8/0.3);return{q:`Measure in the app: soft iron, current amplitude 0.8 A. What coercive field H<sub>c</sub> do you obtain?`,a,u:"A/m",tol:0.12,e:`H<sub>c</sub> ≈ ${qf(a,3)} A/m (accepted within 12%). Read U<sub>x</sub> where the loop crosses the horizontal axis; H = N₁U<sub>x</sub>/(R₁l).`};}},
 {make(){const a=BR([1.5,45,90],500*0.4/0.3,0,false);return{q:`Measure in the app: silicon steel sheet, current amplitude 0.4 A. What remanent flux density B<sub>r</sub> do you obtain?`,a,u:"T",tol:0.1,e:`B<sub>r</sub> ≈ ${qf(a,3)} T (accepted within 10%). Read U<sub>y</sub> where the loop crosses the vertical axis; B = RC·U<sub>y</sub>/(N₂S).`};}},
 {make(){const U=qr(5,300),a=500*U/1000/(1*0.30);return{q:`Calculate: N₁ = 500 turns, l = 0.30 m, R₁ = 1 Ω. What field H corresponds to U<sub>x</sub> = ${U} mV?`,a,u:"A/m",tol:0.01,e:`H = N₁U<sub>x</sub>/(R₁l) = ${qf(a,3)} A/m.`};}},
 {make(){const U=qr(50,700)/100,a=0.1*U/(500*9e-4);return{q:`Calculate: N₂ = 500 turns, S = 9 cm², RC = 0.1 s. What flux density B corresponds to U<sub>y</sub> = ${qf(U)} V?`,a,u:"T",tol:0.01,e:`B = RC·U<sub>y</sub>/(N₂S) = ${qf(a,3)} T.`};}}
];
