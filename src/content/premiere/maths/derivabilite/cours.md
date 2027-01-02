---
titre: Dérivabilité
accroche: Nombre dérivé et tangente · Fonction dérivée · Dérivée d’une somme, d’un produit, d’un quotient
series: L1a, L1b, L'1, L2, LA, STEG
ordre: 5
duree: 45
demo: false
objectifs:
  - Nombre dérivé et tangente
  - Fonction dérivée
  - Dérivée d’une somme, d’un produit, d’un quotient
---

:::remarque À quoi ça sert au BAC ?
La dérivabilité est l’entrée en matière de l’analyse pour la série L : le nombre dérivé se calcule avec la définition (exercice type « montrer que $f$ est dérivable en $a$ »), la tangente se demande souvent en début de sujet, et les règles d’opération (somme, produit, quotient) sont le b.a.-ba pour aborder l’étude de fonction et l’optimisation. C’est un chapitre de points « sûrs » : la définition et les règles se rédigent selon un modèle rigide que le correcteur attend.
:::

## Nombre dérivé par la définition

:::formule Taux d’accroissement et nombre dérivé
Pour $f$ définie sur un intervalle contenant $a$, et $h \neq 0$ :
$$
\tau(h) = \frac{f(a + h) - f(a)}{h}
$$

$f$ est **dérivable en $a$** si $\tau(h)$ admet une limite finie quand $h \to 0$ ; cette limite est notée $f'(a)$ :
$$
f'(a) = \lim_{h \to 0} \frac{f(a + h) - f(a)}{h}
$$
:::

:::methode Calculer $f'(a)$ avec la définition
1. Écrire $f(a + h)$ en développant (carré, cube…).
2. Calculer $f(a + h) - f(a)$ et **factoriser** $h$.
3. Simplifier par $h$ (licite car $h \neq 0$).
4. Faire tendre $h$ vers $0$.
:::

:::exemple $f(x) = x^2$ en $a = 3$
$$
\frac{f(3 + h) - f(3)}{h} = \frac{(3 + h)^2 - 9}{h} = \frac{9 + 6h + h^2 - 9}{h} = \frac{6h + h^2}{h} = 6 + h.
$$
Quand $h \to 0$, ce quotient tend vers $6$ : $f$ est dérivable en $3$ et $f'(3) = 6$.
:::

:::exemple $f(x) = \dfrac{1}{x}$ en $a \neq 0$
$$
\frac{\dfrac{1}{a + h} - \dfrac{1}{a}}{h} = \frac{a - (a + h)}{h\,a(a + h)} = \frac{-h}{h\,a(a + h)} = \frac{-1}{a(a + h)}.
$$
Quand $h \to 0$ : $f'(a) = -\dfrac{1}{a^2}$.
:::

:::erreur Les erreurs qui coûtent des points
1. Diviser par $h$ sans **factoriser** au préalable (on annule un facteur, on ne « coupe » pas une somme).
2. Écrire $f'(a) = \lim_{h \to a}$ : c’est $h \to 0$ (on écrit $a + h$).
3. Annoncer « dérivable » sans calculer la limite, ou donner la limite sans conclure.
:::

:::remarque Dérivable implique continue
Si $f$ est dérivable en $a$, alors $f$ est continue en $a$. La réciproque est fausse : $x \mapsto |x|$ est continue en $0$ mais pas dérivable ($f'(0)$ n’existe pas : les taux d’accroissement latéraux valent $-1$ et $+1$).
:::

## Interprétation géométrique : la tangente

:::formule Équation de la tangente
Si $f$ est dérivable en $a$, la tangente à la courbe $\mathcal{C}_f$ au point $A(a\,;\,f(a))$ a pour équation
$$
y = f'(a)(x - a) + f(a)
$$

C’est la droite passant par $A$ de coefficient directeur $f'(a)$.
:::

:::methode Écrire une tangente en 3 lignes
1. $f(a) = \dots$ (calcul de l’ordonnée du point).
2. $f'(a) = \dots$ (dérivée, puis valeur).
3. $y = f'(a)(x - a) + f(a)$, puis **développer** et simplifier.
:::

:::erreur Ne pas écrire $y = f'(a)x + f(a)$
La tangente ne passe pas forcément par l’origine : le terme $-f'(a)a$ est indispensable. Exemple : $f(x) = x^2$ en $a = 1$ donne $y = 2(x - 1) + 1 = 2x - 1$, pas $2x + 1$.
:::

## La fonction dérivée

:::definition Fonction dérivée
Si $f$ est dérivable sur un intervalle $I$, la **fonction dérivée** $f'$ associe à chaque $x \in I$ le nombre $f'(x)$.

Pour une fonction polynôme, on dérive **terme à terme** :
$$
(x^n)' = n x^{n - 1} \qquad (k)' = 0 \qquad (k\,u)' = k\,u'
$$
:::

:::exemple Dérivée d’un polynôme
$$
f(x) = 4x^5 - 3x^2 + 7x - 9 \ \Rightarrow \ f'(x) = 20x^4 - 6x + 7.
$$
:::

:::formule Dérivées usuelles de base
| $f(x)$ | $f'(x)$ |
| --- | --- |
| $k$ | $0$ |
| $x^n$ ($n \in \mathbb{N}^*$) | $n x^{n-1}$ |
| $\dfrac{1}{x}$ | $-\dfrac{1}{x^2}$ |
| $\dfrac{1}{x^n}$ | $-\dfrac{n}{x^{n+1}}$ |
:::

## Dérivée d’une somme, d’un produit, d’un quotient

:::formule Somme et multiple
Soient $u$ et $v$ dérivables sur $I$, et $k$ un réel :
$$
(u + v)' = u' + v' \qquad (k\,u)' = k\,u' \qquad (u - v)' = u' - v'
$$

La dérivée est **linéaire** : on dérive chaque terme séparément.
:::

:::formule Produit
$$
(uv)' = u'v + uv'
$$

La dérivée d’un produit **n’est pas** le produit des dérivées.
:::

:::formule Quotient
$$
\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}, \qquad \text{pour } v(x) \neq 0
$$

