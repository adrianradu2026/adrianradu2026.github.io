// Quiz questions for the band gap (English).
const QUIZ=[
 {q:"Why does the factor 2 appear in exp(−E<sub>g</sub>/(2k<sub>B</sub>T)) for intrinsic conduction?",o:["in an intrinsic sample n = p, so the carrier density is the square root of np","the electron has two spins","the current crosses the sample twice"],a:0,e:"The product n·p ∝ exp[−E<sub>g</sub>/(k<sub>B</sub>T)], and n = p, so n ∝ exp[−E<sub>g</sub>/(2k<sub>B</sub>T)]."},
 {q:"Why is the plate measured with both current directions?",o:["to remove the parasitic thermoelectric voltage","to double the resistance","to cool the sample"],a:0,e:"The parasitic voltage does not change sign with the current, so it cancels in the half-difference."},
 {q:"Predict, then check: on heating from 25 to 100 °C, the resistance of the intrinsic germanium plate…",o:["drops about 20 times","drops by about 20 %","rises about 2 times"],a:0,e:"exp[(E<sub>g</sub>/2k<sub>B</sub>)(1/298 − 1/373)] ≈ exp(3.05) ≈ 21."},
 {q:"Predict, then check: at the same current and temperature, which diode has the larger forward voltage?",o:["the silicon one","the germanium one","they are equal"],a:0,e:"A wider band gap means a much smaller saturation current and a larger voltage."},
 {q:"Measure in the app: what is the temperature coefficient of the silicon diode at 1 mA (absolute value, mV/K)? (approximately)",a:2.3,u:"mV/K",tol:0.12,e:"The slope of the line U(T) is about −2.3 mV/K at 1 mA."},
 {q:"Measure in the app: what is the slope of ln R versus 1000/T for intrinsic germanium (in K)? (approximately)",a:4.53,u:"",tol:0.08,e:"b = E<sub>g0</sub>/(2k<sub>B</sub>·1000) ≈ 0.78/(2·8.617·10⁻⁵·1000) ≈ 4.5."},
 {make(){const b=qr(20,70)/10,E=2*8.617e-5*b*1000;return{q:`Calculate: the slope of the line ln R(1000/T) is ${qf(b,2)} (kelvin). What is E<sub>g</sub> (in eV)?`,a:E,u:"eV",tol:0.01,e:`E<sub>g</sub> = 2·k<sub>B</sub>·b·1000 = ${qf(E,3)} eV.`};}},
 {make(){const U=qr(55,70)/100,k=-qr(18,24)/10,dT=qr(20,60),U2=U+k*dT/1000;return{q:`Calculate: a diode has ${qf(U,2)} V at 25 °C and a coefficient of ${qf(k,2)} mV/K. What is its voltage at ${25+dT} °C (in V)?`,a:U2,u:"V",tol:0.01,e:`U = ${qf(U,2)} + (${qf(k,2)}·10⁻³)·${dT} = ${qf(U2,3)} V.`};}}
];
