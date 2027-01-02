---
titre: Fonctions homographiques
accroche: Fonctions 1/x et k/x · Asymptotes parallèles aux axes
series: L1a, L1b, L'1, L2, LA, STEG
ordre: 9
duree: 45
demo: false
objectifs:
  - Fonctions 1/x et k/x
  - Asymptotes parallèles aux axes
---

:::remarque À quoi ça sert au BAC ?
Les fonctions $x \mapsto \dfrac{1}{x}$ et $x \mapsto \dfrac{k}{x}$ sont les modèles les plus simples de fonctions à asymptotes : elles servent de brique de base pour les fonctions rationnelles plus complexes (la plupart des $f(x) = \dfrac{ax + b}{cx + d}$ se ramènent à $\dfrac{k}{x - a} + h$). Savoir les étudier (domaine, limites, dérivée, variations, tracé) permet de résoudre vite les questions d’asymptotes et de signes au BAC.
:::

## Les deux modèles

:::formule Les fonctions de base
$$
f(x) = \frac{1}{x} \qquad \text{et} \qquad g(x) = \frac{k}{x} \ (k \neq 0)
$$

Domaine : $\mathbb{R}^*$ pour les deux (le dénominateur ne doit pas s’annuler).
:::

:::formule Parité
- $\dfrac{1}{x}$ et $\dfrac{k}{x}$ sont **impaires** : $\dfrac{1}{-x} = -\dfrac{1}{x}$.

Leur graphe est donc symétrique par rapport à l’origine : l’étude de $x > 0$ suffit.
:::

:::exemple Étude de $f(x) = \dfrac{1}{x}$ sur $\mathbb{R}^*$
- **Domaine** : $\mathbb{R}^*$.
- **Parité** : impaire.
- **Limites** :
$$
\lim_{x \to 0^+} \frac{1}{x} = +\infty, \qquad \lim_{x \to 0^-} \frac{1}{x} = -\infty, \qquad \lim_{x \to \pm\infty} \frac{1}{x} = 0.
$$
- **Asymptotes** : $x = 0$ (verticale) et $y = 0$ (horizontale).
- **Dérivée** : $f'(x) = -\dfrac{1}{x^2} < 0$ toujours : $f$ est **strictement décroissante** sur $]0\,;\,+\infty[$ et sur $]-\infty\,;\,0[$ (jamais sur tout $\mathbb{R}^*$ !).
:::

