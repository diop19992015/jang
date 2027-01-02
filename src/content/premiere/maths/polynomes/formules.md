## Polynômes

:::formule Degré d’un polynôme
$$
P(x) = a_n x^n + a_{n-1}x^{n-1} + \dots + a_1 x + a_0, \qquad \deg P = n \ \text{si} \ a_n \neq 0
$$
:::

:::formule Opérations
- Degré d’un produit : $\deg(P \times Q) = \deg P + \deg Q$.
- Degré d’une somme : $\deg(P + Q) \leq \max(\deg P, \deg Q)$.
- $P(\alpha) = 0 \iff$ $(x - \alpha)$ divise $P$.
:::

## Trinôme du second degré

:::formule Discriminant
$$
\Delta = b^2 - 4ac
$$

| $\Delta$ | Racines de $ax^2 + bx + c = 0$ | Factorisation |
| --- | --- | --- |
| $\Delta > 0$ | $x_1 = \dfrac{-b - \sqrt{\Delta}}{2a}$, $x_2 = \dfrac{-b + \sqrt{\Delta}}{2a}$ | $a(x-x_1)(x-x_2)$ |
| $\Delta = 0$ | $x_0 = -\dfrac{b}{2a}$ (double) | $a(x - x_0)^2$ |
| $\Delta < 0$ | aucune | irréductible sur $\mathbb{R}$ |
:::

:::formule Forme canonique
$$
ax^2 + bx + c = a\left(x + \frac{b}{2a}\right)^2 - \frac{\Delta}{4a}
$$

Sommet de la parabole : $\left(-\dfrac{b}{2a}\,;\,-\dfrac{\Delta}{4a}\right)$.
:::

:::formule Relations entre racines (formules de Viète)
$$
x_1 + x_2 = -\frac{b}{a} \qquad x_1 x_2 = \frac{c}{a}
$$
:::

:::remarque Signe sans résoudre
Si $a > 0$ et $\Delta < 0$, alors $ax^2+bx+c > 0$ pour tout réel $x$. Si $a < 0$ et $\Delta < 0$, le trinôme est toujours $< 0$.
:::

## Division euclidienne

:::formule Théorème
$$
P = D \times Q + R, \quad \deg R < \deg D \quad (Q \text{ et } R \text{ uniques})
$$
:::

:::formule Reste d’une division par $(x - \alpha)$
$$
P(x) = (x-\alpha)Q(x) + P(\alpha)
$$

Le reste vaut $P(\alpha)$ : c’est le **critère du reste**.
:::

:::formule Divisibilité par un polynôme de degré 2
$(x^2 + px + q)$ divise $P$ si et seulement si le reste est nul, ce qui donne **deux conditions** sur les coefficients (identification).
:::

## Factorisation

| Méthode | Repère | Exemple |
| --- | --- | --- |
| Facteur commun | terme commun à tous les membres | $3x^2 + 6x = 3x(x+2)$ |
| $a^2 - b^2$ | différence de carrés | $x^2 - 9 = (x-3)(x+3)$ |
| $(a \pm b)^2$ | carré parfait | $x^2 - 10x + 25 = (x-5)^2$ |
| Par discriminant | trinôme du 2nd degré | $x^2 - 6x + 5 = (x-1)(x-5)$ |
| Complétion du carré (Sophie Germain) | $x^4 + 4a^4$ | $x^4+4 = (x^2-2x+2)(x^2+2x+2)$ |
| Racine connue | $P(\alpha) = 0$ | division par $(x-\alpha)$ |

## Tableaux de signes

:::formule Règles de remplissage
- Facteur linéaire $(x - \alpha)$ : $-$ avant $\alpha$, $+$ après.
- Facteur $(\alpha - x)$ : $+$ avant $\alpha$, $-$ après.
- Facteur carré $(x - \alpha)^2$ : toujours $\geq 0$ (jamais de changement de signe).
- Facteur $x^2 + a^2$ avec $a \neq 0$ : toujours $> 0$.
- Produit : nombre **impair** de $-$ donne $-$ ; nombre **pair** donne $+$.
:::

:::remarque Bornes de l’inéquation
Le signe $>$ ou $<$ impose des bornes **exclues** (parenthèses $]$ ou $[$) ; le signe $\geq$ ou $\leq$ les inclut (crochets).
:::

:::formule Résolution de $P(x) > 0$
1. Factoriser $P$ complètement.
2. Construire le tableau de signes.
3. Lire la ligne « signe de $P$ » : les intervalles voulus sont ceux où la ligne porte $+$.
:::
