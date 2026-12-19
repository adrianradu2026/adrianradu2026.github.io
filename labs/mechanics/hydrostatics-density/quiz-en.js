// Quiz questions for density of solids and liquids (English).
const QUIZ=[
 {q:"Why does the balance read less when the body is immersed?",o:["the liquid pushes the body upwards","the body loses mass","the wire gets shorter"],a:0,e:"The buoyant force, equal to the weight of the displaced liquid, takes over part of the weight."},
 {q:"Why does the pycnometer stopper have a capillary?",o:["so that the liquid volume is always the same","so that the liquid evaporates faster","to let air into the flask"],a:0,e:"The excess leaves through the capillary, and the flask filled to its top holds a well-defined volume."},
 {q:"Predict, then check: the same cylinder weighed in ethanol, compared with water, reads…",o:["more","less","the same"],a:0,e:"Ethanol is less dense, so the buoyant force is smaller."},
 {q:"Predict, then check: on the Mohr–Westphal balance, glycerine…",o:["also needs the second large rider","needs only the small riders","cannot be balanced"],a:0,e:"The density of glycerine is about 1.26 g/cm³, so the reading exceeds 1."},
 {make(){const m=qr(600,1200)/10,r=qr(25,85)/10,mp=m*(1-0.998/r);return{q:`Calculate: a body has ${qf(m,4)} g in air and ${qf(mp,4)} g in water (ρ = 0.998 g/cm³). Its density (g/cm³)?`,a:r,u:"g/cm³",tol:0.01,e:`ρ = m·ρ_water/(m − m′) = ${qf(r,3)} g/cm³.`};}},
 {make(){const m0=qr(280,340)/10,V=50,rl=qr(80,120)/100,mw=m0+V*0.998,ml=m0+V*rl;return{q:`Calculate: the pycnometer has ${qf(m0,4)} g empty, ${qf(mw,4)} g with water (ρ = 0.998 g/cm³) and ${qf(ml,4)} g with a liquid. The density of the liquid (g/cm³)?`,a:rl,u:"g/cm³",tol:0.005,e:`ρ = 0.998·(m_L − m_empty)/(m_water − m_empty) = ${qf(rl,3)} g/cm³.`};}},
 {q:"Measure in the app: with the empty hook, the hydrostatic balance reads…",o:["a non-zero value","exactly 0.00 g","the mass of the wire, 5 g"],a:0,e:"The balance has a zero offset of a few tenths of a gram, which must be subtracted."},
 {q:"Measure in the app: the pycnometer full of water weighs about…",o:["78–85 g","50 g","150 g"],a:0,e:"About 30 g of glass and 50 g of water."}
];
