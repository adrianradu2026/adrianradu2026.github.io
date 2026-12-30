// MATLAB and Python programs offered by the pendulums app, filled in with the parameters set on the page (see ../code.js).
const PROGRAM={
file:{en:'pendulums_common_pivot',ro:'pendule_suspensie_comuna',es:'pendulos_suspension_comun'},
text:{
en:{title:'Pendulums with a common pivot: numerical and harmonic periods',N:'number of pendulums',Lm:'length of the longest pendulum (m)',La:'lengths in arithmetic progression (m)',Lg:'lengths in geometric progression (m)',a0:'initial angle (degrees), greater than 0',
 s2:'Harmonic approximation (small oscillations)',s3:'Equation of motion solved with the 4th-order Runge-Kutta method, all pendulums at once',M:'number of time steps',dt:'the motion covers 3 periods of the longest pendulum',st:'one row per moment, one column per pendulum',rel:'released from rest',
 s4:'Numerical periods: after half a period omega passes through zero, from - to +',lin:'moment of the zero, by linear interpolation',s5:'Exact period, for any amplitude: T = T0/AGM(1, cos(theta0/2))',agm:'arithmetic-geometric mean, a and b become equal',
 hd:'length, harmonic period, numerical period, exact period',g1:'Angular velocities',go:'omega (rad/s)',
 t1:'reduce theta0 to 5 degrees: the numerical period approaches the harmonic one',t2:'choose theta0 = 170: the period becomes much longer',t3:'reduce M to 30 and compare the numerical period with the exact one'},
ro:{title:'Pendule cu punct de suspensie comun: perioade numerice si armonice',N:'numarul de pendule',Lm:'lungimea celui mai lung pendul (m)',La:'lungimi in progresie aritmetica (m)',Lg:'lungimi in progresie geometrica (m)',a0:'unghiul initial (grade), mai mare decat 0',
 s2:'Aproximatia armonica (oscilatii mici)',s3:'Ecuatia de miscare, rezolvata cu metoda Runge-Kutta de ordinul 4, pentru toate pendulele odata',M:'numarul pasilor de timp',dt:'miscarea acopera 3 perioade ale celui mai lung pendul',st:'cate o linie pentru fiecare moment, cate o coloana pentru fiecare pendul',rel:'eliberate din repaus',
 s4:'Perioadele numerice: dupa o jumatate de perioada omega trece prin zero, de la - la +',lin:'momentul trecerii prin zero, prin interpolare liniara',s5:'Perioada exacta, pentru orice amplitudine: T = T0/MAG(1, cos(theta0/2))',agm:'media aritmetico-geometrica, a si b devin egale',
 hd:'lungimea, perioada armonica, perioada numerica, perioada exacta',g1:'Vitezele unghiulare',go:'omega (rad/s)',
 t1:'micsoreaza theta0 la 5 grade: perioada numerica se apropie de cea armonica',t2:'alege theta0 = 170: perioada devine mult mai lunga',t3:'micsoreaza M la 30 si compara perioada numerica cu cea exacta'},
es:{title:'Pendulos con un punto de suspension comun: periodos numericos y armonicos',N:'numero de pendulos',Lm:'longitud del pendulo mas largo (m)',La:'longitudes en progresion aritmetica (m)',Lg:'longitudes en progresion geometrica (m)',a0:'angulo inicial (grados), mayor que 0',
 s2:'Aproximacion armonica (oscilaciones pequenas)',s3:'Ecuacion de movimiento, resuelta con el metodo de Runge-Kutta de orden 4, para todos los pendulos a la vez',M:'numero de pasos de tiempo',dt:'el movimiento abarca 3 periodos del pendulo mas largo',st:'una fila por instante, una columna por pendulo',rel:'soltados desde el reposo',
 s4:'Periodos numericos: tras medio periodo omega pasa por cero, de - a +',lin:'instante del cero, por interpolacion lineal',s5:'Periodo exacto, para cualquier amplitud: T = T0/MAG(1, cos(theta0/2))',agm:'media aritmetico-geometrica, a y b llegan a ser iguales',
 hd:'longitud, periodo armonico, periodo numerico, periodo exacto',g1:'Velocidades angulares',go:'omega (rad/s)',
 t1:'reduce theta0 a 5 grados: el periodo numerico se acerca al armonico',t2:'elige theta0 = 170: el periodo se alarga mucho',t3:'reduce M a 30 y compara el periodo numerico con el exacto'}},

make(p,matlab,X){
  const K=matlab?'%':'#',n=CODE.num;
  return CODE.head(K,X.url,['    d2(theta)/dt2 = -(g/L)*sin(theta)'],[' L (m)    T0 (s)    T (s)',...p.L.map((l,i)=>`${l.toFixed(3).padStart(6)}   ${p.T0[i].toFixed(4)}   ${p.T[i].toFixed(4)}`)])+(matlab?`
clear; close all; clc

%% 1. «sP»
g = 9.80665;                % «g»
N = ${String(p.N+';').padEnd(24)}% «N»
Lmax = ${String(p.Lm+';').padEnd(21)}% «Lm»
L = ${(p.geo?`Lmax*${n(p.v)}.^(0:N-1);`:`Lmax - ${n(p.v/100)}*(0:N-1);`).padEnd(24)}% «${p.geo?'Lg':'La'}»
theta0 = ${String(p.a0+';').padEnd(19)}% «a0»
animation = 1;              % «ani»

%% 2. «s2»
T0 = 2*pi*sqrt(L/g);

%% 3. «s3»
acc = @(th) -g./L.*sin(th);
M = 3000;                   % «M»
dt = 3*T0(1)/M;             % «dt»
t = (0:M)*dt;
theta = zeros(M+1, N);      % «st»
omega = zeros(M+1, N);      % «rel»
theta(1,:) = theta0*pi/180;
for k = 1:M
    th = theta(k,:);
    om = omega(k,:);
    v1 = om;              a1 = acc(th);
    v2 = om + dt/2*a1;    a2 = acc(th + dt/2*v1);
    v3 = om + dt/2*a2;    a3 = acc(th + dt/2*v2);
    v4 = om + dt*a3;      a4 = acc(th + dt*v3);
    theta(k+1,:) = th + dt/6*(v1 + 2*v2 + 2*v3 + v4);
    omega(k+1,:) = om + dt/6*(a1 + 2*a2 + 2*a3 + a4);
end

%% 4. «s4»
T = zeros(1, N);
for j = 1:N
    k = find(omega(1:M,j) < 0 & omega(2:M+1,j) >= 0, 1);
    % «lin»
    T(j) = 2*(t(k) - omega(k,j)*dt/(omega(k+1,j) - omega(k,j)));
end

%% 5. «s5»
a = 1;
b = cosd(theta0/2);
for k = 1:5                 % «agm»
    c = (a + b)/2;
    b = sqrt(a*b);
    a = c;
end
T_exact = T0/a;

% «hd»
fprintf(' L (m)    T0 (s)    T (s)   T_exact (s)\\n')
for j = 1:N
    fprintf('%6.3f   %.4f   %.4f   %.4f\\n', L(j), T0(j), T(j), T_exact(j))
end

%% 6. «sG»
figure
plot(t, omega, 'LineWidth', 1.2)
xlabel('«gt»')
ylabel('«go»')
title('«g1»')
grid on

%% 7. «sA»
if animation
    figure
    h = plot(zeros(2, N), zeros(2, N), 'o-');
    axis equal
    axis(1.1*Lmax*[-1 1 -1 0.1])
    xlabel('«gx»')
    ylabel('«gy»')
    txt = title('');
    tic
    while toc < t(end) && all(ishandle(h))
        k = min(round(toc/dt), M) + 1;  % «rt»
        for j = 1:N
            set(h(j), 'XData', [0, L(j)*sin(theta(k,j))], 'YData', [0, -L(j)*cos(theta(k,j))])
        end
        set(txt, 'String', sprintf('t = %.2f s', t(k)))
        drawnow
    end
end
`:`
import time
import numpy as np
import matplotlib.pyplot as plt
from matplotlib.animation import FuncAnimation

# 1. «sP»
g = 9.80665                 # «g»
N = ${String(p.N).padEnd(24)}# «N»
Lmax = ${String(p.Lm).padEnd(21)}# «Lm»
# «${p.geo?'Lg':'La'}»
L = ${p.geo?`Lmax*${n(p.v)}**np.arange(N)`:`Lmax - ${n(p.v/100)}*np.arange(N)`}
theta0 = ${String(p.a0).padEnd(19)}# «a0»
animation = 1               # «ani»

# 2. «s2»
T0 = 2*np.pi*np.sqrt(L/g)

# 3. «s3»
def acc(th):
    return -g/L*np.sin(th)

M = 3000                    # «M»
dt = 3*T0[0]/M              # «dt»
t = np.arange(M+1)*dt
theta = np.zeros((M+1, N))  # «st»
omega = np.zeros((M+1, N))  # «rel»
theta[0] = np.radians(theta0)
for k in range(M):
    th = theta[k]
    om = omega[k]
    v1 = om;              a1 = acc(th)
    v2 = om + dt/2*a1;    a2 = acc(th + dt/2*v1)
    v3 = om + dt/2*a2;    a3 = acc(th + dt/2*v2)
    v4 = om + dt*a3;      a4 = acc(th + dt*v3)
    theta[k+1] = th + dt/6*(v1 + 2*v2 + 2*v3 + v4)
    omega[k+1] = om + dt/6*(a1 + 2*a2 + 2*a3 + a4)

# 4. «s4»
T = np.zeros(N)
for j in range(N):
    k = np.where((omega[:-1, j] < 0) & (omega[1:, j] >= 0))[0][0]
    # «lin»
    T[j] = 2*(t[k] - omega[k, j]*dt/(omega[k+1, j] - omega[k, j]))

# 5. «s5»
a = 1
b = np.cos(np.radians(theta0/2))
for k in range(5):          # «agm»
    a, b = (a + b)/2, np.sqrt(a*b)
T_exact = T0/a

# «hd»
print(' L (m)    T0 (s)    T (s)   T_exact (s)')
for j in range(N):
    print(f'{L[j]:6.3f}   {T0[j]:.4f}   {T[j]:.4f}   {T_exact[j]:.4f}')

# 6. «sG»
plt.figure()
plt.plot(t, omega, linewidth=1.2)
plt.xlabel('«gt»')
plt.ylabel('«go»')
plt.title('«g1»')
plt.grid()

# 7. «sA»
if animation:
    fig, ax = plt.subplots()
    lines = ax.plot(np.zeros((2, N)), np.zeros((2, N)), 'o-')
    ax.set_aspect('equal')
    ax.axis([-1.1*Lmax, 1.1*Lmax, -1.1*Lmax, 0.1*Lmax])
    ax.set_xlabel('«gx»')
    ax.set_ylabel('«gy»')
    start = time.perf_counter()

    def frame(i):
        k = int((time.perf_counter() - start) % t[-1]/dt)  # «rp»
        for j in range(N):
            lines[j].set_data([0, L[j]*np.sin(theta[k, j])], [0, -L[j]*np.cos(theta[k, j])])
        ax.set_title(f't = {t[k]:.2f} s')

    anim = FuncAnimation(fig, frame, interval=20, cache_frame_data=False)
plt.show()
`)+CODE.tips(K,3);}
};
