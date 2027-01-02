---
titre: Suites arithmétiques et suites géométriques
accroche: Notion de suite · Terme général · Somme des n premiers termes
series: L1a, L1b, L'1, L2, LA, STEG
ordre: 11
duree: 45
demo: false
objectifs:
  - Notion de suite
  - Terme général
  - Somme des n premiers termes
---

:::remarque À quoi ça sert au BAC ?
Les suites sont un chapitre incontournable du BAC de Première, quelles que soient les séries : on y trouve presque toujours un exercice complet (terme général, raison, somme, preuve par récurrence) noté 4 à 6 points. Les suites arithmétiques et géométriques sont aussi l'outil des problèmes d'intérêts (simples ou composés), d’évolution de populations et des suites de points en géométrie. La méthode y est fixe : reconnaître le type de suite, écrire les formules, appliquer. Ce sont des points « structurés » que l'on peut gagner à tous les coups.

:::

## Notion de suite

:::definition Suite numérique
Une **suite numérique** est une fonction définie sur l'ensemble des entiers naturels (ou sur un ensemble de la forme $\{n_0\,;\,n_0+1\,;\dots\}$) à valeurs dans $\mathbb{R}$. On la note $(u_n)_{n \in \mathbb{N}}$ et $u_n$ désigne le **terme d'indice** $n$.
:::

:::exemple Lire une suite donnée par ses premiers termes
Soit $(u_n)$ définie par $u_0 = 3$ et $u_{n+1} = u_n + 5$ :
$$
u_0 = 3, \quad u_1 = 8, \quad u_2 = 13, \quad u_3 = 18, \dots
$$
La règle de récurrence permet de calculer tout terme à partir du précédent.
:::

