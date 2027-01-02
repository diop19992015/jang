---
titre: Variations d’une fonction
accroche: Signe de la dérivée et sens de variation · Recherche d’un extremum
series: L1a, L1b, L'1, L2, LA, STEG
ordre: 6
duree: 45
demo: false
objectifs:
  - Signe de la dérivée et sens de variation
  - Recherche d’un extremum
---

:::remarque À quoi ça sert au BAC ?
L’étude des variations est le cœur des sujets d’analyse : elle permet de dessiner une courbe, de résoudre graphiquement une équation $f(x) = k$, de justifier un maximum ou un minimum (problèmes d’optimisation de BAC) et de prouver des inégalités. C’est aussi la compétence qui « débloque » les points de géométrie et de physique où l’on demande de « conclure au maximum ».
:::

## Rappel : dérivée et variations

:::formule Théorème fondamental
Soit $f$ dérivable sur un intervalle $I$.
- Si $f'(x) \geq 0$ pour tout $x \in I$, alors $f$ est **croissante** sur $I$.
- Si $f'(x) \leq 0$ pour tout $x \in I$, alors $f$ est **décroissante** sur $I$.
- Si $f'(x) = 0$ pour tout $x \in I$, alors $f$ est **constante** sur $I$.

Si $f'(x) > 0$ sur $I$ (sauf éventuellement en des points isolés où $f'$ s’annule), $f$ est **strictement croissante** sur $I$ ; de même avec $f'(x) < 0$ pour la stricte décroissance. Par exemple, $x \mapsto x^3$ est strictement croissante sur $\mathbb{R}$ bien que sa dérivée s’annule en $0$.
:::

:::formule Condition nécessaire d’extremum local
Si $f$ est dérivable sur un intervalle ouvert contenant $a$ et si $f$ admet un extremum local en $a$, alors
$$
f'(a) = 0.
$$
:::

:::remarque Attention : la réciproque est fausse
$f'(a) = 0$ ne suffit pas pour conclure à un extremum : $f(x) = x^3$ vérifie $f'(0) = 0$ mais est strictement croissante partout. Il faut étudier le **changement de signe** de $f'$.
:::

:::formule Signe et extremum (règle pratique)
- $f'$ s’annule en $a$ en passant de $+$ à $-$ : extremum **maximum** local.
- $f'$ s’annule en $a$ en passant de $-$ à $+$ : extremum **minimum** local.
- $f'$ ne change pas de signe en $a$ : **aucun** extremum en $a$.
:::

## Méthode d’étude des variations

:::methode Étude complète en 5 étapes
1. **Domaine et dérivabilité** : donner $D_f$ (dénominateurs, racines carrées) et préciser où $f$ est dérivable.
2. **Calcul de $f'(x)$** : dériver puis **factoriser** au maximum.
3. **Signe de $f'(x)$** : construire le tableau de signes (bornes croissantes).
4. **Tableau de variations** : réunir le signe de $f'$, les valeurs de $f$ aux points remarquables et les **limites** aux bornes du domaine.
5. **Lecture** : extremum(s), tangentes horizontales, nombre de solutions de $f(x) = k$, forme de la courbe.
:::

:::exemple Étude de $g(x) = x^3 - 12x + 1$
$D_g = \mathbb{R}$, $g$ dérivable sur $\mathbb{R}$ et
$$
g'(x) = 3x^2 - 12 = 3(x - 2)(x + 2).
$$

