---
titre: Sujet type BAC — Équations paramétrées, système et programmation linéaire
difficulte: 3
type: bac
annee: 2023
indices:
  - Pour l'équation avec paramètre $a$, traite $a = 0$ avant $a \neq 0$.
  - Pour le système, élimine $z$ entre deux équations, puis $y$.
  - Pour l'optimisation, trace le domaine et calcule $z$ à chaque sommet.
---

## Énoncé

**Partie A — Équation avec paramètre**

On considère, pour $a \in \mathbb{R}$, l'équation
$$
ax^2 + 2x + 1 = 0.
$$

1. Résoudre l'équation quand $a = 0$.
2. Déterminer le discriminant $\Delta(a)$ quand $a \neq 0$.
3. Résoudre l'équation pour chaque valeur de $a$, en donnant le nombre de solutions en fonction de $a$.

**Partie B — Système à trois inconnues**

On considère le système
$$
(S) : \begin{cases} x + y + z = 6 \\ 2x - y + z = 3 \\ 3x + 2y - z = 7 \end{cases}
$$

4. Résoudre le système $(S)$ par élimination (pivot de Gauss).

**Partie C — Programmation linéaire**

Une entreprise fabrique deux produits $P_1$ et $P_2$. Chaque produit passe par deux machines $M_1$ et $M_2$ :

| | $M_1$ (heures/unité) | $M_2$ (heures/unité) | Bénéfice (k€/unité) |
| --- | --- | --- | --- |
| $P_1$ | 2 | 1 | 3 |
| $P_2$ | 1 | 2 | 2 |

Les temps disponibles sont : $12$ h sur $M_1$ et $8$ h sur $M_2$. L'entreprise doit fabriquer au moins $2$ unités de $P_1$ et au moins $1$ unité de $P_2$.

Soient $x$ le nombre d'unités de $P_1$ et $y$ celui de $P_2$.

5. Traduire le problème sous forme de contraintes et écrire la fonction objectif $z$ (bénéfice total).
6. Déterminer le domaine admissible (les contraintes sont entières, mais on étudie le domaine réel).
7. Calculer le bénéfice maximal et le nombre d'unités correspondantes.

## Solution

**Partie A**

**1.** Si $a = 0$, l'équation devient $2x + 1 = 0$, donc
$$
\boxed{x = -\frac{1}{2}}
$$

*(1 point)*

**2.** Si $a \neq 0$ :
$$
\Delta(a) = 2^2 - 4 \times a \times 1 = 4 - 4a = 4(1 - a).
$$

*(1 point)*

**3.** Cas $a \neq 0$ :

- $a < 1$ : $\Delta > 0$ → deux solutions
$$
x = \frac{-2 \pm \sqrt{4(1 - a)}}{2a} = \frac{-1 \pm \sqrt{1 - a}}{a}
$$
- $a = 1$ : $\Delta = 0$ → une solution double
$$
x = -\frac{b}{2a} = -\frac{2}{2} = -1
$$
- $a > 1$ : $\Delta < 0$ → **aucune solution réelle**.

*Avec $a = 0$ (question 1) :* une solution ($x = -\dfrac{1}{2}$).

*(3 points — 1 point pour chaque bon cas : deux solutions / une solution / aucune)*

**Partie B**

**4.** On élimine $z$ : $(E_2) - (E_1)$ :
$$
(2x - y + z) - (x + y + z) = 3 - 6 \iff x - 2y = -3 \quad (E_4)
$$
$(E_3) + (E_1)$ :
$$
(3x + 2y - z) + (x + y + z) = 7 + 6 \iff 4x + 3y = 13 \quad (E_5)
$$

De $(E_4)$ : $x = 2y - 3$. Dans $(E_5)$ :
$$
4(2y - 3) + 3y = 13 \iff 8y - 12 + 3y = 13 \iff 11y = 25 \iff y = \frac{25}{11}.
$$
$$
x = 2 \times \frac{25}{11} - 3 = \frac{50 - 33}{11} = \frac{17}{11}.
$$
$$
z = 6 - x - y = 6 - \frac{17}{11} - \frac{25}{11} = 6 - \frac{42}{11} = \frac{66 - 42}{11} = \frac{24}{11}.
$$

$$
\boxed{\left(x\,;y\,;z\right) = \left(\frac{17}{11}\,;\frac{25}{11}\,;\frac{24}{11}\right)}
$$

*Vérification dans $(E_2)$ :* $2 \times \dfrac{17}{11} - \dfrac{25}{11} + \dfrac{24}{11} = \dfrac{34 - 25 + 24}{11} = \dfrac{33}{11} = 3$ $ \checkmark$

*(3 points — 1 point pour le pivot, 1 point pour $x$ et $y$, 1 point pour $z$ et la vérification)*

