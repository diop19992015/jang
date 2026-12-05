## Équations du second degré

:::formule Discriminant et racines
$$
\Delta = b^2 - 4ac
$$

$$
\Delta > 0 \Rightarrow x_{1,2} = \frac{-b \pm \sqrt{\Delta}}{2a} \qquad \Delta = 0 \Rightarrow x_0 = -\frac{b}{2a} \qquad \Delta < 0 \Rightarrow \text{aucune solution réelle}
$$
:::

:::formule Rien d'autre
$$
x_1 + x_2 = -\frac{b}{a} \qquad x_1 \, x_2 = \frac{c}{a}
$$

Somme et produit des racines (relations de Viète) — utiles pour factoriser sans calculer les racines.
:::

:::formule Signe de $ax^2 + bx + c$
Si $\Delta > 0$ :
| | $a > 0$ | $a < 0$ |
| --- | --- | --- |
| entre les racines | $-$ | $+$ |
| en dehors des racines | $+$ | $-$ |

Si $\Delta = 0$ : le trinôme a le signe de $a$ (nul en $x_0$). Si $\Delta < 0$ : il a le signe de $a$ partout.
:::

:::remarque Formes « second degré » cachées
- $\dfrac{a}{x} + bx = c$ (multiplier par $x \neq 0$) ;
- $x^2 = |t|$ ou équations réciproques : $ax^2 + bx + a = 0$ (changer $x \to 1/x$) ;
- $u^2$ avec $u$ une autre expression : résoudre d'abord pour $u$.
:::

## Équations irrationnelles et paramétrées

:::formule Protocole irrationnelle
$$
\text{isoler un radical} \ \to \ \text{condition (radicand} \geq 0) \ \to \ \text{élever au carré} \ \to \ \text{résoudre} \ \to \ \text{vérifier}
$$
:::

:::formule Équation avec paramètre $a$
Pour $ax^2 + bx + c = 0$ :
- $a = 0$ : équation du premier degré (à traiter **toujours**) ;
- $a \neq 0$ : $\Delta(b^2 - 4ac)$ et solutions en fonction de $a$.

Classer les valeurs de $a$ selon le signe de $\Delta(a)$.
:::

## Systèmes linéaires

:::formule Pivot de Gauss
1. Échelonner (formes escalier) ;
2. éliminer l'inconnue pivot par combinaisons linéaires ;
3. remonter (substitution inverse) ;
4. conclure : **unique** / **impossible** ($0 = 1$) / **infinité**.
:::

:::formule Système $2 \times 2$ par combinaison
$$
\begin{cases} a_1 x + b_1 y = c_1 \\ a_2 x + b_2 y = c_2 \end{cases}
\quad \text{Chercher } \lambda \text{ tel que } \lambda a_1 + a_2 = 0 \text{ (ou } b\text{) pour éliminer une inconnue.}
$$

Condition d'unicité : $\dfrac{a_1}{a_2} \neq \dfrac{b_1}{b_2}$.
:::

## Programmation linéaire

:::formule Problème type
$$
z = ax + by \ \to \ \max \text{ ou } \min \quad \text{sous} \quad \begin{cases} \alpha x + \beta y \leq \gamma \\ x \geq 0, \ y \geq 0 \end{cases}
$$

Le maximum et le minimum sont **atteints à des sommets** du domaine admissible.
:::

:::formule Méthode graphique
1. Tracer chaque frontière (demi-plan testé avec un point) ;
2. intersection = domaine admissible (polygone convexe) ;
3. calculer $z$ en **chaque sommet** ;
4. max/min + coordonnées du point optimal.
:::

:::remarque Erreurs de méthode
- Oublier $x \geq 0$, $y \geq 0$ quand la situation physique l'impose ;
- donner la valeur optimale sans les **coordonnées** ;
- chercher l'optimum à l'intérieur du domaine (jamais : c'est un sommet).
:::
