---
titre: Sujet type BAC — Probabilités et exploitation commerciale (d'après BAC 2025)
difficulte: 3
type: bac
annee: 2025
indices:
  - « Au moins un échec » est le complément de « aucun échec » : 1 - p^n.
  - Après avoir pris le logarithme, n divise par un nombre négatif : le sens de l'inégalité change.
  - Ne vends que les sacs conformes, et pense à arrondir le nombre de sacs défectueux.
---

## Énoncé

**Sujet type BAC — Exercice 2 (6 points).**

Une unité de conditionnement de **Saint-Louis** emballe des sacs de mil que l'on ne peut pas discerner en les touchant. On sait que **4 sacs sur 100** sont mal fermés. Le responsable met tous les sacs conditionnés dans un conteneur et vérifie les sacs un par un, en remettant chaque sac dans le conteneur après vérification.

1. Déterminer le nombre $n$ de sacs à conditionner pour que la probabilité d'obtenir au moins un sac mal fermé soit supérieure ou égale à **0,95**. Les résultats seront donnés à $10^{-1}$ par excès. — **3 pts**
2. Chaque sac **non mal fermé** est vendu **1 500 FCFA**. Le conditionnement de ces $n$ sacs coûte **96 000 FCFA** à l'unité. Combien de sacs mal fermés peut-on attendre parmi les $n$ sacs, et quel sera le chiffre d'affaires ? — **1,5 pt**
3. L'unité tirera-t-elle profit de cette production ? Justifier. — **1,5 pt**

## Solution

**1. Nombre $n$ de sacs.**

L'épreuve est de Bernoulli : chaque tirage (avec remise) donne deux issues — sac mal fermé (échec, probabilité $q$) ou sac conforme (succès, probabilité $p$).

$$
q = \frac{4}{100} = \frac{1}{25} \qquad \text{et} \qquad p = 1 - q = \frac{96}{100} = \frac{24}{25}
$$

Soit $A$ l'événement « obtenir au moins un sac mal fermé parmi les $n$ sacs ». Son complément est « les $n$ sacs sont tous conformes » :

$$
p(\overline{A}) = p^{n} = \left(\frac{24}{25}\right)^{n}
$$

$$
p(A) = 1 - \left(\frac{24}{25}\right)^{n}
$$

La condition demandée $p(A) \geqslant 0{,}95$ s'écrit :

$$
1 - \left(\frac{24}{25}\right)^{n} \geqslant 0{,}95 \;\Longleftrightarrow\; \left(\frac{24}{25}\right)^{n} \leqslant 0{,}05
$$

$$
\Longleftrightarrow\; n \ln \frac{24}{25} \leqslant \ln 0{,}05
$$

Or $\ln \dfrac{24}{25} < 0$ : en divisant par ce nombre **négatif**, le sens de l'inégalité change.

$$
n \geqslant \frac{\ln 0{,}05}{\ln \dfrac{24}{25}} = \frac{-2{,}9957}{-0{,}0408} \simeq 73{,}4
$$

Le nombre $n$ devant être entier, on prend le plus petit entier supérieur :

$$
\boxed{n = 74 \text{ sacs}}
$$

*Vérification :* $\left(\dfrac{24}{25}\right)^{73} \simeq 0{,}0508 > 0{,}05$ et $\left(\dfrac{24}{25}\right)^{74} \simeq 0{,}0486 \leqslant 0{,}05$ ✓

**2. Sacs mal fermés et chiffre d'affaires.**

On peut attendre :

$$
N_{\text{défectueux}} = 74 \times \frac{4}{100} = 2{,}96 \simeq \boxed{3 \text{ sacs mal fermés}}
$$

Les sacs vendables sont donc $74 - 3 = 71$, et le chiffre d'affaires est :

$$
CA = 71 \times 1\,500 = \boxed{106\,500 \text{ FCFA}}
$$

**3. Profit de l'unité.**

$$
\text{Profit} = CA - \text{coût de production} = 106\,500 - 96\,000 = \boxed{10\,500 \text{ FCFA}}
$$

Le profit étant strictement positif, **l'unité tirera profit de cette production**. Ce résultat reste valable pour une production supérieure à 74 sacs, car le coût de production évolue alors proportionnellement au nombre de sacs vendus.
