// Quiz questions for the range of alpha particles (English).
const QUIZ=[
 {q:"Why do alpha particles of the same energy have almost the same range?",o:["they lose energy in very many small collisions, almost without deflection","they are absorbed by the first atom they meet","they do not interact with air"],a:0,e:"The large number of collisions makes the relative fluctuations of the path about 1 %."},
 {q:"Why is the pressure varied, rather than the distance, to change the air thickness?",o:["the solid angle of the detector stays unchanged","rarefied air is colder","the source emits more in vacuum"],a:0,e:"At fixed distance the count rate depends only on absorption, not on geometry."},
 {q:"Predict, then check: when you raise the pressure, the peak in the spectrum…",o:["moves to lower channels and broadens","moves to higher channels","stays put but gets lower"],a:0,e:"The particles reach the detector with lower and more scattered energy."},
 {q:"Predict, then check: the count rate versus pressure…",o:["stays constant, then drops sharply","falls exponentially from the start","rises linearly"],a:0,e:"Up to the range all particles arrive; beyond it, none."},
 {q:"Measure in the app: at d = 50 mm, at what pressure does the count rate of the sealed Am-241 source fall to half (mbar)? (approximately)",a:795,u:"mbar",tol:0.07,e:"A range of about 3.7 cm corresponds, at 50 mm, to about 790 mbar."},
 {q:"Measure in the app: how many peaks does the spectrum of the triple source show in vacuum?",a:3,u:"",abs:0,e:"Pu-239, Am-241 and Cm-244 give one peak each."},
 {make(){const E=qr(40,70)/10,R=0.318*Math.pow(E,1.5);return{q:`Calculate: the range in air (reference conditions) of a ${qf(E,2)} MeV alpha particle (in cm).`,a:R,u:"cm",tol:0.01,e:`R = 0.318·E<sup>3/2</sup> = ${qf(R,3)} cm.`};}},
 {make(){const d=qr(30,60),p=qr(300,900,50),t=qr(18,28),x=d/10*p/1013.25*288.15/(273.15+t);return{q:`Calculate: the equivalent air thickness for d = ${d} mm, p = ${p} mbar and ${t} °C (in cm, at 1013 mbar and 15 °C).`,a:x,u:"cm",tol:0.01,e:`x (cm) = (d/10)·(p/1013.25)·(288.15/T) = ${qf(x,3)} cm.`};}}
];
