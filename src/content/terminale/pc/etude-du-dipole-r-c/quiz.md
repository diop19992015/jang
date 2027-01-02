---
titre: Quiz — P9. Étude du dipôle (R, C)
demo: false
---

## Question

Quelle est l’expression de la constante de temps d’un circuit R-C ?

- [ ] $\tau = R/C$
- [ ] $\tau = C/R$
- [x] $\tau = R \times C$
- [ ] $\tau = \sqrt{RC}$

> $\tau = RC$ : en ohms fois farads, on obtient bien des secondes ($\Omega \cdot \text{F} = \text{s}$). La vérification dimensionnelle évite de se tromper.

## Question

Que vaut la tension aux bornes d’un condensateur après une constante de temps pendant sa charge ?

- [x] 63 % de la tension finale
- [ ] Zéro
- [ ] La tension finale exactement
- [ ] 50 % de la tension finale

> $u_C(\tau) = \mathcal{E}(1 - e^{-1}) = 0{,}63\,\mathcal{E}$ : après $\tau$, le condensateur a chargé 63 % de sa valeur finale ; après $3\tau$, 95 %.

## Question

Pendant la décharge d’un condensateur, comment évolue le courant ?

- [x] Il décroît exponentiellement, en sens inverse du sens de charge
- [ ] Il reste constant
- [ ] Il augmente exponentiellement
- [ ] Il est nul dès le début

> $i(t) = -(U_0/R)e^{-t/\tau}$ : le sens s’inverse (le condensateur restitue son énergie) et l’intensité décroît exponentiellement vers zéro.

## Question

Un condensateur de 10 $\mu$F est associé à une résistance de 200 k$\Omega$. Quelle est la constante de temps ?

- [ ] 0,002 s
- [ ] 0,2 s
- [x] 2 s
- [ ] 200 s

> $\tau = RC = 200 \times 10^{3} \times 10 \times 10^{-6} = 2$ s. Le régime permanent est atteint après environ 10 s.

## Question

Quelle charge porte un condensateur de $10\ \mu\mathrm{F}$ soumis à une tension de $12\ \mathrm{V}$ ?

- [ ] $120\ \mathrm{C}$
- [x] $1{,}2 \times 10^{-4}\ \mathrm{C}$
- [ ] $1{,}2\ \mathrm{C}$
- [ ] $8{,}3 \times 10^{-7}\ \mathrm{C}$

> $q = C\,u = 10 \times 10^{-6} \times 12$.

## Question

Quelle énergie est stockée dans ce condensateur ?

- [ ] $1{,}2 \times 10^{-4}\ \mathrm{J}$
- [x] $7{,}2 \times 10^{-4}\ \mathrm{J}$
- [ ] $1{,}44 \times 10^{-3}\ \mathrm{J}$
- [ ] $72\ \mathrm{J}$

> $W = \frac{1}{2}C u^2 = 0{,}5 \times 10^{-5} \times 144$.

## Question

Quelle est la constante de temps d'un circuit avec $R = 1\ \mathrm{k\Omega}$ et $C = 100\ \mu\mathrm{F}$ ?

- [ ] $0{,}01\ \mathrm{s}$
- [x] $0{,}1\ \mathrm{s}$
- [ ] $1\ \mathrm{s}$
- [ ] $100\ \mathrm{s}$

> $\tau = RC = 10^{3} \times 10^{-4}$.

## Question

Au bout de combien de temps considère-t-on qu'un condensateur est pratiquement chargé ?

- [ ] $\tau$
- [ ] $2\tau$
- [x] $5\tau$
- [ ] $100\tau$

> À $5\tau$, la tension atteint plus de $99\,\%$ de sa valeur finale.

## Question

Avec $\mathcal{E} = 12\ \mathrm{V}$ et $R = 1\ \mathrm{k\Omega}$, quelle est l'intensité du courant au tout début de la charge ?

- [ ] $0$
- [x] $12\ \mathrm{mA}$
- [ ] $12\ \mathrm{A}$
- [ ] $1{,}2\ \mathrm{mA}$

> Au départ, $u_C = 0$ : $i = \mathcal{E} / R$.

## Question

Que vaut le courant à la fin de la charge ?

- [ ] $\mathcal{E} / R$
- [x] Pratiquement zéro
- [ ] Il devient infini
- [ ] Il change de signe

> Le condensateur chargé se comporte comme un interrupteur ouvert en régime permanent.

