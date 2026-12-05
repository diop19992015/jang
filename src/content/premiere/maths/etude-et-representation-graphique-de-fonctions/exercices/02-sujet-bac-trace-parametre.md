---
titre: Sujet type BAC — Étude, tracé et résolution graphique avec paramètre
difficulte: 3
type: bac
annee: 2023
indices:
  - Écris $f(x) = x + \dfrac{4}{x}$ : le terme $x$ donne l’asymptote oblique, le terme $\dfrac{4}{x}$ les limites en $0$.
  - $f'(x) = 1 - \dfrac{4}{x^2} = \dfrac{(x - 2)(x + 2)}{x^2}$ : les racines sont $-2$ et $2$.
  - Décris le range (les valeurs prises) de chaque branche avant de classer les solutions selon $a$.
  - Les cas d’égalité $a = -4$ et $a = 4$ correspondent à des tangences : une solution chacun.
---

## Énoncé

**Sujet type BAC — session 2023 (barème : 10 points)**

Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{0\}$ par
$$
f(x) = \frac{x^2 + 4}{x} = x + \frac{4}{x}.
$$

**Partie A — Étude (4 points)**

1. (1,5 pt) Donner le domaine de $f$ et calculer $\lim_{x \to 0^-} f(x)$, $\lim_{x \to 0^+} f(x)$, $\lim_{x \to -\infty} f(x)$, $\lim_{x \to +\infty} f(x)$.
2. (1 pt) Déterminer les asymptotes verticale et oblique de la courbe $\mathcal{C}_f$.
3. (1,5 pt) Calculer $f'(x)$ sous la forme d’un quotient, puis déterminer son signe sur le domaine de $f$.

**Partie B — Variations et tracé (3 points)**

4. (2 pts) Dresser le tableau de variations complet de $f$ et donner les extremums locaux avec leurs valeurs exactes.
5. (1 pt) Décrire la représentation graphique de $\mathcal{C}_f$ : asymptotes, points remarquables et forme des branches.

**Partie C — Résolution graphique avec paramètre (3 points)**

6. (2,5 pts) Déterminer, selon la valeur du réel $a$, le nombre de solutions de l’équation $f(x) = a$.
7. (0,5 pt) Combien de solutions l’équation $f(x) = 5$ admet-elle ? Justifier brièvement.

## Solution

**Partie A**

**1.** Le dénominateur ne s’annule qu’en $0$ : $D_f = \mathbb{R} \setminus \{0\}$, qui est symétrique par rapport à $0$.

Près de $0$, le terme $\dfrac{4}{x}$ domine :
$$
\lim_{x \to 0^-} f(x) = -\infty \qquad \text{et} \qquad \lim_{x \to 0^+} f(x) = +\infty,
$$
car $\dfrac{4}{x} \to -\infty$ à gauche de $0$ et $+\infty$ à droite.

Aux infinis, le terme dominant est $x$ (et $\dfrac{4}{x} \to 0$) :
$$
\lim_{x \to -\infty} f(x) = -\infty \qquad \text{et} \qquad \lim_{x \to +\infty} f(x) = +\infty.
$$

**2.** Les limites en $0$ étant infinies, $x = 0$ est une **asymptote verticale**.

De plus $f(x) - x = \dfrac{4}{x} \to 0$ quand $x \to \pm\infty$, donc $y = x$ est une **asymptote oblique** aux deux infinis. Il n’y a pas d’asymptote horizontale.

**3.** Sous forme $f(x) = x + 4x^{-1}$ :
$$
f'(x) = 1 - \frac{4}{x^2} = \frac{x^2 - 4}{x^2} = \frac{(x - 2)(x + 2)}{x^2}.
$$

Le dénominateur $x^2$ est strictement positif sur $D_f$ ; le numérateur $(x - 2)(x + 2)$ est positif en dehors de ses racines et négatif entre elles. Donc :
- $f'(x) > 0$ sur $]-\infty\,;\,-2[$ et sur $]2\,;\,+\infty[$ ;
- $f'(x) < 0$ sur $]-2\,;\,0[$ et sur $]0\,;\,2[$.

**Partie B**

**4.** Tableau de variations :

| $x$ | $-\infty$ | | $-2$ | | $0$ | | $2$ | | $+\infty$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $f'(x)$ | | $+$ | $0$ | $-$ | / | $-$ | $0$ | $+$ | |
| $f(x)$ | $-\infty$ | $\nearrow$ | $-4$ | $\searrow$ | $-$ | $\searrow$ | $4$ | $\nearrow$ | $+\infty$ |

