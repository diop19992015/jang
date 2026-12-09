---
titre: Quiz — BAC 2025 Mathématiques (S1, S3)
demo: false
---

## Question

Un athlète choisit le stade A le premier jour avec probabilité $\alpha$, et change de stade le lendemain avec probabilité 0,8. Pour que $A_1$ et $A_2$ aient la même probabilité, il faut :

- [ ] $\alpha = 0,8$, car $P(A_2)$ vaut toujours 0,8
- [x] $\alpha = 0,5$, car $P(A_2) = -0,6\alpha + 0,8$
- [ ] $\alpha = 0,2$, car $P(A_2) = 0,2\alpha + 0,8$
- [ ] $\alpha = 0,4$, car $P(A_2) = 0,2\alpha + 0,8(1-\alpha) = \alpha$ admet $\alpha = 0,4$

> La formule des probabilités totales donne $P(A_2) = 0,2\alpha + 0,8(1-\alpha) = -0,6\alpha + 0,8$. L'égalité $P(A_1) = P(A_2)$ s'écrit $\alpha = -0,6\alpha + 0,8$, soit $1,6\alpha = 0,8$ et $\alpha = 0,5$. Les autres propositions n'ont pas développé correctement $0,8(1-\alpha)$.

## Question

Pour $n \geqslant 3$ athlètes choisissant un stade au hasard, quelle est la probabilité d'avoir exactement un athlète heureux ?

- [ ] $\dfrac{1}{2^{n-1}}$
- [ ] $\dfrac{n}{2^{n}}$
- [x] $\dfrac{n}{2^{n-1}}$
- [ ] $\dfrac{2n}{2^{n}}$ avec $n$ remplacé par $n-1$

> « Exactement un athlète heureux » signifie : un athlète dans un stade et tous les autres dans l'autre, soit deux cas disjoints de probabilité $C_n^1(0,5)^n$ chacun : $p_n = 2n(0,5)^n = \dfrac{n}{2^{n-1}}$. La suite décroît strictement pour $n \geqslant 3$ et tend vers 0.

## Question

Quelle est la condition nécessaire et suffisante pour que les demi-tours $R_1$ et $R_2$ (axes respectifs $(\Delta_1)$ et $(\Delta_2)$) vérifient $R_1 \circ R_2 = R_2 \circ R_1$ ?

- [ ] $(\Delta_1)$ et $(\Delta_2)$ sont parallèles
- [ ] $(\Delta_1)$ et $(\Delta_2)$ sont sécantes quelconques
- [x] $(\Delta_1)$ et $(\Delta_2)$ sont perpendiculaires
- [ ] $(\Delta_1)$ et $(\Delta_2)$ ont même point milieu

> Le corrigé montre que si les droites sont perpendiculaires, les deux composées valent le demi-tour d'axe $(\Delta)$, droite perpendiculaire au plan formé en $O$ ; la réciproque utilise $B = R_1(B)$ pour conclure $(AB) = (\Delta_1) \perp (\Delta_2)$. Parallélisme ou sécance quelconque ne donnent pas la commutativité.

## Question

Pour $\Phi_n(x) = x e^{2^{n-1}/x} - 2^{n-1} - 1$, quelle est l'équation commune à toutes les asymptotes obliques des courbes $\mathcal{C}_n$ ?

- [ ] $y = x - 2^{n-1}$
- [ ] $y = 2^{n-1}x - 1$
- [x] $y = x - 1$
- [ ] $y = x$

> On calcule $\Phi_n(x) - (x - 1) = x\left(e^{2^{n-1}/x} - 1\right) - 2^{n-1}$ ; en posant $t = 2^{n-1}/x$, le premier terme tend vers $2^{n-1}$, qui compense exactement $-2^{n-1}$ : la limite est 0 pour tout $n$. Les autres droites ne compensent pas les termes constants, qui dépendent de $n$.
