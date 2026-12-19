// Quiz questions for the critical point (English).
const QUIZ=[
 {q:"Why does the pressure stay constant on the plateau although the volume decreases?",o:["vapour turns into liquid","the gas becomes ideal","the mercury is compressed"],a:0,e:"At the saturation pressure, compression merely moves substance from the vapour to the liquid phase."},
 {q:"What happens to a gas compressed isothermally above the critical temperature?",o:["it does not liquefy, however much it is compressed","it liquefies at very high pressures","it solidifies directly"],a:0,e:"Above T_c there is no liquid–vapour coexistence."},
 {q:"Predict, then check: at a higher temperature (below the critical one) the plateau is…",o:["shorter and at higher pressure","longer and at higher pressure","shorter and at lower pressure"],a:0,e:"The saturation pressure rises with temperature and the liquid and vapour densities approach each other."},
 {q:"Predict, then check: at 20 °C and 4 cm³ the product p·V (with absolute pressure), compared with ν·R·T, is…",o:["smaller","larger","equal"],a:0,e:"At these densities the attraction between molecules dominates."},
 {make(){const tc=qr(300,330),pc=qr(35,50),a=27*8.314*8.314*tc*tc/(64*pc*1e5);return{q:`Calculate: the constant a for a gas with T_c = ${tc} K and p_c = ${pc} bar (in Pa·m⁶/mol²).`,a:a,u:"Pa·m⁶/mol²",tol:0.02,e:`a = 27·R²·T_c²/(64·p_c) = ${qf(a,3)} Pa·m⁶/mol².`};}},
 {make(){const tc=qr(300,330),pc=qr(35,50),b=8.314*tc/(8*pc*1e5)*1e6;return{q:`Calculate: the constant b for a gas with T_c = ${tc} K and p_c = ${pc} bar (in cm³/mol).`,a:b,u:"cm³/mol",tol:0.02,e:`b = R·T_c/(8·p_c) = ${qf(b,3)} cm³/mol.`};}},
 {q:"Measure in the app: at 20 °C the manometer reads on the plateau about…",o:["25–26 bar","5 bar","45 bar"],a:0,e:"The saturation pressure of the fluid at 20 °C is about 26.7 bar absolute."},
 {q:"Measure in the app: at 50 °C, compressing as far as the pressure limit allows, in the capillary…",o:["no meniscus appears","a meniscus appears at 1 cm³","liquid fills the capillary and the meniscus stays visible"],a:0,e:"50 °C is above the critical temperature."}
];
