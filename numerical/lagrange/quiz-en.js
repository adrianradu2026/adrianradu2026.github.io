// Quiz questions for the Lagrange interpolation app (English).
const QUIZ=[
 {make(){const a=qr(-3,3),b=qr(1,5),c=qr(-4,4);const x=qr(1,9)/10;const y=c+(b-c)*(x+1)/2;return{q:`Calculate the value at x = ${qf(x)} of the line through (−1, ${c}) and (1, ${b}).`,a:Math.round((y)*1e9)/1e9,u:"",abs:0.002,e:`p(x) = ${c}·(1 − x)/2 + ${b}·(1 + x)/2 = ${qf(y)}.`};}},
 {make(){const n=qr(2,12);return{q:`How many points are needed to determine a polynomial of degree ${n}?`,a:n+1,u:"",tol:0.001,e:`A polynomial of degree ${n} has ${n+1} coefficients.`};}},
 {make(){const n=qr(3,9),k=qr(0,n);const x=-Math.cos((2*k+1)*Math.PI/(2*n+2));return{q:`Calculate the Chebyshev node x_${k} = −cos((2k + 1)π/(2n + 2)) for n = ${n}.`,a:Math.round((x)*1e9)/1e9,u:"",abs:0.002,e:`x_${k} = −cos(${2*k+1}π/${2*n+2}) ≈ ${qf(x)}.`};}},
 {q:"Calculate the basis polynomial ℓ₀(x) = (x − x₁)/(x₀ − x₁) at x = 0.5, for the nodes x₀ = 0 and x₁ = 1.",a:0.5,u:"",tol:0.001,e:"ℓ₀(0.5) = (0.5 − 1)/(0 − 1) = 0.5."},
 {q:"What happens to the interpolation error of Runge’s function on equally spaced nodes as the number of nodes grows?",o:["it grows, with ever larger oscillations at the ends","it falls to zero","it stays constant"],a:0,e:"This is the Runge phenomenon: the error grows exponentially with n."},
 {q:"Where are Chebyshev nodes crowded?",o:["towards the ends of the interval","in the middle of the interval","they are equally spaced"],a:0,e:"They are the projections onto the axis of equally spaced points on a semicircle."},
 {q:"How does the Lebesgue constant grow for Chebyshev nodes?",o:["like the logarithm of n","exponentially","like n²"],a:0,e:"Λ ≈ (2/π)·ln(n + 1) + 1, so it stays small even for hundreds of nodes."},
 {q:"Why is global polynomial interpolation not local?",o:["changing a single value modifies the polynomial over the whole interval","because the polynomial has a low degree","because the nodes are fixed"],a:0,e:"Each basis polynomial ℓₖ is nonzero almost everywhere."},
];
