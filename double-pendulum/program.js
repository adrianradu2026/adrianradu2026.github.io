// MATLAB and Python programs offered by the double pendulum app, filled in with the parameters set on the page (see ../code.js).
const PROGRAM={
file:{en:'double_pendulum',ro:'pendul_dublu',es:'pendulo_doble'},
text:{
en:{title:'The double pendulum and chaos',meth:'Lagrange equations solved with the 4th-order Runge-Kutta method',L:'lengths (m)',m:'masses (kg)',th:'initial angles from the vertical (degrees)',om:'initial angular velocities (degrees/s)',del:'the twin starts with theta1 larger by delta (degrees)',tf:'duration (s)',dt:'time step (s)',
 s2:'Equations of motion',fe:'equations of motion, at the end of the program',st:'state s: rows theta1, theta2, omega1, omega2; column 1 = pendulum, column 2 = twin',acc:'angular accelerations, from the Lagrange equations',en:'total energy (J)',s3:'Time evolution',al:'all states: quantity, pendulum, moment',s4:'Results',dist:'distance between the twins',err:'largest energy error',
 g1:'Angles',g2:'Distance between the twins',gd:'d (degrees)',pen:'pendulum',twin:'twin',far:'Chaos: after a while (sooner at high energies) the motion depends on the time step and on rounding errors.',
 t1:'halve dt: the motion is the same at first, then it becomes completely different',t2:'reduce delta 10 times: the twins separate only a little later',t3:'choose small angles (10 degrees): the motion is regular and the twins stay close'},
ro:{title:'Pendulul dublu si haosul',meth:'Ecuatiile Lagrange, rezolvate cu metoda Runge-Kutta de ordinul 4',L:'lungimile (m)',m:'masele (kg)',th:'unghiurile initiale fata de verticala (grade)',om:'vitezele unghiulare initiale (grade/s)',del:'geamanul porneste cu theta1 mai mare cu delta (grade)',tf:'durata (s)',dt:'pasul de timp (s)',
 s2:'Ecuatiile de miscare',fe:'ecuatiile de miscare, la sfarsitul programului',st:'starea s: liniile theta1, theta2, omega1, omega2; coloana 1 = pendulul, coloana 2 = geamanul',acc:'acceleratiile unghiulare, din ecuatiile Lagrange',en:'energia totala (J)',s3:'Evolutia in timp',al:'toate starile: marimea, pendulul, momentul',s4:'Rezultate',dist:'distanta dintre gemeni',err:'eroarea maxima a energiei',
 g1:'Unghiurile',g2:'Distanța dintre gemeni',gd:'d (grade)',pen:'pendulul',twin:'geamănul',far:'Haos: dupa un timp (mai scurt la energii mari) miscarea depinde de pasul de timp si de erorile de rotunjire.',
 t1:'injumatateste dt: miscarea este la inceput aceeasi, apoi devine complet diferita',t2:'micsoreaza delta de 10 ori: gemenii se despart doar putin mai tarziu',t3:'alege unghiuri mici (10 grade): miscarea este regulata, iar gemenii raman apropiati'},
es:{title:'El pendulo doble y el caos',meth:'Ecuaciones de Lagrange, resueltas con el metodo de Runge-Kutta de orden 4',L:'longitudes (m)',m:'masas (kg)',th:'angulos iniciales respecto a la vertical (grados)',om:'velocidades angulares iniciales (grados/s)',del:'el gemelo empieza con theta1 mayor en delta (grados)',tf:'duracion (s)',dt:'paso de tiempo (s)',
 s2:'Ecuaciones de movimiento',fe:'ecuaciones de movimiento, al final del programa',st:'estado s: filas theta1, theta2, omega1, omega2; columna 1 = pendulo, columna 2 = gemelo',acc:'aceleraciones angulares, de las ecuaciones de Lagrange',en:'energia total (J)',s3:'Evolucion temporal',al:'todos los estados: magnitud, pendulo, instante',s4:'Resultados',dist:'distancia entre los gemelos',err:'error maximo de la energia',
 g1:'Ángulos',g2:'Distancia entre los gemelos',gd:'d (grados)',pen:'péndulo',twin:'gemelo',far:'Caos: al cabo de un tiempo (antes a energias altas) el movimiento depende del paso de tiempo y del redondeo.',
 t1:'reduce dt a la mitad: el movimiento es igual al principio y despues completamente distinto',t2:'reduce delta 10 veces: los gemelos se separan solo un poco mas tarde',t3:'elige angulos pequenos (10 grados): el movimiento es regular y los gemelos siguen cerca'}},

make(p,matlab,X){
  const K=matlab?'%':'#',[a,b]=p.at5,z=(s,n=28)=>s.padEnd(n),d=180/Math.PI;
  return CODE.head(K,X.url,['    «meth»'],[`t = 5 s: theta1 = ${(a[0]*d).toFixed(2)}, theta2 = ${(a[1]*d).toFixed(2)} «deg»`,`t = 5 s: «dist» = ${(Math.hypot(b[0]-a[0],b[1]-a[1])*d).toExponential(1).replace(/([+-])(\d)$/,'$10$2')} «deg»`]).replace(/«deg»/g,'deg')+K+' «far»\n'+(matlab?`
clear; close all; clc

%% 1. «sP»
g = 9.80665;                % «g»
${z(`L1 = ${p.L1};`)}% «L»
L2 = ${p.L2};
${z(`m1 = ${p.m1};`)}% «m»
m2 = ${p.m2};
${z(`theta1 = ${p.a1};`)}% «th»
theta2 = ${p.a2};
${z(`omega1 = ${p.w1};`)}% «om»
omega2 = ${p.w2};
${z(`delta = ${p.del};`)}% «del»
t_final = 20;               % «tf»
${z(`dt = ${p.dt};`)}% «dt»
animation = 1;              % «ani»

%% 2. «s3»
% «st»
f = @(s) motion(s, g, L1, L2, m1, m2);  % «fe»
M = round(t_final/dt);
t = (0:M)*dt;
s = [theta1, theta1 + delta; theta2, theta2; omega1, omega1; omega2, omega2]*pi/180;
S = zeros(4, 2, M+1);       % «al»
S(:,:,1) = s;
for k = 1:M
    k1 = f(s);
    k2 = f(s + dt/2*k1);
    k3 = f(s + dt/2*k2);
    k4 = f(s + dt*k3);
    s = s + dt/6*(k1 + 2*k2 + 2*k3 + k4);
    S(:,:,k+1) = s;
end

%% 3. «s4»
A = squeeze(S(:,1,:));      % «pen_»
B = squeeze(S(:,2,:));      % «twin_»
d = sqrt((B(1,:) - A(1,:)).^2 + (B(2,:) - A(2,:)).^2)*180/pi;
% «en»
E = (m1 + m2)/2*L1^2*A(3,:).^2 + m2/2*L2^2*A(4,:).^2 + m2*L1*L2*A(3,:).*A(4,:).*cos(A(2,:) - A(1,:)) ...
  - (m1 + m2)*g*L1*cos(A(1,:)) - m2*g*L2*cos(A(2,:));
k = round(5/dt) + 1;
fprintf('t = 5 s: theta1 = %.2f, theta2 = %.2f deg\\n', A(1,k)*180/pi, A(2,k)*180/pi)
fprintf('t = 5 s: «dist» = %.1e deg\\n', d(k))
fprintf('«err»: %.1e J\\n', max(abs(E - E(1))))

%% 4. «sG»
figure
plot(t, A(1:2,:)*180/pi, 'LineWidth', 1.2)
hold on
plot(t, B(1:2,:)*180/pi, '--')
xlabel('«gt»')
ylabel('theta (deg)')
title('«g1»')
legend('theta1', 'theta2', 'theta1, «twin»', 'theta2, «twin»', 'Location', 'eastoutside')
grid on

figure
semilogy(t, d)
xlabel('«gt»')
ylabel('«gd»')
title('«g2»')
grid on

%% 5. «sA»
if animation
    figure
    h = plot(0, 0, 'o-', 0, 0, 'o--', 'LineWidth', 1.5);
    axis equal
    axis(1.1*(L1 + L2)*[-1 1 -1 1])
    xlabel('«gx»')
    ylabel('«gy»')
    legend('«pen»', '«twin»', 'Location', 'eastoutside')
    txt = title('');
    tic
    while toc < t(end) && all(ishandle(h))
        k = min(round(toc/dt), M) + 1;  % «rt»
        for j = 1:2
            th = S(1:2,j,k);
            x1 = L1*sin(th(1));
            y1 = -L1*cos(th(1));
            set(h(j), 'XData', [0, x1, x1 + L2*sin(th(2))], 'YData', [0, y1, y1 - L2*cos(th(2))])
        end
        set(txt, 'String', sprintf('t = %.2f s', t(k)))
        drawnow
    end
end

${CODE.tips('%',3).trim()}

%% 6. «s2»
function ds = motion(s, g, L1, L2, m1, m2)
th1 = s(1,:);
th2 = s(2,:);
w1 = s(3,:);
w2 = s(4,:);
si = sin(th2 - th1);
co = cos(th2 - th1);
den = m1 + m2*si.^2;
% «acc»
a1 = (m2*L1*w1.^2.*si.*co + m2*L2*w2.^2.*si + m2*g*sin(th2).*co - (m1 + m2)*g*sin(th1))./(L1*den);
a2 = (-m2*L2*w2.^2.*si.*co - (m1 + m2)*L1*w1.^2.*si + (m1 + m2)*g*(sin(th1).*co - sin(th2)))./(L2*den);
ds = [w1; w2; a1; a2];
end
`:`
import time
import numpy as np
import matplotlib.pyplot as plt
from matplotlib.animation import FuncAnimation

# 1. «sP»
g = 9.80665                 # «g»
${z(`L1 = ${p.L1}`)}# «L»
L2 = ${p.L2}
${z(`m1 = ${p.m1}`)}# «m»
m2 = ${p.m2}
${z(`theta1 = ${p.a1}`)}# «th»
theta2 = ${p.a2}
${z(`omega1 = ${p.w1}`)}# «om»
omega2 = ${p.w2}
${z(`delta = ${p.del}`)}# «del»
t_final = 20                # «tf»
${z(`dt = ${p.dt}`)}# «dt»
animation = 1               # «ani»

# 2. «s2»
# «st»
def f(s):
    th1, th2, w1, w2 = s
    si = np.sin(th2 - th1)
    co = np.cos(th2 - th1)
    den = m1 + m2*si**2
    # «acc»
    a1 = (m2*L1*w1**2*si*co + m2*L2*w2**2*si + m2*g*np.sin(th2)*co - (m1 + m2)*g*np.sin(th1))/(L1*den)
    a2 = (-m2*L2*w2**2*si*co - (m1 + m2)*L1*w1**2*si + (m1 + m2)*g*(np.sin(th1)*co - np.sin(th2)))/(L2*den)
    return np.array([w1, w2, a1, a2])

# 3. «s3»
M = round(t_final/dt)
t = np.arange(M+1)*dt
s = np.radians([[theta1, theta1 + delta], [theta2, theta2], [omega1, omega1], [omega2, omega2]])
S = np.zeros((4, 2, M+1))   # «al»
S[:, :, 0] = s
for k in range(M):
    k1 = f(s)
    k2 = f(s + dt/2*k1)
    k3 = f(s + dt/2*k2)
    k4 = f(s + dt*k3)
    s = s + dt/6*(k1 + 2*k2 + 2*k3 + k4)
    S[:, :, k+1] = s

# 4. «s4»
A = S[:, 0]                 # «pen_»
B = S[:, 1]                 # «twin_»
d = np.degrees(np.hypot(B[0] - A[0], B[1] - A[1]))
# «en»
E = ((m1 + m2)/2*L1**2*A[2]**2 + m2/2*L2**2*A[3]**2 + m2*L1*L2*A[2]*A[3]*np.cos(A[1] - A[0])
     - (m1 + m2)*g*L1*np.cos(A[0]) - m2*g*L2*np.cos(A[1]))
k = round(5/dt)
print(f't = 5 s: theta1 = {np.degrees(A[0, k]):.2f}, theta2 = {np.degrees(A[1, k]):.2f} deg')
print(f't = 5 s: «dist» = {d[k]:.1e} deg')
print(f'«err»: {np.max(abs(E - E[0])):.1e} J')

# 5. «sG»
plt.figure()
plt.plot(t, np.degrees(A[0]), 'C0', label='theta1')
plt.plot(t, np.degrees(A[1]), 'C1', label='theta2')
plt.plot(t, np.degrees(B[0]), 'C0--', label='theta1, «twin»')
plt.plot(t, np.degrees(B[1]), 'C1--', label='theta2, «twin»')
plt.xlabel('«gt»')
plt.ylabel('theta (deg)')
plt.title('«g1»')
plt.legend()
plt.grid()

plt.figure()
plt.semilogy(t, d)
plt.xlabel('«gt»')
plt.ylabel('«gd»')
plt.title('«g2»')
plt.grid()

# 6. «sA»
if animation:
    fig, ax = plt.subplots()
    lines = ax.plot([], [], 'C0o-', [], [], 'C1o--')
    ax.set_aspect('equal')
    ax.axis(1.1*(L1 + L2)*np.array([-1, 1, -1, 1]))
    ax.set_xlabel('«gx»')
    ax.set_ylabel('«gy»')
    ax.legend(lines, ['«pen»', '«twin»'], loc='upper right')
    start = time.perf_counter()

    def frame(i):
        k = int((time.perf_counter() - start) % t[-1]/dt)  # «rp»
        for j in range(2):
            th1, th2 = S[:2, j, k]
            x1 = L1*np.sin(th1)
            y1 = -L1*np.cos(th1)
            lines[j].set_data([0, x1, x1 + L2*np.sin(th2)], [0, y1, y1 - L2*np.cos(th2)])
        ax.set_title(f't = {t[k]:.2f} s')

    anim = FuncAnimation(fig, frame, interval=20, cache_frame_data=False)
plt.show()
`)+(matlab?'':CODE.tips(K,3));}
};
for(const t of Object.values(PROGRAM.text)){t.pen_=CODE.plain(t.pen);t.twin_=CODE.plain(t.twin);}
