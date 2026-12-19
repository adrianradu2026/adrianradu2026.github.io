// Quiz questions for the Compton effect lab (English).
const ESC=t=>661.7/(1+661.7/511.0*(1-Math.cos(t*Math.PI/180)));   // scattered photon energy (keV)
const QUIZ=[
 {q:"In Compton scattering, the scattered photon has, compared with the incident one,…",o:["a lower energy, the more so the larger the scattering angle", "the same energy at every angle, only a different direction", "a higher energy, the more so the larger the scattering angle"],a:0,
  e:"Part of the energy goes to the recoil electron: Δλ = λ<sub>C</sub>(1 − cos θ)."},
 {q:"The wavelength shift Δλ in Compton scattering depends on…",o:["the scattering angle only", "the material of the scatterer", "the wavelength of the incident photon"],a:0,
  e:"Δλ = (h/m₀c)(1 − cos θ): it contains only universal constants and the angle."},
 {q:"Predict, then check: you increase the scattering angle from 40° to 120°. The peak of the scattered photons moves…",o:["to lower channels (lower energy)", "to higher channels (higher energy)", "nowhere: only its height changes"],a:0,
  e:"E′ = E₀/[1 + (E₀/m₀c²)(1 − cos θ)] decreases as θ grows."},
 {q:"Predict, then check: aluminium cylinder instead of iron, same angle. The peak of the scattered photons…",o:["stays at the same energy; only its intensity changes", "moves to a higher energy, because aluminium is lighter", "moves to a lower energy, because aluminium has fewer electrons"],a:0,
  e:"The photons scatter on almost free electrons, the same in any material; the number of electrons in the beam sets only the intensity."},
 {make(){const a=ESC(90);return{q:`Measure in the app: scattering at θ = 90° (after the energy calibration). What is the energy of the scattered photons?`,a,u:"keV",tol:0.04,e:`E′ = E₀/[1 + (E₀/m₀c²)(1 − cos θ)] = 661.7/(1 + 1.295) ≈ ${qf(a,4)} keV (accepted within 4%).`};}},
 {q:`Measure in the app: from the line 1/E′ against (1 − cos θ), what rest energy of the electron do you obtain?`,a:511,u:"keV",tol:0.07,e:`1/E′ = 1/E₀ + (1 − cos θ)/(m₀c²): the slope gives m₀c² ≈ 511 keV (accepted within 7%).`},
 {make(){const t=qr(4,28)*5,a=ESC(t);return{q:`Calculate: a 661.7 keV photon is scattered at θ = ${t}°. What is the energy of the scattered photon? (m₀c² = 511.0 keV)`,a,u:"keV",tol:0.01,e:`E′ = E₀/[1 + (E₀/m₀c²)(1 − cos θ)] = ${qf(a,4)} keV.`};}},
 {make(){const t=qr(4,34)*5,a=2.4263*(1-Math.cos(t*Math.PI/180));return{q:`Calculate: what is the Compton wavelength shift at θ = ${t}°? (λ<sub>C</sub> = 2.4263 pm)`,a,u:"pm",tol:0.01,e:`Δλ = λ<sub>C</sub>(1 − cos θ) = ${qf(a,4)} pm.`};}}
];
