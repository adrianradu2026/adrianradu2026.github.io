// Quiz questions for the thin lenses lab (English).
const QUIZ=[
 {q:"A converging lens gives a real image on the screen only if…",o:["the object is farther from the lens than the focal length", "the object is between the lens and its focus", "the screen is closer to the lens than the focal length"],a:0,
  e:"1/s₂ = 1/f − 1/s₁ is positive only for s₁ > f; inside the focal length the image is virtual."},
 {q:"Why does the Bessel method remove the error of the lens holder index?",o:["it uses only the distances l and d, both unaffected by the offset of the index", "it uses two different lenses, whose index errors cancel each other", "it measures the image size, which does not depend on the lens position"],a:0,
  e:"f = (l² − d²)/(4l): a constant offset of the index cancels in d, and l does not involve the lens at all."},
 {q:"Predict, then check: the lens moves away from the object (s₁ grows, still > f). The sharp image…",o:["comes closer to the lens and becomes smaller", "moves away from the lens and becomes larger", "stays at the same place and keeps its size"],a:0,
  e:"As s₁ increases, s₂ = s₁f/(s₁ − f) decreases towards f, and the magnification s₂/s₁ decreases."},
 {q:"Predict, then check: object–screen distance l = 35 cm with the f = 10 cm lens. How many lens positions give a sharp image?",o:["none, since l < 4f", "one, since l < 4f", "two, since l < 4f"],a:0,
  e:"Two positions exist only for l > 4f; for l = 4f they merge into one, at the middle; below 4f no real image can reach the screen."},
 {q:`Measure in the app: f = 15 cm lens, object at the 5.0 cm mark, lens index at 35.0 cm. At what screen reading is the image sharp?`,a:65,u:"cm",abs:0.8,e:`s₁ = 30 cm, so s₂ = s₁f/(s₁ − f) = 30 cm: screen at about 65 cm (accepted ±0.8 cm, as the holder index may be offset and sharpness is judged by eye).`},
 {q:`Measure in the app: Bessel method, f = 10 cm lens, object–screen distance l = 60 cm. What is the distance d between the two lens positions?`,a:Math.sqrt(60*20),u:"cm",abs:0.5,e:`d = √(l(l − 4f)) = √(60 × 20) ≈ 34.6 cm (accepted ±0.5 cm).`},
 {make(){const s1=qr(15,60),s2=qr(15,90),a=s1*s2/(s1+s2);return{q:`Calculate: object at s₁ = ${s1} cm, sharp image at s₂ = ${s2} cm behind the lens. What is the focal length?`,a,u:"cm",tol:0.01,e:`f = s₁s₂/(s₁ + s₂) = ${qf(a,3)} cm.`};}},
 {make(){const l=qr(60,140),f0=qr(8,l/4.5),d=Math.round(Math.sqrt(l*(l-4*f0))*10)/10,a=(l*l-d*d)/(4*l);return{q:`Calculate: Bessel method, object–screen distance l = ${l} cm, the two lens positions are d = ${qf(d)} cm apart. What is f?`,a,u:"cm",tol:0.01,e:`f = (l² − d²)/(4l) = ${qf(a,3)} cm.`};}}
];
