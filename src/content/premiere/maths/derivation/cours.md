---
titre: Dérivation
accroche: Nombre dérivé et tangente · Dérivées usuelles et opérations · Dérivée et sens de variation
series: S1, S2, S3, S4, S5, STIDD
ordre: 32
duree: 45
demo: false
objectifs:
  - Nombre dérivé et tangente
  - Dérivées usuelles et opérations
  - Dérivée et sens de variation
---

:::remarque À quoi ça sert au BAC ?
La dérivation est l’outil central de l’analyse au programme de Première : elle sert à écrire l’équation d’une tangente, à étudier les variations d’une fonction, à résoudre des problèmes d’optimisation (aire, volume, coût) et à prouver des inégalités. Elle apparaît dans presque tous les sujets, directement ou à travers une étude de fonction. C’est un chapitre à « investir » : une fois la méthode maîtrisée, les points sont réguliers.
:::

## Nombre dérivé et taux d’accroissement

:::formule Taux d’accroissement
Soit $f$ définie sur un intervalle $I$ et $a \in I$. Pour $h \neq 0$ tel que $a + h \in I$ :
$$
\tau(h) = \frac{f(a + h) - f(a)}{h}
$$

C’est le coefficient directeur de la corde $[AB]$ où $B(a + h\,;\,f(a + h))$.
:::

:::formule Nombre dérivé
$f$ est **dérivable en $a$** si $\tau(h)$ admet une limite finie quand $h \to 0$. Cette limite est le **nombre dérivé** de $f$ en $a$ :
$$
f'(a) = \lim_{h \to 0} \frac{f(a + h) - f(a)}{h}
$$
:::

:::exemple Calcul par la définition
Montrer que $f(x) = x^2$ est dérivable en $a$ et calculer $f'(a)$.
$$
\frac{f(a + h) - f(a)}{h} = \frac{(a + h)^2 - a^2}{h} = \frac{2ah + h^2}{h} = 2a + h.
$$
Quand $h \to 0$, ce quotient tend vers $2a$. Donc $f$ est dérivable en $a$ et $f'(a) = 2a$.
:::

:::remarque Dériver et continuer
Si $f$ est dérivable en $a$, alors $f$ est continue en $a$. La réciproque est fausse : $x \mapsto |x|$ est continue en $0$ mais pas dérivable (les taux d’accroissement latéraux valent $-1$ et $+1$).
:::

## Interprétation géométrique : la tangente

:::formule Équation de la tangente
Si $f$ est dérivable en $a$, la tangente à la courbe $\mathcal{C}_f$ au point $A(a\,;\,f(a))$ a pour équation
$$
y = f'(a)(x - a) + f(a)
$$
:::

:::erreur Erreur classique
Écrire $y = f'(a)\,x + f(a)$ : il manque le terme $-f'(a)\,a$. La tangente ne passe pas forcément par l’origine !
:::

:::exemple Tangente de $f(x) = x^2$ en $a = 3$
$f'(3) = 2 \times 3 = 6$ et $f(3) = 9$, donc
$$
y = 6(x - 3) + 9 = 6x - 9.
$$
:::

## Dérivées usuelles

