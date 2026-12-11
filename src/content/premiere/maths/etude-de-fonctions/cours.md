---
titre: Étude de fonctions
accroche: Asymptotes et symétries · Fonctions polynômes, rationnelles, irrationnelles, trigonométriques
series: S1, S3, STIDD
ordre: 33
duree: 45
demo: false
objectifs:
  - Asymptotes et symétries
  - Fonctions polynômes, rationnelles, irrationnelles, trigonométriques
---

:::remarque À quoi ça sert au BAC ?
L’étude complète d’une fonction est le sujet d’analyse du BAC (S1, S3) : on vous demande le domaine, les asymptotes, les limites aux bornes, le tableau de variations, les symétries et le tracé. Les questions « donner les asymptotes » et « montrer que la courbe admet une symétrie » reviennent presque chaque année et sont indépendantes les unes des autres : bien maîtriser ces deux notions, c’est décrocher des points même quand la fin de l’exercice bloque.
:::

## Asymptotes

:::formule Asymptote verticale
La droite d’équation $x = a$ est une **asymptote verticale** de $\mathcal{C}_f$ si
$$
\lim_{x \to a^-} f(x) = \pm\infty \qquad \text{ou} \qquad \lim_{x \to a^+} f(x) = \pm\infty .
$$

Pour une fonction rationnelle, ce sont les valeurs qui annulent le **dénominateur** sans annuler le numérateur.
:::

:::formule Asymptote horizontale
La droite $y = L$ est une **asymptote horizontale** si
$$
\lim_{x \to +\infty} f(x) = L \quad \text{et/ou} \quad \lim_{x \to -\infty} f(x) = L.
$$

Pour une fonction rationnelle de degré du numérateur $\leq$ degré du dénominateur, c’est le **rapport des coefficients dominants**.
:::

:::formule Asymptote oblique
La droite $y = \alpha x + \beta$ est une **asymptote oblique** si
$$
\lim_{x \to +\infty} \big[ f(x) - (\alpha x + \beta) \big] = 0
\qquad (\text{idem en } -\infty).
$$

Pour une fonction rationnelle dont le numérateur est de degré **strictement supérieur** d’une unité, on obtient $\alpha$ et $\beta$ par la **division euclidienne** : $f(x) = \alpha x + \beta + \dfrac{r(x)}{q(x)}$ avec $\dfrac{r}{q} \to 0$.
:::

:::exemple Asymptotes de $g(x) = \dfrac{x^2 + 1}{x - 3}$
Division euclidienne : $x^2 + 1 = (x - 3)(x + 3) + 10$, donc
$$
g(x) = x + 3 + \frac{10}{x - 3}.
$$

- $x = 3$ annule le dénominateur et $10 \neq 0$ : **asymptote verticale** $x = 3$.
- $\dfrac{10}{x - 3} \to 0$ quand $x \to \pm\infty$ : **asymptote oblique** $y = x + 3$ (pas d’asymptote horizontale).
- Limites : $\lim_{x \to 3^-} g = -\infty$, $\lim_{x \to 3^+} g = +\infty$, $\lim_{x \to -\infty} g = -\infty$, $\lim_{x \to +\infty} g = +\infty$.
:::

:::remarque Trou ou asymptote ?
Si un facteur s’annule **en même temps** au numérateur et au dénominateur, il y a **trou** (pas d’asymptote verticale) : $f(x) = \dfrac{x^2 - 4}{x - 2} = x + 2$ pour $x \neq 2$ — la courbe est la droite $y = x + 2$ **privée du point** $(2\,;\,4)$.
:::

:::erreur Trois erreurs classiques sur les asymptotes
1. Oublier de préciser le sens : « $x \to +\infty$ » et « $x \to -\infty$ » peuvent donner deux asymptotes différentes.
2. Confondre asymptote verticale et point d’exclusion simple : si la limite est **finie**, ce n’est pas une asymptote.
3. Affirmer que la courbe touche son asymptote : elle s’en approche indéfiniment (sauf pour un trou).
:::

