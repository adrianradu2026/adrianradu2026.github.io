// Preguntas del cuestionario para el laboratorio de difracción de Fresnel (español).
const BZ=(n,lam,r,a)=>1/(n*lam/(r*r)-1/a)*100;   // cm
const QUIZ=[
 {q:"Vista desde un punto P del eje, la abertura contiene un número impar de zonas de Fresnel. El centro de la figura es…",o:["brillante", "oscuro", "exactamente tan brillante como sin la pantalla"],a:0,
  e:"Las zonas vecinas envían ondas en oposición de fase que casi se anulan por pares; con un número impar queda una zona sin compensar y el centro es brillante. Con un número par es oscuro."},
 {q:"El radio de la zona de Fresnel k crece como…",o:["√k", "k", "k²"],a:0,
  e:"r<sub>k</sub> = √(kλab/(a + b)): las zonas se hacen más estrechas hacia fuera, pero sus áreas son prácticamente iguales."},
 {q:"Predice y luego comprueba: acercas el microscopio a la abertura (b disminuye). El número de zonas…",o:["aumenta, y el centro alterna entre brillante y oscuro", "disminuye, y el centro alterna entre brillante y oscuro", "no cambia, y el centro sigue brillante"],a:0,
  e:"n = (ρ²/λ)(1/a + 1/b) crece al disminuir b; cada vez que n pasa por un entero, el centro cambia entre un máximo (impar) y un mínimo (par)."},
 {q:"Predice y luego comprueba: mismo láser y mismas posiciones, pero una abertura mayor (ρ de 0,3 a 0,75 mm). El número de zonas…",o:["crece unas 6 veces", "crece unas 2,5 veces", "no cambia en absoluto"],a:0,
  e:"n ∝ ρ²: (0,75/0,3)² = 6,25."},
 {make(){const a=BZ(2,632.8e-9,0.5e-3,0.5);return{q:`Mide en la aplicación: láser He-Ne, ρ = 0,50 mm, a = 0,5 m. ¿A qué distancia b de la abertura está el centro más oscuro para n = 2 (viniendo desde lejos)?`,a,u:"cm",tol:0.02,e:`1/b = nλ/ρ² − 1/a, así que b ≈ ${qf(a,4)} cm (se acepta un 2%).`};}},
 {make(){const a=BZ(3,632.8e-9,0.5e-3,0.5);return{q:`Mide en la aplicación: mismo montaje (He-Ne, ρ = 0,50 mm, a = 0,5 m). ¿A qué distancia b está el centro más brillante para n = 3?`,a,u:"cm",tol:0.02,e:`b = 1/(3λ/ρ² − 1/a) ≈ ${qf(a,4)} cm (se acepta un 2%).`};}},
 {make(){const r=[0.3,0.5,0.75][qr(0,2)],a0=[0.3,0.5,1][qr(0,2)],b=qr(5,60)/100,a=(r*1e-3)**2/632.8e-9*(1/a0+1/b);return{q:`Calcula: láser He-Ne (632,8 nm), radio de la abertura ρ = ${qf(r)} mm, a = ${qf(a0)} m, b = ${qf(b*100)} cm. ¿Cuántas zonas de Fresnel contiene la abertura?`,a,u:"",tol:0.01,e:`n = (ρ²/λ)(1/a + 1/b) = ${qf(a,3)}.`};}},
 {make(){const r=[0.3,0.5,0.75][qr(0,2)],s=qr(50,400)/1000,a=(r*1e-3)**2/s*1e9;return{q:`Calcula: para una abertura de radio ρ = ${qf(r)} mm, la recta n frente a 1/b tiene pendiente ${qf(s,3)} m. ¿Cuál es la longitud de onda?`,a,u:"nm",tol:0.01,e:`λ = ρ²/pendiente = ${qf(a,4)} nm.`};}}
];