## Question

Comment détermine-t-on graphiquement $\tau$ sur la courbe de charge $u_C(t)$ ?

- [ ] À l'instant où $u_C = 0$
- [x] Par l'abscisse du point où la tangente à l'origine coupe l'asymptote $u_C = \mathcal{E}$, ou à $u_C = 0{,}63\,\mathcal{E}$
- [ ] À l'instant où $u_C = \mathcal{E}$ exactement
- [ ] Par la pente de l'asymptote

> Les deux méthodes donnent la même valeur.

## Question

Quelle relation lie l'intensité du courant et la tension du condensateur ?

- [ ] $i = C\,u_C$
- [x] $i = C\,\dfrac{du_C}{dt}$
- [ ] $i = u_C / C$
- [ ] $i = R\,C$

> Elle découle de $i = dq/dt$ et de $q = C\,u_C$.

## Question

Que se passe-t-il si l'on double la résistance du circuit ?

- [ ] La charge est deux fois plus rapide
- [x] La charge est deux fois plus lente
- [ ] La tension finale double
- [ ] Rien ne change

> $\tau$ est proportionnelle à $R$.

## Question

Pourquoi la tension aux bornes d'un condensateur ne peut-elle pas varier brusquement ?

- [ ] Parce que le condensateur est isolant
- [x] Parce que cela demanderait un transfert instantané de charge, donc un courant infini
- [ ] Parce que la résistance l'interdit
- [ ] Parce que le générateur est faible

> La tension $u_C$ est une fonction continue du temps.

## Question

Que vaut la tension pendant la décharge au bout d'une constante de temps ?

- [ ] $0{,}63\,U_0$
- [x] Environ $0{,}37\,U_0$
- [ ] $U_0 / 2$ exactement
- [ ] $0$

> $e^{-1} \approx 0{,}37$.

## Question

Quelle application utilise la décharge rapide d'un condensateur ?

- [ ] Un fer à repasser
- [x] Le flash d'un appareil photo
- [ ] Une boussole
- [ ] Un thermomètre

> Le condensateur libère son énergie en un temps très court.

## Question

Quelle est l'équation différentielle vérifiée par $u_C$ pendant la charge sous une tension constante $\mathcal{E}$ ?

- [ ] $RC\,\dfrac{du_C}{dt} - u_C = \mathcal{E}$
- [x] $RC\,\dfrac{du_C}{dt} + u_C = \mathcal{E}$
- [ ] $\dfrac{du_C}{dt} + RC\,u_C = \mathcal{E}$
- [ ] $R\,\dfrac{du_C}{dt} + C\,u_C = 0$

> La loi d'additivité des tensions donne $Ri + u_C = \mathcal{E}$ avec $i = C\,du_C/dt$.

## Question

Comment se comporte un condensateur chargé en régime permanent, sous une tension constante ?

- [ ] Comme un fil (court-circuit)
- [x] Comme un interrupteur ouvert : aucun courant ne le traverse
- [ ] Comme une résistance de $1\ \Omega$
- [ ] Comme un générateur de courant constant

> $u_C$ est constante, donc $i = C\,du_C/dt = 0$.

## Question

Pendant la charge, quelle est l'expression de la tension $u_R$ aux bornes de la résistance ?

- [ ] $u_R = \mathcal{E}\left(1 - e^{-t/\tau}\right)$
- [x] $u_R = \mathcal{E}\,e^{-t/\tau}$
- [ ] $u_R = \mathcal{E}$
- [ ] $u_R = 0$

> $u_R = Ri = \mathcal{E} - u_C = \mathcal{E}\,e^{-t/\tau}$ : elle décroît de $\mathcal{E}$ à 0.

## Question

Un condensateur de $2\ \mu\mathrm{F}$ est chargé sous $100\ \mathrm{V}$. On le décharge : à quel instant sa tension vaut-elle $37\ \mathrm{V}$, si $R = 50\ \mathrm{k\Omega}$ ?

- [ ] $1\ \mathrm{s}$
- [x] $0{,}1\ \mathrm{s}$
- [ ] $0{,}01\ \mathrm{s}$
- [ ] $10\ \mathrm{s}$

> $37\ \mathrm{V} = 0{,}37\,U_0$ : c'est l'instant $t = \tau = RC = 5 \times 10^4 \times 2 \times 10^{-6} = 0{,}1\ \mathrm{s}$.