**Partie C**

**5.** Contraintes :
$$
\begin{cases} 2x + y \leq 12 & (M_1) \\ x + 2y \leq 8 & (M_2) \\ x \geq 2 \\ y \geq 1 \end{cases}
\qquad z = 3x + 2y \ \text{(bénéfice, en k€)}
$$

*(1 point)*

**6.** Le domaine admissible est l'intersection des demi-plans : il est borné (convexe). Cherchons les sommets en résolvant les systèmes de frontières :

- $x = 2$ et $y = 1$ : $A(2\,;1)$ (vérif : $2 \times 2 + 1 = 5 \leq 12$ $ \checkmark$, $2 + 2 = 4 \leq 8$ $ \checkmark$)
- $x = 2$ et $x + 2y = 8$ : $2 + 2y = 8 \Rightarrow y = 3$ : $B(2\,;3)$ (vérif : $4 + 3 = 7 \leq 12$ $ \checkmark$)
- $x + 2y = 8$ et $2x + y = 12$ : en multipliant la première par 2 : $2x + 4y = 16$, on soustrait : $3y = 4$, donc $y = \dfrac{4}{3}$ et $x = 8 - \dfrac{8}{3} = \dfrac{16}{3}$ : $C\left(\dfrac{16}{3}\,;\dfrac{4}{3}\right)$ (vérif : $y \geq 1$ $ \checkmark$)
- $2x + y = 12$ et $y = 1$ : $x = \dfrac{11}{2} = 5{,}5$ : $D(5{,}5\,;1)$ (vérif : $5{,}5 + 2 = 7{,}5 \leq 8$ $ \checkmark$)

Sommet manquant : intersection de $y = 1$ et $x = 2$ donnée par $A$. Domaine : quadrilatère $ABCD$ (dans l'ordre : $A(2\,;1) \to D(5{,}5\,;1) \to C(\frac{16}{3}\,;\frac{4}{3}) \to B(2\,;3)$).

*(2 points)*

**7.** Calcul de $z = 3x + 2y$ en chaque sommet :

| Sommet | $z = 3x + 2y$ |
| --- | --- |
| $A(2\,;1)$ | $6 + 2 = 8$ |
| $D(5{,}5\,;1)$ | $16{,}5 + 2 = 18{,}5$ |
| $C\left(\dfrac{16}{3}\,;\dfrac{4}{3}\right)$ | $16 + \dfrac{8}{3} = \dfrac{56}{3} \approx 18{,}67$ |
| $B(2\,;3)$ | $6 + 6 = 12$ |

Le bénéfice maximal est $\dfrac{56}{3} \approx 18{,}67$ k€ au point $C\left(\dfrac{16}{3}\,;\dfrac{4}{3}\right)$.

*En unités entières (contraintes de fabrication réelles) :* les candidats entiers voisins sont $(5\,;1)$ : $z = 17$ ; $(5\,;2)$ : $z = 19$ — mais $5 + 4 = 9 > 8$ : **inadmissible** ; $(4\,;2)$ : $4 + 4 = 8 \leq 8$ $ \checkmark$ et $8 + 2 = 10 \leq 12$ $ \checkmark$ → $z = 12 + 4 = 16$ ; $(3\,;2)$ : $z = 13$ ; $(4\,;1)$ : $z = 14$ ; $(2\,;3)$ : $z = 12$ ; $(5\,;1)$ : $z = 17$ ($2 \times 5 + 1 = 11 \leq 12$ $ \checkmark$, $5 + 2 = 7 \leq 8$ $ \checkmark$).

Le meilleur admissible entier est $(5\,;1)$ avec $z = 17$ k€. *(Si le sujet autorise les valeurs réelles, la réponse est $C$ avec $z = \dfrac{56}{3}$ k€.)*

$$
\boxed{z_{\max} = \frac{56}{3} \text{ k€} \ \text{en } C\left(\frac{16}{3}\,;\frac{4}{3}\right) \quad (\text{ou } 17 \text{ k€ en } (5\,;1) \text{ en entiers})}
$$

*(3 points — 1 point pour les contraintes, 1 point pour les sommets, 1 point pour la conclusion)*

:::methode Ce que le correcteur attend
- Les cas $a = 0$ et $a \neq 0$ **séparés**, puis le classement de $a$ selon le signe de $\Delta(a)$.
- Le pivot de Gauss ou l'élimination **écrit** étape par étape, avec vérification de la solution.
- Les contraintes de programmation linéaire **traduites** avec les unités, le bénéfice écrit comme fonction objectif.
- Le domaine admissible **tracé ou décrit**, les sommets calculés par systèmes, $z$ évalué **à chaque sommet**.
- La conclusion : valeur optimale **ET** coordonnées du point optimal.
:::
