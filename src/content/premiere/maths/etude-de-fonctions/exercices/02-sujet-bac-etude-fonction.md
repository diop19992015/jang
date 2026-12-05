---
titre: Sujet type BAC — Étude complète d’une fonction rationnelle
difficulte: 3
type: bac
annee: 2023
indices:
  - Commence par le domaine, puis les limites aux bornes $x \to 2^-$ et $x \to 2^+$.
  - Division euclidienne : $x^2 + 4 = (x - 2)(x + 2) + 8$, d’où $f(x) = x + 2 + \dfrac{8}{x - 2}$.
  - Pour $f'$, mets au même dénominateur : $f'(x) = \dfrac{(x - 2)^2 - 8}{(x - 2)^2}$ et $\sqrt{8} = 2\sqrt{2}$.
  - Pour la résolution graphique, compare $k$ aux deux valeurs extrêmes $4 \pm 4\sqrt{2}$ obtenues aux points stationnaires.
---

## Énoncé

**Sujet type BAC — session 2023 (barème : 10 points)**

Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{2\}$ par
$$
f(x) = \frac{x^2 + 4}{x - 2}.
$$

**Partie A — Domaine, limites et asymptotes (3 points)**

1. (1,5 pt) Déterminer $\lim_{x \to 2^-} f(x)$ et $\lim_{x \to 2^+} f(x)$.
2. (1,5 pt) Déterminer les asymptotes verticale et oblique de la courbe $\mathcal{C}_f$, en justifiant l’oblique par une division euclidienne.

**Partie B — Dérivée et variations (4 points)**

3. (2,5 pts) Calculer $f'(x)$, déterminer son signe, puis dresser le tableau de variations complet de $f$ (avec les limites aux bornes du domaine et aux infinis).
4. (1,5 pts) Déterminer les extremums locaux de $f$ et leurs valeurs exactes.

**Partie C — Symétries et résolution graphique (3 points)**

5. (1,5 pt) Montrer que la courbe $\mathcal{C}_f$ n’admet aucune symétrie par rapport à l’axe des ordonnées ni par rapport à l’origine.
6. (1,5 pt) Déterminer, selon la valeur du réel $k$, le nombre de solutions de l’équation $f(x) = k$.

## Solution

**Partie A**

**1.** Le numérateur en $x = 2$ vaut $2^2 + 4 = 8 \neq 0$ : le point $x = 2$ est un pôle. Le dénominateur $x - 2$ est négatif à gauche de $2$ et positif à droite, donc
$$
\lim_{x \to 2^-} f(x) = -\infty \qquad \text{et} \qquad \lim_{x \to 2^+} f(x) = +\infty,
$$
car le numérateur reste positif (il vaut $\approx 8$ au voisinage de $2$).

**2.** Ces limites étant infinies, $x = 2$ est une **asymptote verticale**.

Division euclidienne de $x^2 + 4$ par $x - 2$ :
$$
x^2 + 4 = (x - 2)(x + 2) + 8,
$$
(car $(x - 2)(x + 2) = x^2 - 4$, donc $x^2 + 4 = (x - 2)(x + 2) + 8$.) Ainsi
$$
f(x) = x + 2 + \frac{8}{x - 2}.
$$

Comme $\dfrac{8}{x - 2} \to 0$ quand $x \to \pm\infty$ :
$$
\lim_{x \to +\infty} \big[f(x) - (x + 2)\big] = 0 \qquad \text{et} \qquad
\lim_{x \to -\infty} \big[f(x) - (x + 2)\big] = 0.
$$

Donc $y = x + 2$ est une **asymptote oblique** aux deux infinis (et il n’y a pas d’asymptote horizontale, car $f(x) \to +\infty$ quand $x \to +\infty$ et $f(x) \to -\infty$ quand $x \to -\infty$).

**Partie B**

**3.** À partir de la forme développée $f(x) = x + 2 + 8(x - 2)^{-1}$ :
$$
f'(x) = 1 - \frac{8}{(x - 2)^2} = \frac{(x - 2)^2 - 8}{(x - 2)^2}.
$$

Le numérateur $(x - 2)^2 - 8$ s’annule pour $(x - 2)^2 = 8$, soit $x - 2 = \pm 2\sqrt{2}$, c’est-à-dire
$$
x = 2 - 2\sqrt{2} \quad \text{ou} \quad x = 2 + 2\sqrt{2}.
$$

Le numérateur est un parabole en $x$ (coefficient dominant positif) : il est positif **en dehors** des racines et négatif entre elles. Le dénominateur $(x - 2)^2$ est toujours strictement positif. Donc :

- $f'(x) > 0$ sur $]-\infty\,;\,2 - 2\sqrt{2}[$ et sur $]2 + 2\sqrt{2}\,;\,+\infty[$ ;
- $f'(x) < 0$ sur $]2 - 2\sqrt{2}\,;\,2[$ et sur $]2\,;\,2 + 2\sqrt{2}[$.