Valeurs : $f(-2) = -2 + \dfrac{4}{-2} = -2 - 2 = -4$ et $f(2) = 2 + \dfrac{4}{2} = 2 + 2 = 4$.

- En $x = -2$, $f'$ passe de $+$ à $-$ : **maximum local** de valeur $-4$.
- En $x = 2$, $f'$ passe de $-$ à $+$ : **minimum local** de valeur $4$.

(Les bornes $-\infty$, $0$ (coupure) et $+\infty$ figurent avec les limites correspondantes.)

**5.** Description du tracé :

- Asymptotes en trait **pointillé** : la verticale $x = 0$ (axe des ordonnées) et l’oblique $y = x$.
- Points remarquables : $(-2\,;\,-4)$ (maximum) et $(2\,;\,4)$ (minimum). Pas de zéro : $x^2 + 4 > 0$ toujours, la courbe ne coupe jamais l’axe des abscisses.
- **Branche gauche** ($x < 0$) : monte de $-\infty$ (quand $x \to -\infty$, en suivant $y = x$ par en dessous) jusqu’au sommet $(-2\,;\,-4)$, puis redescend vers $-\infty$ en suivant l’asymptote $x = 0$ (vers le bas).
- **Branche droite** ($x > 0$) : descend de $+\infty$ (le long de $x = 0$, par le haut) jusqu’au sommet $(2\,;\,4)$, puis remonte vers $+\infty$ en suivant $y = x$ (au-dessus).
- Les deux branches sont symétriques par rapport à l’origine ($f$ est impaire : $f(-x) = -f(x)$).

**Partie C**

**6.** Chaque branche est monotone et décrit un ensemble continu de valeurs :
- branche gauche : de $-\infty$ jusqu’au maximum $-4$, puis redescend vers $-\infty$ → elle prend les valeurs de $]-\infty\,;\,-4]$ ;
- branche droite : de $+\infty$ jusqu’au minimum $4$, puis remonte vers $+\infty$ → elle prend les valeurs de $[4\,;\,+\infty[$.

Dès lors, le nombre de solutions de $f(x) = a$ est le nombre de branches contenant la valeur $a$ :

| Valeur de $a$ | Nombre de solutions |
| --- | --- |
| $a < -4$ | $2$ (deux sur la branche gauche) |
| $a = -4$ | $1$ (tangence en $x = -2$) |
| $-4 < a < 4$ | $0$ |
| $a = 4$ | $1$ (tangence en $x = 2$) |
| $a > 4$ | $2$ (deux sur la branche droite) |

**7.** Comme $5 > 4$, le cas $a > 4$ s’applique : l’équation $f(x) = 5$ admet **deux solutions**.

Vérification : $x + \dfrac{4}{x} = 5 \iff x^2 - 5x + 4 = 0$ (multiplie par $x \neq 0$), $\Delta = 25 - 16 = 9 > 0$ : deux solutions $x = \dfrac{5 \pm 3}{2}$, soit $x = 4$ et $x = 1$, toutes deux dans le domaine ✓ ($f(4) = 4 + 1 = 5$ et $f(1) = 1 + 4 = 5$).

:::methode Ce que le correcteur attend
- Le domaine, les quatre limites avec les bons sens, et l’asymptote oblique justifiée par $f(x) - x \to 0$.
- $f'$ sous forme d’un quotient factorisé, le signe sur les **quatre** intervalles, le tableau complet avec la coupure en $0$.
- Les extremums en valeurs exactes, et une description de tracé mentionnant asymptotes pointillées, points remarquables et comportement de chaque branche.
- Le classement complet en cinq cas, avec les deux tangences explicitées.
:::

:::erreur Erreurs qui coûtent des points
1. Classer les solutions sans traiter $a = -4$ et $a = 4$ : le cas de tangence est souvent un demi-point.
2. Écrire « $f$ est croissante sur $D_f$ » alors que $f'$ change de signe et que le domaine est coupé en $0$.
3. Tracer une branche qui traverse l’axe des ordonnées (asymptote verticale).
4. Oublier de dire que la courbe ne coupe pas l’axe des abscisses ($x^2 + 4$ n’a pas de racine réelle).
:::
