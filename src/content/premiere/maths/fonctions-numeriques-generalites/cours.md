---
titre: "Fonctions numériques : généralités"
accroche: Image directe, image réciproque · Fonctions bornées, parité, périodicité · Fonctions associées et composées
series: S1, S3, STIDD
ordre: 30
duree: 45
demo: false
objectifs:
  - Image directe, image réciproque
  - Fonctions bornées, parité, périodicité
  - Fonctions associées et composées
---

:::remarque À quoi ça sert au BAC ?
Ces notions sont le « vocabulaire » de l’analyse au BAC (S1, S3) : une question sur l’image ou l’image réciproque ouvre souvent l’exercice d’analyse, et la parité ou la périodicité permet d’économiser une moitié d’étude (« par périodicité, il suffit d’étudier sur $[0\,;\,2\pi[$ »). Savoir composer deux fonctions et déterminer le domaine de la composée est également récurrent en première question.
:::

## Image directe et image réciproque

:::formule Définitions
Soit $f$ une fonction définie sur $D_f$ et $A$ un ensemble inclus dans $D_f$ :
- **Image directe** de $A$ :
$$
f(A) = \{\, f(x) \mid x \in A \,\}
$$
- **Image réciproque** de $B$ :
$$
f^{-1}(B) = \{\, x \in D_f \mid f(x) \in B \,\}
$$
:::

:::methode Calculer une image directe
1. Si $f$ est **monotone** sur $A = [\alpha\,;\,\beta]$ : l’image est $[f(\alpha)\,;\,f(\beta)]$ ou $[f(\beta)\,;\,f(\alpha)]$ selon le sens de variation.
2. Sinon : chercher les **extremums** et les **limites** sur $A$, puis conclure sur l’intervalle parcouru.
3. Toujours vérifier que l’extrémum est bien **atteint** dans $A$.
:::

:::exemple Image directe
$f(x) = x^2 - 1$ sur $A = [-2\,;\,3]$.

$D_f = \mathbb{R}$ contient $A$. La dérivée $f'(x) = 2x$ s’annule en $0 \in A$ : $f$ décroît sur $[-2\,;\,0]$ puis croît sur $[0\,;\,3]$.

Valeurs : $f(-2) = 3$, $f(0) = -1$ (minimum), $f(3) = 8$ (maximum). Donc
$$
f(A) = [-1\,;\,8].
$$
:::

:::formule Image réciproque
$f^{-1}(B)$ s’obtient en **résolvant l’inégalité** $f(x) \in B$ dans $D_f$ : on ne « remplace pas $x$ par $f(x)$ », on détermine tous les $x$ admissibles.
:::

:::exemple Image réciproque
Toujours $f(x) = x^2 - 1$ : trouver $f^{-1}(]-\infty\,;\,3])$.

$$
x^2 - 1 \leq 3 \iff x^2 \leq 4 \iff -2 \leq x \leq 2.
$$
Donc $f^{-1}(]-\infty\,;\,3]) = [-2\,;\,2]$.

Et $f^{-1}(\{0\}) = \{x \mid x^2 = 1\} = \{-1\,;\,1\}$ : une image réciproque peut être un ensemble **fini** ($f^{-1}(\{8\}) = \{-3\,;\,3\}$) — le calcul décide, jamais l’intuition.
:::

:::erreur Attention au sens de la flèche
$f(A)$ est un ensemble de **valeurs de $f$** (des $y$) ; $f^{-1}(B)$ est un ensemble d’**abscisses** (des $x$). Écrire « $f^{-1}(A)$ » pour parler des images est l’erreur la plus fréquente : la notation $f^{-1}$ désigne toujours la **réciproque de l’ensemble**, pas la fonction réciproque (qui n’existe que si $f$ est bijective).
:::

## Fonctions bornées