:::remarque Deux façons de définir une suite
- **Par récurrence** : donner $u_0$ (ou $u_1$) et la relation liant $u_{n+1}$ à $u_n$ ;
- **Par formule explicite** : donner $u_n$ en fonction de $n$ directement (c'est le « terme général »).
:::

## Suites arithmétiques

:::definition Suite arithmétique
Une suite $(u_n)$ est **arithmétique** s'il existe un réel $r$ tel que
$$
\forall n, \quad u_{n+1} = u_n + r.
$$
$r$ est la **raison** de la suite. Alors $u_{n+1} - u_n = r$ est constant.
:::

:::formule Terme général d'une suite arithmétique
$$
\boxed{u_n = u_0 + n \, r}
$$

Plus généralement, pour tous entiers naturels $p$ et $m$ : $u_m = u_p + (m - p) \, r$.
:::

:::exemple Suite arithmétique
$(u_n)$ avec $u_0 = 2$ et $r = 6$ : $u_n = 2 + 6n$. Donc $u_1 = 8$, $u_2 = 14$, $u_{10} = 62$.

Réciproquement, si $u_n = 5 - 3n$, alors $u_{n+1} - u_n = -3$ : c'est une suite arithmétique de raison $r = -3$ (décroissante).
:::

:::formule Somme des $n$ premiers termes
Pour une suite arithmétique de raison $r$, de terme initial $u_0$ :
$$
\boxed{S_n = \sum_{k=0}^{n-1} u_k = u_0 + u_1 + \dots + u_{n-1} = n \cdot \frac{u_0 + u_{n-1}}{2}}
$$

Autre forme courante (à partir de $u_1$) : $u_1 + u_2 + \dots + u_n = n \cdot \dfrac{u_1 + u_n}{2}$.
:::

:::methode Calculer une somme arithmétique
1. Identifier $u_0$ (ou $u_1$) et $r$ ;
2. écrire le terme général $u_n$ ;
3. pour la somme, utiliser la formule « nombre de termes × (premier + dernier) ÷ 2 » ;
4. attention au **nombre de termes** : la somme de $u_0$ à $u_{n-1}$ comporte $n$ termes, pas $n-1$.
:::

:::exemple Somme
Somme de $u_0 = 2$ à $u_9 = 56$ (raison $6$) : $10$ termes, donc
$$
S = 10 \times \frac{2 + 56}{2} = 10 \times 29 = 290.
$$
:::

:::erreur Erreurs classiques
1. Confondre $u_0$ et $u_1$ dans la formule : si la somme va de $u_0$ à $u_{n-1}$, il y a $n$ termes.
2. Oublier le facteur $n$ ou diviser par $2$ au mauvais endroit.
3. Utiliser la formule de somme géométrique sur une suite arithmétique.
:::

## Suites géométriques

:::definition Suite géométrique
Une suite $(u_n)$ est **géométrique** s'il existe un réel $q \neq 0$ tel que
$$
\forall n, \quad u_{n+1} = q \, u_n.
$$
$q$ est la **raison** de la suite. Alors $\dfrac{u_{n+1}}{u_n} = q$ est constant (pour tout $n$ tel que $u_n \neq 0$).
:::

:::formule Terme général d'une suite géométrique
$$
\boxed{u_n = u_0 \, q^n}
$$

Plus généralement, pour tous entiers naturels $p$ et $m$ : $u_m = u_p \, q^{m - p}$ (par exemple $u_n = u_1 \, q^{n-1}$).
:::

:::exemple Suite géométrique
$(u_n)$ avec $u_0 = 4$ et $q = 3$ : $u_n = 4 \cdot 3^n$. Donc $u_1 = 12$, $u_2 = 36$, $u_5 = 972$.

Si $q = \dfrac{1}{2}$ et $u_0 = 16$ : $u_n = 16 \cdot \left(\dfrac{1}{2}\right)^n = 2^{4-n}$, suite décroissante vers $0$.
:::

:::formule Somme d'une suite géométrique
Pour $q \neq 1$ :
$$
\boxed{u_0 + u_1 + \dots + u_{n-1} = u_0 \, \frac{1 - q^n}{1 - q}}
$$

Si $|q| < 1$ : $\displaystyle\sum_{k=0}^{+\infty} u_k = \frac{u_0}{1 - q}$ (somme de la suite infinie).
:::

:::erreur Erreurs classiques
1. Appliquer la formule sans vérifier $q \neq 1$ (si $q = 1$, la suite est constante : la somme vaut $n \, u_0$).
2. Inverser numérateur et dénominateur : c'est $\dfrac{1 - q^n}{1 - q}$, équivalent à $\dfrac{q^n - 1}{q - 1}$.
3. Oublier $u_0$ devant la parenthèse.
:::

:::formule Sens de variation
- Suite arithmétique : croissante si $r > 0$, décroissante si $r < 0$, constante si $r = 0$ (car $u_{n+1} - u_n = r$).
- Suite géométrique de premier terme $u_0 > 0$ : croissante si $q > 1$, décroissante si $0 < q < 1$, constante si $q = 1$ ; si $q < 0$, les termes changent de signe à chaque rang : la suite n’est pas monotone.
:::

:::methode Reconnaître et exploiter une suite géométrique
1. Calculer le rapport $\dfrac{u_{n+1}}{u_n}$ : s'il est constant, c'est géométrique ;
2. identifier $u_0$ et $q$ ;
3. terme général $u_n = u_0 q^n$ ;
4. somme avec la formule, en distinguant le cas $q = 1$.
:::

## Utilisations typiques

:::exemple Intérêts composés
Un capital $C_0$ placé à taux annuel $i$ (en décimal) : après $n$ années,
$$
C_n = C_0 (1 + i)^n.
$$
C'est une suite géométrique de raison $q = 1 + i$. Si $C_0 = 100\,000$ F et $i = 5\% = 0{,}05$ : $C_3 = 100\,000 \times 1{,}05^3 \approx 115\,763$ F.
:::

:::exemple Suite arithmétique en géométrie
Les points $A_0(1\,;2)$, $A_1(3\,;5)$, $A_2(5\,;8)$… : les abscisses forment une suite arithmétique ($r = 2$), les ordonnées aussi ($r = 3$). Le terme général est $A_n(1 + 2n\,;\,2 + 3n)$.
:::

:::methode Méthode de résolution d'un problème de suite
1. **Identifier** la suite (arithmétique ? géométrique ? donnée par récurrence ?).
2. **Écrire** les données ($u_0$, $r$ ou $q$) et le terme général.
3. **Appliquer** la formule adaptée (terme général, somme).
4. **Vérifier** avec le premier terme et conclure en phrase avec le contexte.
:::

## Ce qu'il faut retenir

- Suite arithmétique : $u_{n+1} - u_n = r$ constant, **$u_n = u_0 + nr$**, somme $= n \times \dfrac{\text{premier} + \text{dernier}}{2}$.
- Suite géométrique : $\dfrac{u_{n+1}}{u_n} = q$ constant ($q \neq 0$), **$u_n = u_0 q^n$**, somme $= u_0 \dfrac{1 - q^n}{1 - q}$ pour $q \neq 1$.
- Vérifier le **nombre de termes** dans chaque somme (cela déborde souvent de $1$).
- Distinguer soigneusement $u_0$ et $u_1$ : lire la question avant d'appliquer la formule.
- Pour $|q| < 1$, la suite infinie converge : somme $= \dfrac{u_0}{1 - q}$.
- Toute conclusion doit être rédigée **avec le contexte** (unités, sens physique).