Signes : $g'(x) > 0$ sur $]-\infty\,;\,-2[$ et $]2\,;\,+\infty[$ ; $g'(x) < 0$ sur $]-2\,;\,2[$.

| $x$ | $-\infty$ | | $-2$ | | $2$ | | $+\infty$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $g'(x)$ | | $+$ | $0$ | $-$ | $0$ | $+$ | |
| $g(x)$ | $-\infty$ | $\nearrow$ | $17$ | $\searrow$ | $-15$ | $\nearrow$ | $+\infty$ |

Valeurs : $g(-2) = -8 + 24 + 1 = 17$ ; $g(2) = 8 - 24 + 1 = -15$.

$g$ admet un maximum local $17$ en $-2$ et un minimum local $-15$ en $2$.
:::

:::methode Facteurs et signes
Pour étudier le signe de $f'(x)$ :
- un facteur $x - \alpha$ (ou $ax + b$ avec $a > 0$) change de signe en $\alpha$ ;
- un facteur $x - \alpha$ apparaissant au **carré** ne change pas de signe ;
- un facteur toujours strictement positif (comme $x^2 + 1$) n’influe pas sur le signe ;
- le signe global dépend aussi du signe du **coefficient multiplicateur**.
:::

:::erreur Erreurs qui coûtent des points
1. Oublier le domaine : un tableau de variations sans ensemble de définition est incomplet.
2. Écrire « $f'(a) = 0$ donc extremum » sans étudier le signe de $f'$ autour de $a$.
3. Inverser les flèches : $f' > 0$ donne $\nearrow$ (croissance), $f' < 0$ donne $\searrow$ (décroissance).
4. Oublier les **limites** aux bornes du domaine (elles situent la courbe).
5. Confondre extremum local et extremum **global**.
:::

## Résolution graphique et nombre de solutions

:::formule Lien entre variations et équations
Sur un intervalle où $f$ est monotone, l’équation $f(x) = k$ admet **au plus une** solution. Les variations permettent de dire exactement combien de solutions existent pour chaque valeur de $k$.
:::

:::exemple Nombre de solutions de $g(x) = k$
Avec $g$ de l’exemple précédent (maximum local $17$ en $x = -2$, minimum local $-15$ en $x = 2$, branches vers $\mp\infty$) :
- $k > 17$ ou $k < -15$ : **une** solution ;
- $k = 17$ ou $k = -15$ : **deux** solutions (le point extrémum, plus une intersection sur l’autre branche) ;
- $k \in \,]-15\,;\,17[$ : **trois** solutions (une sur chaque branche croissante/décroissante).

Pour conclure proprement, on croise le tableau de variations avec l’horizontale $y = k$.
:::

:::methode Résolution graphique d’une équation
1. Dessiner (ou se représenter) la courbe à partir du tableau de variations.
2. Tracer l’horizontale $y = k$.
3. Compter les intersections : autant de solutions que d’intersections.
4. Si l’énoncé demande une **valeur approchée**, affiner par dichotomie ou lecture graphique.
:::

## Optimisation : obtenir un extremum

:::methode Problème d’optimisation complet
1. **Modéliser** : poser les variables avec unités, écrire la grandeur $G(x)$.
2. **Intervalle de validité** : traduire toutes les contraintes ($x > 0$, longueurs positives…).
3. **Dériver** $G$, factoriser, étudier le signe sur l’intervalle.
4. **Conclure** : extremum atteint, valeur, puis **phrase interprétée** avec unités.
:::

:::exemple Maximum d’une aire (périmètre donné)
Un rectangle de périmètre $20$ m : si $x$ est une longueur, l’autre vaut $10 - x$, et l’aire est $A(x) = x(10 - x) = 10x - x^2$ sur $]0\,;\,10[$. $A'(x) = 10 - 2x$ s’annule en $x = 5$ avec un changement de signe $+ \to -$ : aire maximale $25$ m² pour le carré de côté $5$ m.

La méthode générale reste : expression → intervalle de validité → dérivée → signe → conclusion avec unités. Le maximum d’un produit de grandeurs à somme fixe se traite aussi par l’**inégalité des moyennes** : si $u + v$ est fixe, $uv$ est maximal pour $u = v$.
:::

:::remarque Astuce des grandeurs à somme fixe
Si $u + v = S$ (fixe), alors $uv \leq \left(\dfrac{S}{2}\right)^2$ avec égalité si et seulement si $u = v$. Très utile pour les rectangles à périmètre donné.
:::

## Inégalités et variations

:::methode Prouver une inégalité avec une dérivée
Pour montrer que $g(x) \geq 0$ sur un intervalle $I$ :
1. étudier les variations de $g$ sur $I$ ;
2. déterminer son **minimum** sur $I$ ;
3. vérifier que ce minimum est $\geq 0$.
:::

:::exemple Preuve type
Montrer que, pour tout $x > 0$, $x + \dfrac{1}{x} \geq 2$.

Soit $\varphi(x) = x + \dfrac{1}{x} - 2$ sur $]0\,;\,+\infty[$. $\varphi'(x) = 1 - \dfrac{1}{x^2} = \dfrac{(x - 1)(x + 1)}{x^2}$.

- Sur $]0\,;\,+\infty[$, $x + 1 > 0$ et $x^2 > 0$ : $\varphi'(x)$ a le signe de $x - 1$.
- $\varphi' < 0$ sur $]0\,;\,1[$, $\varphi'(1) = 0$, $\varphi' > 0$ sur $]1\,;\,+\infty[$.

$\varphi$ admet donc un minimum en $1$, égal à $\varphi(1) = 1 + 1 - 2 = 0$. Donc $\varphi(x) \geq 0$, c’est-à-dire
$$
\forall x > 0, \quad x + \frac{1}{x} \geq 2.
$$
:::

## Ce qu’il faut retenir

- $f' \geq 0$ sur $I$ $\Rightarrow$ croissance ; $f' \leq 0$ sur $I$ $\Rightarrow$ décroissance.
- Extremum local : $f'(a) = 0$ **avec changement de signe** de $f'$ (et sinon, pas d’extremum).
- Étudier une fonction : domaine → dérivée factorisée → signe → tableau de variations (avec limites) → lecture.
- Les variations déterminent le nombre de solutions de $f(x) = k$ : croisement avec l’horizontale $y = k$.
- Optimisation : expression + intervalle de validité + dérivée + conclusion interprétée avec unités.
- Une inégalité se prouve souvent en montrant que la fonction différence est **positive** grâce à son minimum.