:::formule Définitions
- $f$ est **minorée** par $m$ si $f(x) \geq m$ pour tout $x \in D_f$ ; $m$ est une **borne inférieure**.
- $f$ est **majorée** par $M$ si $f(x) \leq M$ pour tout $x$ ; $M$ est une **borne supérieure**.
- $f$ est **bornée** si elle est à la fois minorée et majorée.
- Si le maximum est **atteint**, il est la **plus petite** borne supérieure (borne supérieure atteinte).
:::

:::exemple Une fonction bornée, une fonction non bornée
- $\sin$ et $\cos$ : $-1 \leq \sin x \leq 1$ → **bornées**.
- $g(x) = \dfrac{1}{1 + x^2}$ : $1 + x^2 \geq 1$ donc $0 < g(x) \leq 1$ → **bornée** (maximum $1$ atteint en $0$, mais $0$ n’est jamais atteint : borne inférieure non atteinte).
- $h(x) = x^2$ sur $\mathbb{R}$ : majorée ? non → **non bornée** (elle est minorée par $0$ seulement).
:::

:::remarque Trouver les bornes par les variations
Sur un intervalle **fermé et borné**, une fonction continue admet un maximum et un minimum : elle y est bornée. Les bornes se lisent sur le tableau de variations (valeurs aux extremums et limites aux bornes).
:::

## Parité

:::formule Définitions
$f$ est définie sur un domaine **symétrique** ($x \in D_f \Rightarrow -x \in D_f$) :
- **paire** : $f(-x) = f(x)$ → symétrie par rapport à l’axe des ordonnées ;
- **impaire** : $f(-x) = -f(x)$ → symétrie par rapport à l’origine.
:::

:::exemple Vérifications
- $f(x) = x^2 + \cos x$ : $f(-x) = x^2 + \cos(-x) = x^2 + \cos x = f(x)$ → **paire**.
- $g(x) = x + \dfrac{1}{x}$ sur $\mathbb{R} \setminus \{0\}$ : $g(-x) = -x - \dfrac{1}{x} = -g(x)$ → **impaire**.
- $h(x) = x + 1$ : $h(-x) = -x + 1$, qui n’est ni $h(x)$ ni $-h(x)$ → **ni paire ni impaire**.
:::

