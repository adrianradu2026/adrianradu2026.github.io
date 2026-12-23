// Quiz questions for the splines and least squares app (English).
const QUIZ=[
 {make(){const c=qr(470,500)/100;return{q:`Calculate the gravitational acceleration if the fit s = c₀ + c₁t + c₂t² gives c₂ = ${qf(c)} m/s².`,a:2*c,u:"m/s²",tol:0.001,e:`s = gt²/2 ⇒ g = 2c₂ = ${qf(2*c)} m/s².`};}},
 {make(){const n=qr(4,20);return{q:`Calculate the arithmetic mean of the numbers 1, 2, …, ${n}, that is, the constant (polynomial of degree 0) that best fits these values in the least-squares sense.`,a:(n+1)/2,u:"",tol:0.001,e:`The mean minimises the sum of squared deviations: (${n} + 1)/2 = ${qf((n+1)/2)}.`};}},
 {make(){const n=qr(8,40),m=qr(1,3);return{q:`Calculate the number of degrees of freedom n − m − 1 for ${n} points fitted with a polynomial of degree ${m}.`,a:n-m-1,u:"",tol:0.001,e:`${n} − ${m} − 1 = ${n-m-1}.`};}},
 {make(){const k=qr(2,9);return{q:`Calculate: by what factor must the number of points grow for the uncertainty of a coefficient to drop ${k} times?`,a:k*k,u:"",tol:0.001,e:`The uncertainty falls as 1/√n, so n grows ${k}² = ${k*k} times.`};}},
 {q:"What is overfitting?",o:["a model that is too flexible, learns the noise and predicts new data badly","a fit with too low a degree","a rounding error"],a:0,e:"The error on the data falls, but the validation error grows."},
 {q:"Which conditions join the pieces of a cubic spline at the nodes?",o:["continuity of the value, the slope and the second derivative","continuity of the value only","continuity of the third derivative"],a:0,e:"The cubic spline is of class C²."},
 {q:"Why is the interpolating spline not used for noisy data?",o:["because it passes exactly through the points and follows the noise","because it does not pass through the points","because it cannot be computed for more than 10 points"],a:0,e:"Its derivatives oscillate strongly; for noisy data a fit is used."},
 {q:"What do residuals scattered randomly around zero show?",o:["that the model describes the shape of the data well","that the model is wrong","that the data have no noise"],a:0,e:"A systematic pattern in the residuals would show that the model has the wrong shape."},
];