Cas particulier ($u=1$) : $\left(\dfrac{1}{v}\right)' = -\dfrac{v'}{v^2}$.
:::

:::methode Les trois formules à savoir par cœur
- **Somme** : dériver chaque terme.
- **Produit** : $u'v + uv'$ (« dérive le premier fois le second, plus le premier fois la dérivée du second »).
- **Quotient** : $\dfrac{u'v - uv'}{v^2}$ (dénominateur au carré, numérateur dans le même ordre que la formule).
:::

:::exemple Dérivée d’un produit
Soit $f(x) = x^2(3x + 1)$. Prenons $u(x) = x^2$ et $v(x) = 3x + 1$ :
$$
f'(x) = u'v + uv' = 2x(3x + 1) + x^2 \times 3 = 6x^2 + 2x + 3x^2 = 9x^2 + 2x.
$$
:::

:::exemple Dérivée d’un quotient
$$
f(x) = \frac{x + 1}{x - 2} \ \Rightarrow \ f'(x) = \frac{1 \cdot (x - 2) - (x + 1) \cdot 1}{(x - 2)^2} = \frac{x - 2 - x - 1}{(x - 2)^2} = \frac{-3}{(x - 2)^2}.
$$
$f'(x) < 0$ pour tout $x \neq 2$ : $f$ est strictement décroissante sur $]-\infty\,;\,2[$ et sur $]2\,;\,+\infty[$ (le lien entre signe de la dérivée et variations est étudié dans le chapitre suivant).
:::

:::erreur Erreurs classiques sur les opérations
1. $(uv)' = u'v'$ : **faux**.
2. $\left(\dfrac{u}{v}\right)' = \dfrac{u'}{v'}$ : **faux**.
3. Inverser l’ordre au numérateur du quotient : c’est $u'v - uv'$, et le dénominateur est $v^2$.
4. Oublier de développer et simplifier après le calcul (le résultat attendu est souvent plus simple).
:::

:::remarque Stratégie : développer avant de dériver
Avant d’appliquer le quotient, il est parfois plus simple de développer : $\dfrac{x^2 + 3x}{x} = x + 3$ pour $x \neq 0$, dont la dérivée vaut $1$. Moins de formule = moins d’erreurs.
:::

## Premières applications

:::formule Tangente et signe
- $f'(a) > 0$ : la tangente en $a$ monte ($f$ croît au voisinage de $a$) ;
- $f'(a) < 0$ : elle descend ;
- $f'(a) = 0$ : tangente horizontale (candidat à un extremum).
:::

:::exemple Nombre dérivé et géométrie
$f(x) = x^2$ en $a = 2$ : $f'(2) = 4$. La tangente en $(2\,;\,4)$ a pour équation $y = 4(x - 2) + 4 = 4x - 4$.

Interprétation : au voisinage de $x = 2$, $f(x) \approx 4 + 4(x - 2)$ : la tangente sert d’**approximation locale** de la courbe.
:::

## Ce qu’il faut retenir

- $f'(a) = \lim_{h \to 0} \dfrac{f(a + h) - f(a)}{h}$ : développer, factoriser $h$, simplifier, tendre vers $0$.
- Dérivable en $a$ $\Rightarrow$ continue en $a$ (réciproque fausse : $|x|$ en $0$).
- Tangente en $a$ : $y = f'(a)(x - a) + f(a)$, **développée**.
- $(u + v)' = u' + v'$ ; $(k\,u)' = k\,u'$ ; $(uv)' = u'v + uv'$ ; $\left(\dfrac{u}{v}\right)' = \dfrac{u'v - uv'}{v^2}$.
- $(x^n)' = nx^{n-1}$, $\left(\dfrac{1}{x}\right)' = -\dfrac{1}{x^2}$ : ces trois formules reviennent partout.
- Toujours préciser le domaine avant de dériver (un quotient suppose $v \neq 0$).
