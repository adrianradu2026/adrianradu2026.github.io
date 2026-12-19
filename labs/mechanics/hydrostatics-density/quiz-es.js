// Preguntas del cuestionario para la densidad de sólidos y líquidos (español).
const QUIZ=[
 {q:"¿Por qué la balanza marca menos cuando el cuerpo está sumergido?",o:["el líquido empuja el cuerpo hacia arriba","el cuerpo pierde masa","el hilo se acorta"],a:0,e:"El empuje, igual al peso del líquido desalojado, soporta parte del peso."},
 {q:"¿Por qué el tapón del picnómetro tiene un capilar?",o:["para que el volumen de líquido sea siempre el mismo","para que el líquido se evapore antes","para que entre aire en el matraz"],a:0,e:"El exceso sale por el capilar, y el matraz lleno hasta su extremo contiene un volumen bien definido."},
 {q:"Predice y luego comprueba: el mismo cilindro pesado en etanol, respecto al agua, marca…",o:["más","menos","lo mismo"],a:0,e:"El etanol es menos denso, así que el empuje es menor."},
 {q:"Predice y luego comprueba: en la balanza de Mohr–Westphal, la glicerina…",o:["necesita también el segundo reiter grande","solo necesita los reiters pequeños","no se puede equilibrar"],a:0,e:"La densidad de la glicerina es de unos 1,26 g/cm³, así que la lectura supera 1."},
 {make(){const m=qr(600,1200)/10,r=qr(25,85)/10,mp=m*(1-0.998/r);return{q:`Calcula: un cuerpo tiene ${qf(m,4)} g en el aire y ${qf(mp,4)} g en agua (ρ = 0,998 g/cm³). ¿Su densidad (g/cm³)?`,a:r,u:"g/cm³",tol:0.01,e:`ρ = m·ρ_agua/(m − m′) = ${qf(r,3)} g/cm³.`};}},
 {make(){const m0=qr(280,340)/10,V=50,rl=qr(80,120)/100,mw=m0+V*0.998,ml=m0+V*rl;return{q:`Calcula: el picnómetro tiene ${qf(m0,4)} g vacío, ${qf(mw,4)} g con agua (ρ = 0,998 g/cm³) y ${qf(ml,4)} g con un líquido. ¿La densidad del líquido (g/cm³)?`,a:rl,u:"g/cm³",tol:0.005,e:`ρ = 0,998·(m_L − m_vacío)/(m_agua − m_vacío) = ${qf(rl,3)} g/cm³.`};}},
 {q:"Mide en la aplicación: con el gancho vacío, la balanza hidrostática marca…",o:["un valor distinto de cero","exactamente 0,00 g","la masa del hilo, 5 g"],a:0,e:"La balanza tiene un error de cero de unas décimas de gramo, que hay que restar."},
 {q:"Mide en la aplicación: el picnómetro lleno de agua pesa aproximadamente…",o:["78–85 g","50 g","150 g"],a:0,e:"Unos 30 g de vidrio y 50 g de agua."}
];
