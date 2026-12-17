// Preguntas del cuestionario para el laboratorio de la histéresis magnética (español).
// the loop model of the app: [Bs (T), Hc (A/m), H0 (A/m)], amplitude hm (A/m)
function BR(m,hm,H,up){const[Bs,Hc,H0]=m,u=h=>Math.tanh((h+Hc)/H0),tc=Math.tanh(Hc/H0),Bt=Bs*(Math.tanh((hm-Hc)/H0)+tc)/(1+tc),dn=h=>Bt*(2*(u(h)-u(-hm))/(u(hm)-u(-hm))-1);return up?-dn(-H):dn(H);}
function HC(m,hm){let a=0,b=hm;for(let i=0;i<50;i++){const c=(a+b)/2;BR(m,hm,c,true)<0?a=c:b=c;}return(a+b)/2;}
const QUIZ=[
 {q:"El área del ciclo de histéresis en el plano (H, B) es…",o:["la energía disipada por unidad de volumen en un ciclo", "la inducción de saturación del material", "la permeabilidad relativa a campos pequeños"],a:0,
  e:"w = ∮H dB; por eso los núcleos de transformador se hacen de materiales con ciclos estrechos."},
 {q:"Un material magnéticamente blando tiene…",o:["un campo coercitivo pequeño y, por tanto, un ciclo estrecho", "un campo coercitivo grande y, por tanto, un ciclo ancho", "ninguna saturación y, por tanto, ningún ciclo"],a:0,
  e:"Los materiales blandos se imantan y desimantan con facilidad (núcleos); los duros, con H<sub>c</sub> grande, sirven para imanes permanentes."},
 {q:"Predice y luego comprueba: el acero templado, comparado con el hierro dulce, tiene un ciclo…",o:["mucho más ancho (H<sub>c</sub> mayor)", "mucho más estrecho (H<sub>c</sub> menor)", "idéntico (el mismo H<sub>c</sub>)"],a:0,
  e:"El campo coercitivo del acero templado es unas diez veces mayor."},
 {q:"Predice y luego comprueba: con amplitudes de corriente cada vez mayores, el extremo B<sub>m</sub> del ciclo…",o:["crece cada vez más despacio: el material se satura", "crece en proporción a la corriente, sin límite", "disminuye: el material se desimanta"],a:0,
  e:"Cuando todos los dominios están alineados, B solo aumenta en μ₀H; los extremos de los ciclos trazan la curva de imantación."},
 {make(){const a=HC([1.6,90,170],500*0.8/0.3);return{q:`Mide en la aplicación: hierro dulce, amplitud de corriente 0,8 A. ¿Qué campo coercitivo H<sub>c</sub> obtienes?`,a,u:"A/m",tol:0.12,e:`H<sub>c</sub> ≈ ${qf(a,3)} A/m (se acepta un 12%). Lee U<sub>x</sub> donde el ciclo corta el eje horizontal; H = N₁U<sub>x</sub>/(R₁l).`};}},
 {make(){const a=BR([1.5,45,90],500*0.4/0.3,0,false);return{q:`Mide en la aplicación: chapa de acero al silicio, amplitud de corriente 0,4 A. ¿Qué inducción remanente B<sub>r</sub> obtienes?`,a,u:"T",tol:0.1,e:`B<sub>r</sub> ≈ ${qf(a,3)} T (se acepta un 10%). Lee U<sub>y</sub> donde el ciclo corta el eje vertical; B = RC·U<sub>y</sub>/(N₂S).`};}},
 {make(){const U=qr(5,300),a=500*U/1000/(1*0.30);return{q:`Calcula: N₁ = 500 espiras, l = 0,30 m, R₁ = 1 Ω. ¿Qué campo H corresponde a U<sub>x</sub> = ${U} mV?`,a,u:"A/m",tol:0.01,e:`H = N₁U<sub>x</sub>/(R₁l) = ${qf(a,3)} A/m.`};}},
 {make(){const U=qr(50,700)/100,a=0.1*U/(500*9e-4);return{q:`Calcula: N₂ = 500 espiras, S = 9 cm², RC = 0,1 s. ¿Qué inducción B corresponde a U<sub>y</sub> = ${qf(U)} V?`,a,u:"T",tol:0.01,e:`B = RC·U<sub>y</sub>/(N₂S) = ${qf(a,3)} T.`};}}
];