Limites aux infinis : $f(x) = x + 2 + \dfrac{8}{x - 2}$, le terme dominant est $x$, donc $\lim_{x \to -\infty} f(x) = -\infty$ et $\lim_{x \to +\infty} f(x) = +\infty$.

Tableau de variations :

| $x$ | $-\infty$ | | $2 - 2\sqrt{2}$ | | $2$ | | $2 + 2\sqrt{2}$ | | $+\infty$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $f'(x)$ | | $+$ | $0$ | $-$ | / | $-$ | $0$ | $+$ | |
| $f(x)$ | $-\infty$ | $\nearrow$ | $4 - 4\sqrt{2}$ | $\searrow$ | / | $\searrow$ | $4 + 4\sqrt{2}$ | $\nearrow$ | $+\infty$ |

**4.** Calcul des valeurs :

- En $x = 2 - 2\sqrt{2}$, $f'$ passe de $+$ à $-$ : **maximum local**.
$$
f(2 - 2\sqrt{2}) = \frac{(2 - 2\sqrt{2})^2 + 4}{-2\sqrt{2}} = \frac{12 - 8\sqrt{2}}{-2\sqrt{2}} = 4 - 4\sqrt{2}.
$$
(Vérification plus rapide avec $f(x) = x + 2 + \dfrac{8}{x - 2}$ : $(2 - 2\sqrt{2}) + 2 + \dfrac{8}{-2\sqrt{2}} = 4 - 2\sqrt{2} - 2\sqrt{2} = 4 - 4\sqrt{2} \approx -1{,}66$.)

- En $x = 2 + 2\sqrt{2}$, $f'$ passe de $-$ à $+$ : **minimum local**.
$$
f(2 + 2\sqrt{2}) = (2 + 2\sqrt{2}) + 2 + \frac{8}{2\sqrt{2}} = 4 + 2\sqrt{2} + 2\sqrt{2} = 4 + 4\sqrt{2} \approx 9{,}66.
$$

**Partie C**

**5.** Le domaine $D_f = \mathbb{R} \setminus \{2\}$ n’est **pas symétrique** par rapport à $0$ : par exemple $-2 \in D_f$ mais $2 \notin D_f$. Une fonction paire ou impaire exige $D_f = -D_f$. Donc $f$ n’est ni paire ni impaire : $\mathcal{C}_f$ n’admet ni symétrie par rapport à l’axe des ordonnées, ni symétrie par rapport à l’origine.

(Aucune autre symétrie simple non plus : la courbe n’est pas invariant par rapport à une droite $x = a$ ni par rapport à un centre $(a\,;\,b)$, ce que confirme le tracé : deux branches dissemblables de part et d’autre de $x = 2$.)

**6.** D’après le tableau de variations :

- Sur la branche de gauche $]-\infty\,;\,2[$, $f$ parcourt $]-\infty\,;\,4 - 4\sqrt{2}]$ (montée puis descente vers $-\infty$) ;
- sur la branche de droite $]2\,;\,+\infty[$, $f$ parcourt $[4 + 4\sqrt{2}\,;\,+\infty[$ (descente puis montée vers $+\infty$).

Donc :

| Valeur de $k$ | Nombre de solutions |
| --- | --- |
| $k < 4 - 4\sqrt{2}$ | $2$ (sur la branche de gauche) |
| $k = 4 - 4\sqrt{2}$ | $1$ (maximum local) |
| $4 - 4\sqrt{2} < k < 4 + 4\sqrt{2}$ | $0$ |
| $k = 4 + 4\sqrt{2}$ | $1$ (minimum local) |
| $k > 4 + 4\sqrt{2}$ | $2$ (sur la branche de droite) |

:::methode Ce que le correcteur attend
- Le domaine rappelé, les deux limites en $2$ avec le signe du bon côté.
- La division euclidienne écrite, puis l’asymptote oblique justifiée par une limite de la différence.
- $f'$ ramené à un seul dénominateur, les racines $2 \pm 2\sqrt{2}$ exactes, le signe et le tableau complet (limites comprises, « / » en $2$).
- Les valeurs extrêmes en forme exacte ($4 \pm 4\sqrt{2}$) et le classement complet des solutions de $f(x) = k$.
:::

:::erreur Erreurs qui coûtent des points
1. Tableau de variations sans limites aux infinis ni mention du domaine : moitié des points perdus.
2. Oublier la racine négative $2 - 2\sqrt{2}$ : un seul extremum au lieu de deux.
3. Classement de $f(x) = k$ incomplet : les deux cas d’égalité ($k = 4 \pm 4\sqrt{2}$) doivent être traités.
4. Conclure une symétrie sans vérifier la symétrie du domaine.
:::
