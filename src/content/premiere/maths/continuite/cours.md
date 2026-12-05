---
titre: Continuité
accroche: Continuité en un point, sur un intervalle · Prolongement par continuité · Théorème des valeurs intermédiaires
series: S2, S4, S5
ordre: 37
duree: 45
demo: false
objectifs:
  - Continuité en un point, sur un intervalle
  - Prolongement par continuité
  - Théorème des valeurs intermédiaires
---

:::remarque À quoi ça sert au BAC ?
La continuité est la porte d'entrée de l'analyse : elle permet de prolonger une fonction à un point singulier, d'affirmer qu'une fonction prend toutes les valeurs entre deux bornes (théorème des valeurs intermédiaires — très demandé pour « montrer qu'il existe $c$ tel que… ») et de justifier des passages à la limite dans les études de fonctions. Une question de continuité ou de TVI apparaît régulièrement, seule ou intégrée à une étude de fonction, pour 1 à 3 points.

:::

## Continuité en un point

:::definition Continuité en un point
Soit $f$ définie au voisinage de $a$. On dit que $f$ est **continue en $a$** si
$$
\lim_{x \to a} f(x) = f(a).
$$

Autrement dit : la limite existe, $f$ est définie en $a$, et ces deux valeurs coïncident.
:::

:::remarque Les trois conditions (toutes nécessaires)
1. $f$ est **définie en $a$** ;
2. $\lim\limits_{x \to a} f(x)$ **existe** (latérales égales) ;
3. la limite **vaut** $f(a)$.

Si l'une des trois échoue, $f$ n'est pas continue en $a$.
:::

:::exemple Un trou : $f(x) = \dfrac{x^2 - 1}{x - 1}$ en $x = 1$
- $f(1)$ : **non définie** (dénominateur nul) → pas continue en $1$ ;
- $\lim\limits_{x \to 1} f(x) = \lim\limits_{x \to 1} (x + 1) = 2$ existe.

La fonction admet un **trou** au point $(1\,;2)$. En posant $f(1) = 2$, elle deviendrait continue : c'est le **prolongement par continuité**.
:::

:::erreur Erreurs classiques
1. Dire « $f$ est continue parce que sa courbe se trace sans lever le crayon » : c'est une intuition, pas une définition (à l'écrit, écrire $\lim = f(a)$).
2. Vérifier seulement $\lim\limits_{x \to a} f(x) = f(a)$ sans préciser que la limite existe.
3. Confondre « continue en $a$ » et « dérivable en $a$ » : toute fonction dérivable en $a$ est continue en $a$, mais l'inverse est faux (ex. $|x|$ en $0$).
:::

## Fonctions continues

:::formule Théorème : fonctions continues
- Les fonctions **polynomiales** sont continues sur $\mathbb{R}$ ;
- $x \mapsto \dfrac{1}{x}$ est continue sur $\mathbb{R} \setminus \{0\}$ ;
- $x \mapsto \sqrt{x}$ est continue sur $[0\,;+\infty[$ ;
- $x \mapsto \ln x$ est continue sur $]0\,;+\infty[$ ;
- **Somme, produit, quotient** (dénominateur non nul) et **composition** de fonctions continues sont continues.
:::

:::methode Établir la continuité d'une fonction composée
1. Décomposer : $f = u \circ v$ (ou $u + v$, $u \times v$…) ;
2. dire que $u$ et $v$ sont continues (fonctions usuelles) ;
3. conclure par les propriétés de stabilité.

*Exemple :* $g(x) = \dfrac{\sqrt{x + 3}}{x - 2}$ : $\sqrt{x + 3}$ continue sur $[-3\,;+\infty[$, $x - 2$ polynomiale, quotient : $g$ est continue sur $[-3\,;2[ \cup ]2\,;+\infty[$.
:::

## Prolongement par continuité

:::definition Prolongement
Si $\lim\limits_{x \to a} f(x)$ existe mais que $f$ n'est pas définie en $a$ (ou $f(a)$ est différente), on peut **définir** $f(a) = \lim\limits_{x \to a} f(x)$ : la fonction prolongée est alors continue en $a$.
:::

:::exemple Exemple type
$f(x) = \dfrac{\sin 3x}{x}$ pour $x \neq 0$ : $\lim\limits_{x \to 0} \dfrac{\sin 3x}{x} = 3$ (équivalent $\sin 3x \sim 3x$). En posant $f(0) = 3$, $f$ est continue en $0$.
:::

## Théorème des valeurs intermédiaires

:::formule TVI (très important au BAC)
Soit $f$ continue sur un **intervalle** $[a\,;b]$, et $k$ un réel compris entre $f(a)$ et $f(b)$. Alors il existe **au moins un** $c \in [a\,;b]$ tel que
$$
f(c) = k.
$$
:::

:::methode Démonstration type « il existe une racine »
1. **Construire** une fonction $g$ continue (souvent $g(x) = f(x) - k$ ou une fonction issue du problème) sur un intervalle $[a\,;b]$ ;
2. **calculer** $g(a)$ et $g(b)$ ;
3. montrer que $k$ est **entre** $g(a)$ et $g(b)$ (signes contraires : $g(a) \times g(b) < 0$) ;
4. appliquer le TVI : « $g$ continue sur $[a\,;b]$, $g(a)$ et $g(b)$ de signes contraires, donc il existe $c$ tel que $g(c) = 0$ » ;
5. **conclure** en reformulant dans le langage de l'énoncé.
:::

:::exemple Racine de $x^3 + x - 1 = 0$
Posons $g(x) = x^3 + x - 1$, polynomiale donc continue sur $\mathbb{R}$. $g(0) = -1 < 0$ et $g(1) = 1 > 0$. Signes contraires sur $[0\,;1]$ : d'après le TVI, il existe $c \in [0\,;1]$ tel que $g(c) = 0$, donc l'équation admet au moins une solution dans $[0\,;1]$.
:::

:::piege Pièges du TVI
- L'existence est **au moins un** $c$ : le TVI ne prouve pas l'**unicité** (il faut une monotonicité pour ça).
- $f$ doit être continue sur **tout l'intervalle** $[a\,;b]$, pas seulement aux extrémités.
- Ne pas oublier de **préciser l'intervalle** dans la conclusion : « il existe $c \in [0\,;1]$ ».
:::

## Ce qu'il faut retenir

- $f$ continue en $a$ $\iff \lim\limits_{x \to a} f(x) = f(a)$ (les 3 conditions).
- Fonctions continues : polynômes, $1/x$ (hors $0$), $\sqrt{x}$ ($\geq 0$), $\ln x$ ($> 0$) ; stabilité par somme, produit, quotient, composition.
- Prolongement par continuité : poser $f(a) = \lim\limits_{x \to a} f(x)$ pour combler un trou.
- TVI : $f$ continue sur $[a\,;b]$ et $k$ entre $f(a)$ et $f(b)$ $\Rightarrow \exists\, c \in [a\,;b],\ f(c) = k$.
- Méthode « il existe une racine » : fonction continue, signes contraires aux extrémités, conclusion avec l'intervalle.
- Dérivable $\Rightarrow$ continue ; l'inverse est faux ($|x|$ en $0$).