## Symétries

:::formule Parité
- $f$ est **paire** si $f(-x) = f(x)$ pour tout $x$ : la courbe est **symétrique par rapport à l’axe des ordonnées**.
- $f$ est **impaire** si $f(-x) = -f(x)$ pour tout $x$ : la courbe est **symétrique par rapport à l’origine**.
:::

:::formule Autres symétries
- Symétrie par rapport à la droite $x = a$ : $f(2a - x) = f(x)$.
- Symétrie centrale par rapport au point $(a\,;\,b)$ : $f(2a - x) = 2b - f(x)$.
:::

:::exemple Vérifier la parité de $f(x) = \dfrac{x}{1 + x^2}$
Le domaine $\mathbb{R}$ est symétrique par rapport à $0$, et
$$
f(-x) = \frac{-x}{1 + (-x)^2} = \frac{-x}{1 + x^2} = -f(x).
$$
Donc $f$ est **impaire** : sa courbe est symétrique par rapport à l’origine.
:::

:::erreur Attention au domaine
La parité n’a de sens que si le domaine est **symétrique** : $f(x) = \sqrt{x}$ n’est ni paire ni impaire, car $-x$ n’est pas dans $D_f$ dès que $x > 0$. Toujours vérifier $D_f = -D_f$ avant de conclure.
:::

## Les quatre familles de fonctions

:::formule Fonctions polynômes
- Domaine : $\mathbb{R}$, continue et dérivable partout.
- Limites aux infinis : dominée par le terme **le plus haut degré** : $\lim_{x \to \pm\infty} a_n x^n = \pm\infty$ selon le signe de $a_n$ et la parité de $n$.
- Asymptote : aucune (sauf constantes) ; une droite seulement si le degré vaut $1$ (la fonction **est** une droite).
- Symétrie : paire si seulement les puissances paires, impaire si seulement les puissances impaires.
:::

:::formule Fonctions rationnelles
$$
f(x) = \frac{p(x)}{q(x)}, \qquad D_f = \{x \in \mathbb{R} \mid q(x) \neq 0\}
$$
- **Asymptotes verticales** : racines simples de $q$ qui n’annulent pas $p$.
- **Asymptotes horizontales ou obliques** : division euclidienne de $p$ par $q$.
- **Trous** : racines communes à $p$ et $q$ (à simplifier avant l’étude).
- **Variations** : $f'(x) = \dfrac{p'q - pq'}{q^2}$, signe du numérateur.
:::

:::formule Fonctions irrationnelles
Exemple : $f(x) = \sqrt{u(x)}$ avec $D_f = \{x \mid u(x) \geq 0\}$.
- Le domaine n’est **pas** de la forme $]a\,;\,b[$ ouvert partout : borne(s) **incluses**.
- $\lim_{x \to a^+} \sqrt{x - a} = 0$ : la courbe **rencontre** la borne, pas d’asymptote verticale.
- Dérivée : $\left(\sqrt{u}\right)' = \dfrac{u'}{2\sqrt{u}}$ sur le domaine.
:::

:::formule Fonctions trigonométriques
- $\sin$ et $\cos$ : **bornées** entre $-1$ et $1$, **périodiques** de période $2\pi$ : étudier sur une période suffit.
- $\tan$ : période $\pi$, **non définie** en $\dfrac{\pi}{2} + k\pi$ : asymptotes verticales $x = \dfrac{\pi}{2} + k\pi$, limites $\mp\infty$ de part et d’autre.
- Symétries : $\sin$ et $\tan$ sont **impaires**, $\cos$ est **paire**.
:::

## Méthode d’étude complète

:::methode Le plan d’étude en 8 étapes
1. **Domaine** (dénominateurs, radicaux, arguments de $\tan$) et **symétrie du domaine**.
2. **Limites aux bornes** du domaine et **aux infinis**.
3. **Asymptotes** : verticales (limites infinies), horizontales/obliques (limites aux infinis, division euclidienne).
4. **Dérivée** : calcul puis **factorisation**.
5. **Signe de $f'$** : tableau de signes, variations, extremums.
6. **Symétries** : parité ou égalité $f(2a - x) = 2b - f(x)$.
7. **Tableau de variations** complet avec limites aux bornes.
8. **Tracé** : asymptotes en pointillé, courbe en trait plein, points remarquables.
:::