:::formule Tableau des dérivées usuelles
| $f(x)$ | $f'(x)$ | Dérivabilité |
| --- | --- | --- |
| $k$ (constante) | $0$ | $\mathbb{R}$ |
| $x^n$ ($n \in \mathbb{N}^*$) | $n x^{n - 1}$ | $\mathbb{R}$ |
| $\dfrac{1}{x^n}$ | $-\dfrac{n}{x^{n+1}}$ | $\mathbb{R}^*$ |
| $\sqrt{x}$ | $\dfrac{1}{2\sqrt{x}}$ | $]0\,;\,+\infty[$ |
| $\ln x$ | $\dfrac{1}{x}$ | $]0\,;\,+\infty[$ |
| $e^x$ | $e^x$ | $\mathbb{R}$ |
| $\sin x$ | $\cos x$ | $\mathbb{R}$ |
| $\cos x$ | $-\sin x$ | $\mathbb{R}$ |
:::

:::remarque Les trois formules « pièges »
- $\left(\sqrt{x}\right)' = \dfrac{1}{2\sqrt{x}}$, **jamais** $\dfrac{1}{\sqrt{x}}$ ;
- $\left(\dfrac{1}{x}\right)' = -\dfrac{1}{x^2}$ : le signe **moins** est indispensable ;
- $(\ln x)' = \dfrac{1}{x}$ est valable pour $x > 0$ seulement.
:::

## Opérations sur les fonctions dérivables

:::formule Règles de calcul
Soient $u$ et $v$ dérivables sur un intervalle $I$, $k$ un réel :
- **Somme** : $(u + v)' = u' + v'$ et $(k\,u)' = k\,u'$ ;
- **Produit** : $(uv)' = u'v + uv'$ ;
- **Quotient** : $\left(\dfrac{u}{v}\right)' = \dfrac{u'v - uv'}{v^2}$, pour $v(x) \neq 0$ ;
- **Composée** : $(v \circ u)'(x) = u'(x) \times v'(u(x))$ ;
- **Puissance** : $(u^n)' = n\,u^{n-1}\,u'$.
:::

:::methode Dériver une composée
1. Identifier la fonction **extérieure** $v$ et la fonction **intérieure** $u$.
2. Dériver $v$ en laissant $u(x)$ à l’intérieur.
3. Multiplier par $u'(x)$.

Exemple : $f(x) = (3x^2 + 1)^4$ : $u(x) = 3x^2 + 1$, $v(t) = t^4$, donc
$$
f'(x) = 4(3x^2 + 1)^3 \times 6x = 24x(3x^2 + 1)^3.
$$
:::

:::exemple Dérivée d’un quotient
$f(x) = \dfrac{2x + 1}{x - 3}$ sur $]3\,;\,+\infty[$ :
$$
f'(x) = \frac{2(x - 3) - (2x + 1) \times 1}{(x - 3)^2} = \frac{-7}{(x - 3)^2}.
$$
$f'(x) < 0$ toujours : $f$ est strictement décroissante sur chaque intervalle de son domaine.
:::

:::erreur Le produit de dérivées n’existe pas
$(uv)' \neq u'v'$ et $\left(\dfrac{u}{v}\right)' \neq \dfrac{u'}{v'}$. Ce sont les formules avec mélanges ($u'v + uv'$, $u'v - uv'$) qu’il faut appliquer.
:::

## Dérivée et sens de variation

:::formule Théorème fondamental
$f$ dérivable sur un intervalle $I$ :
- $f'(x) \geq 0$ pour tout $x \in I$ $\Rightarrow$ $f$ est croissante sur $I$ ;
- $f'(x) \leq 0$ pour tout $x \in I$ $\Rightarrow$ $f$ est décroissante sur $I$ ;
- $f'(x) = 0$ pour tout $x \in I$ $\Rightarrow$ $f$ est constante sur $I$.
:::

:::formule Extremum local
Si $f$ est dérivable sur un intervalle ouvert contenant $a$ et admet un extremum local en $a$, alors $f'(a) = 0$.

**Réciproque fausse** : $x \mapsto x^3$ vérifie $f'(0) = 0$ sans extremum en $0$.
:::

:::methode Étudier une fonction : méthode en 5 étapes
1. **Domaine** : ensemble de définition et de dérivabilité.
2. **Dérivée** : calculer $f'(x)$ puis **factoriser**.
3. **Signe** : tableau de signes de $f'(x)$.
4. **Variations** : tableau avec extremum et limites aux bornes.
5. **Lecture** : tangentes horizontales, nombre de solutions de $f(x) = k$, allure de la courbe.
:::

:::exemple Étude de $f(x) = x^3 - 3x + 1$
$f'(x) = 3x^2 - 3 = 3(x - 1)(x + 1)$.

| $x$ | $-\infty$ | | $-1$ | | $1$ | | $+\infty$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $f'(x)$ | | $+$ | $0$ | $-$ | $0$ | $+$ | |
| $f(x)$ | $-\infty$ | $\nearrow$ | $3$ | $\searrow$ | $-1$ | $\nearrow$ | $+\infty$ |

Maximum local $f(-1) = 3$, minimum local $f(1) = -1$.
:::

:::piege Extrémum local ≠ extremum global
Un maximum local ne décrit $f$ qu’au voisinage du point. Ici $3$ est un maximum local mais $f(x) \to +\infty$ : il n’y a **pas** de maximum global.
:::

## Optimisation

:::methode Démarche des problèmes d’optimisation
1. Choisir la variable $x$ et exprimer la grandeur à optimiser $G(x)$.
2. Déterminer l’**intervalle de validité** (longueurs positives, contraintes).
3. Dériver, étudier le signe, dresser le tableau de variations.
4. Vérifier que l’extremum est atteint dans l’intervalle et **interpréter** avec des unités.
:::

:::exemple Boîte sans couvercle
Carrés de côté $x$ découpés aux coins d’une feuille de $20$ cm : $V(x) = x(20 - 2x)^2$, $0 < x < 10$.

$V'(x) = (20 - 2x)^2 - 4x(20 - 2x) = (20 - 2x)(20 - 6x)$.

$V'$ s’annule en $x = 10$ (hors intervalle utile) et $x = \dfrac{10}{3}$. Le signe est $+$ puis $-$ : volume **maximal** pour $x = \dfrac{10}{3}$ cm, avec
$$
V_{\max} = \frac{10}{3}\left(20 - \frac{20}{3}\right)^2 = \frac{16000}{27} \approx 593 \ \text{cm}^3.
$$
:::

## Ce qu’il faut retenir

- $f'(a) = \lim_{h \to 0} \dfrac{f(a + h) - f(a)}{h}$ : c’est la pente de la tangente en $a$.
- Tangente en $a$ : $y = f'(a)(x - a) + f(a)$.
- Maîtriser le tableau des dérivées usuelles et les règles **somme, produit, quotient, composée**.
- $f' \geq 0$ (resp. $\leq 0$) sur $I$ $\Rightarrow$ croissante (resp. décroissante) ; $f'$ qui s’annule en changeant de signe $\Rightarrow$ extremum local.
- Toujours commencer par le **domaine** avant de dériver, et terminer par une conclusion **interprétée** (avec unités).