:::remarque Décroissance sur deux intervalles
On écrit « $f$ est strictement décroissante sur $]0\,;\,+\infty[$ **et** sur $]-\infty\,;\,0[$ ». Ne jamais écrire « décroissante sur $\mathbb{R}^*$ » : $f(-1) = -1 < 1 = f(1)$ contredit cette affirmation.
:::

## Asymptotes parallèles aux axes

:::formule Asymptote verticale
Si $\lim_{x \to a^+} f(x) = \pm\infty$ ou $\lim_{x \to a^-} f(x) = \pm\infty$, alors la droite verticale $x = a$ est une **asymptote verticale** de la courbe.
:::

:::formule Asymptote horizontale
Si $\lim_{x \to +\infty} f(x) = \ell$ ou $\lim_{x \to -\infty} f(x) = \ell$ (avec $\ell$ réel), alors la droite horizontale $y = \ell$ est une **asymptote horizontale**.
:::

:::formule Pour $f(x) = \dfrac{k}{x}$
- $x = 0$ : asymptote verticale (limites $\pm\infty$) ;
- $y = 0$ : asymptote horizontale (limites nulles aux infinis) ;
- si $k > 0$ : branche dans le premier quadrant ($x > 0$) et dans le troisième ;
- si $k < 0$ : branche dans le deuxième quadrant et le quatrième.
:::

:::exemple Cas de $g(x) = -\dfrac{2}{x}$
Limites en $0$ : $\lim_{x \to 0^+} g = -\infty$ et $\lim_{x \to 0^-} g = +\infty$ (les signes sont inversés car $k < 0$).

Dérivée : $g'(x) = \dfrac{2}{x^2} > 0$ : $g$ est strictement **croissante** sur chaque branche.

Tracé : les deux branches de l’hyperbole, dans le deuxième et le quatrième quadrant.
:::

:::erreur Erreurs sur les asymptotes
1. Dire « asymptote verticale $x = 0$ » **sans** justifier par une limite infinie.
2. Confondre les signes des limites selon le signe de $k$.
3. Tracer une branche en traversant l’asymptote : la courbe s’en approche **sans jamais la toucher**.
:::

## Dérivée et variations

:::formule Dérivée de $\dfrac{k}{x}$
$$
\left(\frac{k}{x}\right)' = -\frac{k}{x^2}
$$

- $k > 0$ : dérivée $< 0$ → décroissante sur chaque branche ;
- $k < 0$ : dérivée $> 0$ → croissante sur chaque branche.
:::

:::methode Tableau type de $\dfrac{k}{x}$ (cas $k > 0$)
| $x$ | $-\infty$ | | $0$ | | $+\infty$ |
| --- | --- | --- | --- | --- | --- |
| $f'(x)$ |  | $-$ | $\Vert$ | $-$ |  |
| $f(x)$ | $0$ | $\searrow$ | $-\infty \Vert +\infty$ | $\searrow$ | $0$ |

Les limites sont $0$ aux deux infinis et $\pm\infty$ en $0$. Pour $k < 0$, on inverse les signes des limites et le sens des flèches.
:::

:::remarque Signe et tracé
Le signe de $\dfrac{k}{x}$ est celui de $k \times x$ : pour $k > 0$, $f(x) > 0$ si $x > 0$ et $f(x) < 0$ si $x < 0$. La courbe ne traverse jamais les asymptotes.
:::

## Le cas général $\dfrac{ax + b}{cx + d}$

:::definition Fonction homographique
Une **fonction homographique** s’écrit $f(x) = \dfrac{ax + b}{cx + d}$ avec $c \neq 0$ et $ad - bc \neq 0$ (sinon la fonction est constante là où elle est définie). Son domaine est $\mathbb{R} \setminus \left\{-\dfrac{d}{c}\right\}$.
:::

:::formule Forme réduite, asymptotes et dérivée
- Par division, $f(x) = \dfrac{a}{c} + \dfrac{k}{cx + d}$ pour un réel $k$ à déterminer : la courbe est une hyperbole, image de celle de $x \mapsto \dfrac{1}{x}$ par une translation.
- Asymptote verticale : $x = -\dfrac{d}{c}$ ; asymptote horizontale : $y = \dfrac{a}{c}$.
- Dérivée : $f'(x) = \dfrac{ad - bc}{(cx + d)^2}$, de signe constant, celui de $ad - bc$.
:::

:::exemple $f(x) = \dfrac{2x + 1}{x - 3}$
$2x + 1 = 2(x - 3) + 7$, donc $f(x) = 2 + \dfrac{7}{x - 3}$. Asymptotes : $x = 3$ et $y = 2$. Dérivée : $f'(x) = \dfrac{2 \times (-3) - 1 \times 1}{(x - 3)^2} = \dfrac{-7}{(x - 3)^2} < 0$ : $f$ est strictement décroissante sur $]-\infty\,;\,3[$ et sur $]3\,;\,+\infty[$.
:::

## Lecture et exploitation

:::formule Résolution avec $\dfrac{k}{x}$
- $\dfrac{k}{x} = c$ avec $c \neq 0$ : une solution unique $x = \dfrac{k}{c}$ ;
- $\dfrac{k}{x} = 0$ : aucune solution (jamais égal à zéro) ;
- $\dfrac{k}{x} > c$ : se résout par un **tableau de signes** ou graphiquement.
:::

:::exemple Inéquation
Résoudre $\dfrac{2}{x} \geq 1$ avec $x \neq 0$ : on met sous forme $\dfrac{2}{x} - 1 \geq 0$, soit $\dfrac{2 - x}{x} \geq 0$.

Tableau de signes : le quotient est $\geq 0$ si $2 - x$ et $x$ ont le même signe (et $x \neq 0$). Solution : $x \in \,]0\,;\,2]$.
:::

:::methode Méthode d’une inéquation avec un quotient
1. Tout ramener à **un seul quotient** $\dfrac{N(x)}{D(x)}$ devant $0$.
2. Construire le tableau de signes de $N$ et $D$.
3. Lire les intervalles où le quotient a le bon signe (bornes strictes si le signe est strict ; vérifier $D \neq 0$).
:::

## Ce qu’il faut retenir

- $f(x) = \dfrac{k}{x}$ : domaine $\mathbb{R}^*$, fonction **impaire**, jamais nulle.
- Asymptotes : $x = 0$ (verticale) et $y = 0$ (horizontale), justifiées par les limites.
- $f'(x) = -\dfrac{k}{x^2}$ : croissante si $k < 0$, décroissante si $k > 0$, sur **chaque branche séparément**.
- Les signes des limites dépendent du signe de $k$ : $\lim_{x \to 0^+} \dfrac{k}{x} = +\infty$ si $k > 0$.
- Les inéquations avec $\dfrac{k}{x}$ se traitent en un seul quotient et un tableau de signes.
- Cas général $\dfrac{ax + b}{cx + d}$ : asymptotes $x = -\dfrac{d}{c}$ et $y = \dfrac{a}{c}$, dérivée $\dfrac{ad - bc}{(cx + d)^2}$.
