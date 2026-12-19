// Quiz questions for the Faraday effect (English).
const QUIZ=[
 {q:"How must the magnetic field be oriented to rotate the plane of polarisation by the Faraday effect?",o:["parallel to the direction of propagation","perpendicular to it","it does not matter"],a:0,e:"What counts is the field component along the beam."},
 {q:"What happens to the rotation if the light returns through the same sample?",o:["it doubles","it cancels","it stays the same"],a:0,e:"The effect is non-reciprocal: the sense of rotation is tied to the field."},
 {q:"Predict, then check: if you reverse the current, the extinction angle…",o:["moves the opposite way","stays the same","moves the same way"],a:0,e:"θ = V·B·L changes sign with B."},
 {q:"Predict, then check: for flint glass, the rotation in blue light compared with red light is…",o:["larger","smaller","equal"],a:0,e:"V grows towards short wavelengths."},
 {q:"Measure in the app: by how many degrees does the flint rod rotate the plane of polarisation at 5 A with the He–Ne laser? (approximately)",a:6.9,u:"°",tol:0.12,e:"θ = V·B·L ≈ 21 rad/(T·m) · 0.057 T · 0.1 m ≈ 0.12 rad."},
 {q:"Measure in the app: what is the sign of the rotation in the TGG crystal compared with flint glass?",o:["opposite","the same","TGG does not rotate"],a:0,e:"TGG is paramagnetic: its Verdet constant is negative."},
 {make(){const V=qr(4,30),B=qr(20,200),L=qr(5,20),t=V*B*1e-3*L*1e-2*180/Math.PI;return{q:`Calculate: V = ${V} rad/(T·m), B = ${B} mT, L = ${L} cm. What is the rotation angle (degrees)?`,a:t,u:"°",tol:0.01,e:`θ = V·B·L = ${qf(t,4)}°.`};}},
 {make(){const s=qr(5,40)/100,L=[0.05,0.1,0.2][qr(0,2)],V=s*Math.PI/180*1000/L;return{q:`Calculate: the slope of the line φ(B) is ${qf(s,3)} °/mT for a ${qf(L*100,3)} cm sample. What is the Verdet constant (rad/(T·m))?`,a:V,u:"rad/(T·m)",tol:0.01,e:`V = s·(π/180)·1000/L = ${qf(V,4)} rad/(T·m).`};}}
];
