// Întrebările quizului pentru laboratorul fotodioda (română).
const QUIZ=[
 {q:"Într-o fotodiodă polarizată invers, curentul este…",o:["proporțional cu iluminarea și aproape independent de tensiune", "proporțional cu tensiunea și aproape independent de iluminare", "independent atât de iluminare, cât și de tensiune"],a:0,
  e:"Fiecare foton absorbit creează o pereche electron–gol, pe care câmpul joncțiunii o separă: I = S·E."},
 {q:"Tensiunea în gol a unei fotodiode iluminate crește…",o:["cu logaritmul iluminării", "proporțional cu iluminarea", "cu pătratul iluminării"],a:0,
  e:"U = n(kT/e)·ln(1 + I<sub>ph</sub>/I<sub>s</sub>): fotocurentul este echilibrat de curentul direct al joncțiunii înseși."},
 {q:"Prezice, apoi verifică: polarizare inversă, înjumătățești distanța până la lampă. Fotocurentul…",o:["devine de patru ori mai mare", "devine de două ori mai mare", "rămâne practic același"],a:0,
  e:"E = I<sub>v</sub>/r² pentru o sursă punctiformă, iar I ∝ E."},
 {q:"Prezice, apoi verifică: lampa stinsă. Curentul de întuneric al fotodiodei cu germaniu, față de cea cu siliciu, este…",o:["mult mai mare", "mult mai mic", "egal"],a:0,
  e:"Germaniul are banda interzisă mai îngustă, deci se generează termic mult mai mulți purtători."},
 {q:`Măsoară în aplicație: fotodioda cu siliciu, polarizare inversă, la 50 cm de lampă. Ce curent citești?`,a:4.8,u:"µA",tol:0.12,e:`E = 60 cd/(0,5 m)² = 240 lx și I = S·E ≈ 0,02 µA/lx × 240 lx ≈ 4,8 µA (se acceptă 12%: sensibilitatea diferă cu câteva procente de la o sesiune la alta).`},
 {q:`Măsoară în aplicație: siliciu, polarizare inversă. Cât este raportul dintre curenții la 25 cm și la 50 cm?`,a:4,u:"",tol:0.07,e:`I ∝ 1/r²: raportul este 4 (se acceptă 7%).`},
 {make(){const r=qr(15,100),a=60/(r/100)**2;return{q:`Calculează: cât este iluminarea produsă de o sursă punctiformă de 60 cd la ${r} cm?`,a,u:"lx",tol:0.01,e:`E = I<sub>v</sub>/r² = ${qf(a,4)} lx.`};}},
 {make(){const n=qr(10,20)/10,k=[2,3,4,5,10][qr(0,4)],a=n*25.26*Math.log(k);return{q:`Calculează: o fotodiodă cu factorul de idealitate n = ${qf(n)} este puternic iluminată (I<sub>ph</sub> ≫ I<sub>s</sub>). Cu cât crește tensiunea ei în gol când iluminarea se înmulțește cu ${k}? (kT/e = 25,26 mV)`,a,u:"mV",tol:0.01,e:`ΔU = n(kT/e)·ln ${k} = ${qf(a,3)} mV.`};}}
];