:::erreur Le domaine d’abord
$\sqrt{x}$ n’est ni paire ni impaire : son domaine $[0\,;\,+\infty[$ n’est pas symétrique. Vérifier la symétrie du domaine **préalablement** est une justification attendue au BAC.
:::

## Périodicité

:::formule Définition
$f$ est **périodique** de période $T \neq 0$ si $T \in D_f$… plus simplement : si $x \in D_f \Rightarrow x + T \in D_f$ et
$$
f(x + T) = f(x) \quad \text{pour tout } x \in D_f.
$$

La **période fondamentale** est la plus petite période strictement positive.
:::

:::formule Périodes usuelles
| Fonction | Période |
| --- | --- |
| $\sin x$, $\cos x$ | $2\pi$ |
| $\tan x$ | $\pi$ |
| $\sin(2x)$, $\cos(2x)$ | $\pi$ |
| $\sin\!\left(\dfrac{x}{2}\right)$ | $4\pi$ |
| $\sin(x + \varphi)$, $\cos(x + \varphi)$ | $2\pi$ (le déphasage ne change pas la période) |

Si $T$ est une période, alors $2T$, $3T$, $\dfrac{T}{2}$ (s’il en est une)… : **tout multiple non nul** de $T$ est aussi une période.
:::

:::methode Prouver la périodicité de $\sin(2x)$
$$
\sin\big(2(x + \pi)\big) = \sin(2x + 2\pi) = \sin(2x)
$$
pour tout $x$ : donc $\pi$ est une période de $x \mapsto \sin(2x)$. De même $\cos\!\left(\dfrac{x}{3}\right)$ a pour période $6\pi$, car $\cos\!\left(\dfrac{x + 6\pi}{3}\right) = \cos\!\left(\dfrac{x}{3} + 2\pi\right) = \cos\!\left(\dfrac{x}{3}\right)$.
:::

:::remarque Intérêt au BAC
Une fonction périodique s’étudie sur **une seule période** : variations, extremums et zéros se déduisent ensuite par translation de période. C’est un gain de temps considérable et un critère de bonne réponse.
:::

## Fonctions associées

:::formule Les associées usuelles et leurs effets
| Associée | Effet sur la courbe |
| --- | --- |
| $-f(x)$ | symétrie par rapport à l’axe des abscisses |
| $f(-x)$ | symétrie par rapport à l’axe des ordonnées (si $f$ paire : identique) |
| $\vert f(x)\vert$ | les portions sous l’axe sont **repliées** au-dessus |
| $f(\vert x\vert)$ | on garde la partie de droite, on la recopie symétriquement à gauche |
| $\dfrac{1}{f(x)}$ | inversion des valeurs ; les zéros de $f$ deviennent des asymptotes |
:::

:::exemple Construire $|f|$ à partir de $f$
$f(x) = x - 1$ : la courbe coupe l’axe en $1$. $|f(x)| = |x - 1|$ : le morceau de courbe sous l’axe ($x < 1$) est replié au-dessus → forme un « V » dont le sommet est $(1\,;\,0)$.
:::

## Fonctions composées

:::formule Définition
Soit $f$ définie sur $D_f$ et $g$ définie sur $D_f \ni$… $g$ définie sur $D_g$. La **composée** $g \circ f$ est définie par
$$
(g \circ f)(x) = g\big(f(x)\big),
$$
et son domaine est
$$
D_{g \circ f} = \{\, x \in D_f \mid f(x) \in D_g \,\}.
$$
:::

:::exemple Calcul et domaine
$f(x) = x^2 + 1$ sur $\mathbb{R}$, $g(x) = \sqrt{x}$ sur $[0\,;\,+\infty[$.

$D_{g \circ f} = \{x \in \mathbb{R} \mid x^2 + 1 \geq 0\} = \mathbb{R}$ (toujours vrai), et
$$
(g \circ f)(x) = \sqrt{x^2 + 1}.
$$

Autre cas : $u(x) = \dfrac{1}{x - 1}$ sur $\mathbb{R} \setminus \{1\}$ et $v(x) = x^2$ sur $\mathbb{R}$ : $(v \circ u)(x) = \dfrac{1}{(x - 1)^2}$, domaine $\mathbb{R} \setminus \{1\}$ (il faut $u(x) \in \mathbb{R}$, toujours vrai, mais $x \neq 1$).
:::

:::piege Attention au sens de la composée
$(g \circ f)(x) = g(f(x))$ : on applique **d’abord $f$**, puis $g$. En général $(g \circ f) \neq (f \circ g)$ : avec $f(x) = x + 1$ et $g(x) = x^2$, $(g \circ f)(x) = (x + 1)^2$ mais $(f \circ g)(x) = x^2 + 1$.
:::

## Ce qu’il faut retenir

- $f(A)$ = ensemble des **valeurs** ; $f^{-1}(B)$ = ensemble des **abscisses** qui vérifient la condition — toujours résoudre une inégalité.
- Bornée = minorée **et** majorée ; sur un intervalle fermé, une fonction continue est bornée (max et min atteints).
- Parité : domaine symétrique **puis** $f(-x) = \pm f(x)$ ; paire → axe des ordonnées, impaire → origine.
- Périodicité : $f(x + T) = f(x)$ ; $\sin$ et $\cos$ : $2\pi$ ; $\tan$ : $\pi$ ; $\sin(2x)$ : $\pi$ — étudier sur une période suffit.
- Associées : $|f|$ replie, $f(-x)$ réfléchit, $\dfrac{1}{f}$ inverse (zéros → asymptotes).
- Composée : $(g \circ f)(x) = g(f(x))$, domaine = $x \in D_f$ **et** $f(x) \in D_g$ ; l’ordre compte.