:::exemple Étude de $g(x) = \dfrac{x^2 + 1}{x - 3}$
1. $D_g = \mathbb{R} \setminus \{3\}$, non symétrique : pas de parité à chercher.
2. $\lim_{x \to 3^-} g = -\infty$, $\lim_{x \to 3^+} g = +\infty$, $\lim_{x \to +\infty} g = +\infty$ et $\lim_{x \to -\infty} g = -\infty$ (terme dominant $x$).
3. Asymptotes : $x = 3$ (verticale), $y = x + 3$ (oblique).
4. Avec $g(x) = x + 3 + 10(x - 3)^{-1}$ :
$$
g'(x) = 1 - \frac{10}{(x - 3)^2} = \frac{(x - 3)^2 - 10}{(x - 3)^2} = \frac{(x - 3 - \sqrt{10})(x - 3 + \sqrt{10})}{(x - 3)^2}.
$$
5. $g'(x) > 0$ sur $]-\infty\,;\,3 - \sqrt{10}[$ et $]3 + \sqrt{10}\,;\,+\infty[$ ; $g'(x) < 0$ sur $]3 - \sqrt{10}\,;\,3[$ et $]3\,;\,3 + \sqrt{10}[$.

| $x$ | $-\infty$ | | $3 - \sqrt{10}$ | | $3$ | | $3 + \sqrt{10}$ | | $+\infty$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $g'(x)$ | | $+$ | $0$ | $-$ | / | $-$ | $0$ | $+$ | |
| $g(x)$ | $-\infty$ | $\nearrow$ | $6 - 2\sqrt{10}$ | $\searrow$ | / | $\searrow$ | $6 + 2\sqrt{10}$ | $\nearrow$ | $+\infty$ |

Minimum local $g(3 + \sqrt{10}) = 6 + 2\sqrt{10} \approx 12{,}32$, maximum local $g(3 - \sqrt{10}) = 6 - 2\sqrt{10} \approx -0{,}32$.

6. Pas de symétrie (domaine non centré). 7–8. Le tracé suit le tableau : deux branches séparées par l’asymptote $x = 3$, tendant vers l’oblique $y = x + 3$.
:::

:::piege L’asymptote ne se touche pas… sauf exception
Une courbe peut traverser son asymptote oblique ou horizontale (par exemple $f(x) = \dfrac{\sin x}{x}$ : $y = 0$ est asymptote aux deux infinis **et** la courbe la coupe en $x = \frac{\pi}{k}$). Affirmer « la courbe ne coupe jamais son asymptote » est donc **faux** en général : se contenter de dire qu’elle s’en approche quand $x \to \pm\infty$.
:::

## Ce qu’il faut retenir

- Asymptote **verticale** : limite infinie en un point du bord du domaine ; **horizontale** : limite finie aux infinis ; **oblique** : division euclidienne (degré numérateur = degré dénominateur + 1).
- Trou ≠ asymptote verticale : simplifier d’abord les facteurs communs.
- Parité : $f(-x) = f(x)$ (paire, axe des ordonnées), $f(-x) = -f(x)$ (impaire, origine) — **après** avoir vérifié que $D_f$ est symétrique.
- Polynômes : bornes aux infinis par le terme dominant ; rationnelles : pôles et division euclidienne ; irrationnelles : bornes **incluses** ; trigonométriques : bornées et périodiques, $\tan$ avec ses asymptotes $\dfrac{\pi}{2} + k\pi$.
- Étudier une fonction, c’est une check-list : domaine → limites → asymptotes → dérivée → variations → symétries → tableau → tracé.
- Un tableau de variations **sans** limites aux bornes et **sans** domaine est incomplet au BAC.
