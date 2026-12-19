// Quiz questions for the Zeeman effect lab (English).
const QUIZ=[
 {q:"Why does the red cadmium line split into exactly three components?",o:["both levels have zero total spin and the same g factor, so transitions with ΔM = 0, ±1 have only three different shifts","the cadmium atom has three valence electrons","the etalon produces three images of each ring"],a:0,
  e:"With the same g on both levels, the shift depends only on ΔM."},
 {q:"Why is the π component missing in longitudinal observation?",o:["a dipole oscillating parallel to B does not emit along the direction in which it oscillates","the magnetic field absorbs the π component","the hole in the pole is too small"],a:0,
  e:"Light waves are transverse: a dipole does not radiate along its own axis."},
 {q:"Predict, then check: you double the magnetic field (below saturation). What happens to δ/Δ?",o:["it doubles","it stays the same","it grows four times"],a:0,
  e:"The splitting Δ(1/λ) = μ_B·B/(hc) is proportional to B."},
 {q:"Predict, then check: when observing the red cadmium line transversely, you insert a polariser parallel to B. Which rings remain?",o:["only the central (unshifted) ring of each order","only the inner and outer rings","all three, fainter"],a:0,
  e:"The π component is polarised parallel to B; the σ components perpendicular to it."},
 {q:`Measure in the app: what is the slope of the line Δ(1/λ) against B?`,a:0.467,u:"cm⁻¹/T",tol:0.04,e:`μ_B/(hc) ≈ 0.467 cm⁻¹/T.`},
 {q:`Measure in the app: how many components does the green line have in transverse observation, without a polariser, at a field of about 0.5 T?`,a:9,u:"",abs:0.1,e:`Nine: three π and six σ (anomalous Zeeman effect).`},
 {make(){const B=qr(2,15)/10,l=qr(400,700),dl=l*l*1e-9*9.274e-24*B/1.98645e-25*1e3;return{q:`Calculate: by how much (in pm) are the σ components of a ${l} nm line with a normal Zeeman effect shifted in a field of ${qf(B)} T?`,a:dl,u:"pm",tol:0.01,e:`Δλ = λ²·μ_B·B/(hc) = ${qf(dl,3)} pm.`};}},
 {make(){const r=qr(5,30)/100,d=qr(2,5),n=1.4567,s=r/(4*n*d/10);return{q:`Calculate: in an etalon with d = ${d} mm and n = 1.4567, the ratio δ/Δ between the σ components of the same order is ${qf(r)}. What is the shift Δ(1/λ) of each σ component?`,a:s,u:"cm⁻¹",tol:0.01,e:`Δ(1/λ) = (δ/Δ)/(4nd) = ${qf(s,3)} cm⁻¹.`};}}
];
