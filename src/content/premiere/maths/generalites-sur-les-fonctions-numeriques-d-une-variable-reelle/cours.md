---
titre: Généralités sur les fonctions numériques d’une variable réelle
accroche: Fonctions associées · Éléments de symétrie, parité, périodicité · Sens de variation d’une composée
series: S2, S4, S5
ordre: 35
duree: 45
demo: false
objectifs:
  - Fonctions associées
  - Éléments de symétrie, parité, périodicité
  - Sens de variation d’une composée
---

:::remarque À quoi ça sert au BAC ?
Ce chapitre outille l'étude des fonctions : connaître les fonctions associées ($|x|$, $x^2$, $\sqrt{x}$, $1/x$), reconnaître parité et périodicité (utiles pour les équations trigonométriques et les tableaux de variations) et maîtriser la règle de sens de variation d'une composée (un classique de démonstration : « $f \circ g$ est croissante car… »). Ces questions valent 1 à 3 points et reviennent dans presque toutes les études de fonctions.

:::

## Fonctions associées

:::formule Les fonctions de base
| Fonction | Domaine | Rôle |
| --- | --- | --- |
| $x^2$ | $\mathbb{R}$ | carré (toujours $\geq 0$) |
| $|x|$ | $\mathbb{R}$ | valeur absolue ($\geq 0$) |
| $\sqrt{x}$ | $[0\,;+\infty[$ | racine carrée |
| $\dfrac{1}{x}$ | $\mathbb{R} \setminus \{0\}$ | inverse |
| $e^x$, $\ln x$ | $\mathbb{R}$ / $]0\,;+\infty[$ | exponentielle / logarithme |
:::

:::remarque Formules utiles
$$
|x| = \sqrt{x^2} \qquad |x|^2 = x^2 \qquad \frac{1}{1/x} = x \ (x \neq 0) \qquad \sqrt{x^2} = |x|
$$

Le **module** permet de « dégager » le signe : $|x| = x$ si $x \geq 0$, $-x$ si $x < 0$.
:::

## Symétries : parité et périodicité

:::formule Parité
$f$ est **paire** : $\forall x \in D, \ f(-x) = f(x)$ (symétrie par rapport à l'axe des ordonnées).

$f$ est **impaire** : $\forall x \in D, \ f(-x) = -f(x)$ (symétrie par rapport à l'origine).

*Condition sur le domaine :* $D$ doit être **symétrique** par rapport à $0$.
:::

:::formule Périodicité
$f$ est **périodique** de période $T \neq 0$ :
$$
\forall x \in D, \ x + T \in D \ \text{et} \ f(x + T) = f(x)
$$

Si $T$ est une période, alors $-T$, $2T$, $\dots$ le sont aussi : on retient la **plus petite période positive**.
:::

:::methode Tester la parité
1. Vérifier que le domaine est symétrique (sinon : ni paire ni impaire) ;
2. calculer $f(-x)$ ;
3. comparer à $f(x)$ et à $-f(x)$ ;
4. conclure (ni l'un ni l'autre : « ni paire ni impaire » est une réponse possible).

*Exemple :* $f(x) = x^2 + 1$ : domaine $\mathbb{R}$ symétrique, $f(-x) = x^2 + 1 = f(x)$ : **paire**.
*Exemple :* $f(x) = \dfrac{1}{x}$ : domaine $\mathbb{R}^*$ symétrique, $f(-x) = -\dfrac{1}{x} = -f(x)$ : **impaire**.
:::

:::methode Tester la périodicité
1. chercher un $T$ tel que $f(x + T) = f(x)$ **pour tout $x$** (pas seulement un point) ;
2. si $f$ est paire et $f(x + T) = f(x)$, alors $f(x - T) = f(x)$ aussi : les périodes viennent par $\pm$.

*Exemple :* $\cos(x + 2\pi) = \cos x$ pour tout $x$ : $2\pi$ est une période ; c'est la **plus petite période positive**.
:::

:::erreur Erreurs classiques
1. Tester $f(-x) = f(x)$ sur un domaine **asymétrique** (ex. $\ln x$ : la parité n'a pas de sens).
2. « $f(0) = 0$ donc $f$ est impaire » : une seule valeur ne prouve rien.
3. Donner $f(x + T) = f(x)$ en un point seulement pour conclure la périodicité.
4. Oublier que si $T$ est une période, alors $nT$ l'est aussi : préciser la **plus petite période**.
:::

## Sens de variation d'une composée

:::formule Règle de dérivation de la composée (rappel terminale)
$$
(f \circ g)' = (f' \circ g) \times g'
$$
:::

:::methode Sens de variation de $f \circ g$ (tableau)
1. Déterminer le sens de $g$ sur l'intervalle ;
2. déterminer le sens de $f$ sur **l'image de $g$** ;
3. appliquer la règle : **$+$ et $+$ donnent $+$ ; $+$ et $-$ donnent $-$** (comme un produit de signes) ;
4. remplir le tableau de variation de $f \circ g$.

| $g$ | $f$ sur $g(I)$ | $f \circ g$ |
| --- | --- | --- |
| croissante | croissante | **croissante** ($+ \times +$) |
| croissante | décroissante | **décroissante** ($+ \times -$) |
| décroissante | croissante | **décroissante** ($- \times +$) |
| décroissante | décroissante | **croissante** ($- \times -$) |
:::

:::exemple Application
$h(x) = (2x + 1)^2$ sur $\mathbb{R}$ : $g(x) = 2x + 1$ croissante, $f(u) = u^2$ décroissante sur $]-\infty\,;0]$ et croissante sur $[0\,;+\infty[$.

- $x \leq -\dfrac{1}{2}$ ($g$ décroissante vers les négatifs, $u \leq 0$) : $f$ décroissante sur $]-\infty\,;0]$ → $- \times - = +$ : $h$ **croissante** ;
- $x \geq -\dfrac{1}{2}$ : $+ \times + = +$ : $h$ **croissante**.

Cohérent : $h(x) = 4x^2 + 4x + 1$, parabole tournée vers le haut, axe $x = -\dfrac{1}{2}$ : décroissante puis croissante… *attention* : pour $x \leq -1/2$, $u = 2x+1 \leq 0$ et $f(u) = u^2$ est **décroissante** sur $u \leq 0$ ; $g$ décroissante → $- \times -$ ? Non : $g$ est **croissante** ($2x + 1$). Refaisons proprement : $g$ croissante partout. Pour $u \leq 0$ ($x \leq -1/2$) : $f$ décroissante → $+ \times -$ = **décroissante**. Pour $u \geq 0$ : $f$ croissante → $+$ : **croissante**. Donc $h$ décroissante sur $]-\infty\,;-\frac{1}{2}]$ puis croissante : cohérent avec la parabole $ \checkmark$
:::

:::piege Pièges
- L'image de $g$ doit être **précisée** : le sens de $f$ dépend de l'intervalle où il s'applique !
- Ne pas confondre : « $g$ croissante » + « $f$ décroissante » → $f \circ g$ **décroissante**.
- Dans une démonstration, écrire les hypothèses : « $g$ croissante sur $I$ et $f$ croissante sur $g(I)$ ».
:::

## Ce qu'il faut retenir

- Fonctions associées : $x^2$, $|x|$, $\sqrt{x}$, $1/x$, $e^x$, $\ln x$ — domaines et formules ($\sqrt{x^2} = |x|$).
- Parité : $f(-x) = f(x)$ (paire) / $-f(x)$ (impaire) ; **domaine symétrique** exigé.
- Périodicité : $f(x + T) = f(x)$ pour **tout** $x$ ; retenir la plus petite période positive.
- Sens de variation d'une composée : règle des signes ($+ \times + = +$, $+ \times - = -$), en précisant l'image de $g$.
- Le tableau de variation combine toujours ces règles : c'est l'outil de synthèse du chapitre.
