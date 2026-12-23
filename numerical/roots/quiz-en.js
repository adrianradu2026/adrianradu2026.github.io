// Quiz questions for the roots app (English).
const qsup=n=>String(n).replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);   // digits as superscripts
const QUIZ=[
 {make(){const a=qr(2,30),x=qr(1,6);const y=(x+a/x)/2;return{q:`Calculate one Newton step for √${a}, that is for f(x) = x² − ${a}, starting from x₀ = ${x}.`,a:y,u:"",tol:0.001,e:`x₁ = (x₀ + a/x₀)/2 = (${x} + ${a}/${x})/2 = ${qf(y)}.`};}},
 {make(){const L=qr(1,9),n=qr(5,30);return{q:`Calculate the length of the interval after ${n} bisection steps, starting from an interval of length ${L}.`,a:L/2**n,u:"",tol:0.01,e:`${L}/2^${n} ≈ ${qf(L/2**n)}.`};}},
 {make(){const t=qr(4,12);const n=Math.ceil(t*Math.log2(10));return{q:`Calculate: how many bisection steps are needed, at least, for an interval of length 1 to fall below 10⁻${qsup(t)}?`,a:n,u:"",tol:0.001,e:`2⁻ⁿ < 10⁻${qsup(t)} ⇔ n > ${t}·log₂10 ≈ ${qf(t*Math.log2(10))}, so n = ${n}.`};}},
 {make(){const x0=qr(15,30)/10;const x1=x0-(x0**3-2*x0-5)/(3*x0*x0-2);return{q:`Calculate one Newton step for f(x) = x³ − 2x − 5, starting from x₀ = ${qf(x0)}.`,a:x1,u:"",tol:0.001,e:`x₁ = x₀ − f(x₀)/f′(x₀) = ${qf(x0)} − ${qf(x0**3-2*x0-5)}/${qf(3*x0*x0-2)} ≈ ${qf(x1)}.`};}},
 {q:"If Newton’s error is 10⁻⁴ at one step, what is it roughly at the next step (with constant C ≈ 1)?",o:["10⁻⁸","10⁻⁵","10⁻⁴"],a:0,e:"Quadratic convergence doubles the number of correct digits: eₖ₊₁ ≈ C·eₖ²."},
 {q:"What is the order of convergence of the secant method?",o:["about 1.618","1","2"],a:0,e:"The order is (1 + √5)/2, the golden ratio."},
 {q:"When does the fixed-point iteration x = g(x) converge to the root x*?",o:["when |g′(x*)| < 1 and the start is close","always","only when g′(x*) = 1"],a:0,e:"At each step the error is multiplied by approximately g′(x*)."},
 {q:"Which method cannot miss the root if f(a)·f(b) < 0?",o:["bisection","Newton","the secant"],a:0,e:"The interval always keeps a sign change and is halved at each step."},
 {q:"Why can Newton fail for arctan x starting from x₀ = 1.5?",o:["the tangent is nearly horizontal far from the root, and the steps get larger and larger","the function has no root","the derivative does not exist at 0"],a:0,e:"For |x₀| > 1.39 the iterates jump from one side of 0 to the other, further and further."},
];
