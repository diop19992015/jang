---
titre: Quiz — P9. Étude du dipôle (R, C)
demo: false
---

## Question

Quelle est l’expression de la constante de temps d’un circuit R-C ?

- [ ] $\tau = R/C$
- [x] $\tau = R \times C$
- [ ] $\tau = C/R$
- [ ] $\tau = \sqrt{RC}$

> $\tau = RC$ : en ohms fois farads, on obtient bien des secondes ($\Omega \cdot \text{F} = \text{s}$). La vérification dimensionnelle évite de se tromper.

## Question

Que vaut la tension aux bornes d’un condensateur après une constante de temps pendant sa charge ?

- [ ] Zéro
- [ ] La tension finale exactement
- [x] 63 % de la tension finale
- [ ] 50 % de la tension finale

> $u_C(\tau) = \mathcal{E}(1 - e^{-1}) = 0{,}63\,\mathcal{E}$ : après $\tau$, le condensateur a chargé 63 % de sa valeur finale ; après $3\tau$, 95 %.

## Question

Pendant la décharge d’un condensateur, comment évolue le courant ?

- [ ] Il reste constant
- [x] Il décroît exponentiellement, en sens inverse du sens de charge
- [ ] Il augmente exponentiellement
- [ ] Il est nul dès le début

> $i(t) = -(U_0/R)e^{-t/\tau}$ : le sens s’inverse (le condensateur restitue son énergie) et l’intensité décroît exponentiellement vers zéro.

## Question

Un condensateur de 10 $\mu$F est associé à une résistance de 200 k$\Omega$. Quelle est la constante de temps ?

- [ ] 0,002 s
- [x] 2 s
- [ ] 0,2 s
- [ ] 200 s

> $\tau = RC = 200 \times 10^{3} \times 10 \times 10^{-6} = 2$ s. Le régime permanent est atteint après environ 10 s.
