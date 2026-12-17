// Questions for the ballistic app (English). The answers of the "measure" questions are computed with the app's own model (window.APP).
const rnd=(a,b,s=1)=>a+s*Math.floor(Math.random()*((b-a)/s+1));
const P=(mat,r,v0,deg)=>{r/=100;return{v0,a:deg*Math.PI/180,r,m:4/3*Math.PI*r**3*APP.RHO[mat],c:0.47,mach:true};};
const QUIZ=[
 {q:'A steel sphere and an aluminium sphere of the same radius are launched with the same v<sub>0</sub> and α<sub>0</sub>, in air of constant density. Which one goes farther?',
  o:['The steel sphere','The aluminium sphere','Both reach the same distance, since the drag force is the same'],a:0,
  e:'The drag force depends on the radius and on the speed, not on the material, so at the same speed both feel the same force. The deceleration is F/m, and the steel sphere has about 2.9 times more mass, so it is slowed down less and goes farther. Check it in the app by switching the material.'},
 {q:'You double the radius of a sphere, keeping the material, v<sub>0</sub> and α<sub>0</sub>. In air, the range…',
  o:['increases','decreases','stays the same, since the drag force and the mass both increase'],a:0,
  e:'The quadratic drag grows with the cross-section, as r², while the mass grows with the volume, as r³. The deceleration F/m therefore decreases as 1/r: larger spheres of the same material are slowed down less and go farther.'},
 {q:'Predict, then check in the app: steel sphere, r = 13 cm, constant density. As v<sub>0</sub> increases from 300 m/s to 2000 m/s, the optimal angle (largest range)…',
  o:['decreases below 45°','stays at 45°, as in vacuum','increases above 45°'],a:0,
  e:'Without air the optimal angle is 45° for any speed. Drag is stronger at high speed, and on a steep trajectory the projectile spends more time in the air, so it pays to launch it lower: in the app the optimal angle goes from about 39° at 300 m/s to below 30° at 2000 m/s.'},
 {q:'Predict, then check in the app: steel sphere, r = 13 cm, v<sub>0</sub> = 1100 m/s. Compared with air of constant density, the optimal angle in the standard atmosphere (ISA) is…',
  o:['larger','smaller','the same'],a:0,
  e:'In the ISA the air thins out with altitude, so a higher trajectory reaches regions with much less drag; launching steeper pays off. In the app: about 37.7° in the ISA versus 32.5° at constant density.'},
 {make(){const p=P(2,5,500,45);return{q:'Measure in the app: steel, r = 5 cm, v<sub>0</sub> = 500 m/s, α<sub>0</sub> = 45°, Mach option on. What is the range in the standard atmosphere?',
  a:APP.fly(APP.isa,p).R/1e3,u:'km',tol:0.02,e:'Read it in the table, column ISA, row Range (accepted within 2%).'};}},
 {make(){const p=P(2,5,500,45);return{q:'Measure in the app, with the same parameters as before (steel, r = 5 cm, v<sub>0</sub> = 500 m/s): what is the optimal angle in air of constant density?',
  a:APP.best(APP.uni,p)[0],u:'°',abs:0.5,e:'Read it in the last row of the table, column ρ const. (accepted within ±0.5°). It is well below 45°, because of the drag.'};}},
 {make(){const v=rnd(10,40),al=rnd(20,70,5),R=v*v*Math.sin(2*al*Math.PI/180)/9.80665;
  return{q:`Calculate: in vacuum, a body is launched with v<sub>0</sub> = ${v} m/s at α<sub>0</sub> = ${al}°. What is its range? (g = 9.80665 m/s²)`,
  a:R,u:'m',tol:0.01,e:`R = v<sub>0</sub>² sin 2α<sub>0</sub> / g = ${+R.toPrecision(4)} m. In the app, a heavy, large sphere (lead, r = 30 cm) launched at the same speed and angle lands very close to this value, because at low speed the drag is negligible for it.`};}},
 {make(){const r=rnd(1,20)/10,v=rnd(5,50,5),x=12*1.789e-5/(0.47*1.225*r/100*v)*100;
  return{q:`Calculate: a sphere with r = ${r} cm moves with v = ${v} m/s through air at sea level (η = 1.789 × 10⁻⁵ Pa·s, ρ = 1.225 kg/m³, c = 0.47). What is the ratio of the linear (Stokes) drag to the quadratic drag, in per cent?`,
  a:x,u:'%',tol:0.02,e:`The ratio is 6πηrv / (½cρπr²v²) = 12η/(cρrv) ≈ ${+x.toPrecision(3)}%. Even for small spheres at low speed the quadratic term dominates; you can compare the two forces in the app, in the "Drag forces" table.`};}}
];
