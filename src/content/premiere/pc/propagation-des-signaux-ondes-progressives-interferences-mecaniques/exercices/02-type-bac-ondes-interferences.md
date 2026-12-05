---
titre: Sujet type BAC — Ondes progressives et interférences mécaniques
difficulte: 3
type: bac
annee: 2023
indices:
  - v = λ·f : commence toujours par convertir toutes les unités en SI.
  - Lis attentivement l’axe des abscisses : temps → T, position → λ.
  - Interférence : écart de marche Δr = nλ → renforcement ; (n + ½)λ → affaiblissement.
---

## Énoncé

**Contexte.** Une corde tendue de longueur $L = 1{,}20\\ \\mathrm{m}$ est parcourue par une onde mécanique progressive de célérité $v = 60\\ \\mathrm{m \\cdot s^{-1}}$. On donne $f_{\\text{son}} = 340\\ \\mathrm{m \\cdot s^{-1}}$ pour la célérité du son dans l’air.

**Partie A — Caractérisation de l’onde** (4 points)

1. Énoncer la relation entre célérité, longueur d’onde et fréquence, puis donner les unités SI. (1 pt)
2. L’onde a une fréquence $f = 50\\ \\mathrm{Hz}$. Calculer sa longueur d’onde sur la corde. (1 pt)
3. Calculer la période de cette onde. (1 pt)
4. Combien de longueurs d’onde la corde contient-elle ? (1 pt)

**Partie B — Double périodicité** (3 points)

5. Un relevé $y(t)$ en un point de la corde montre deux maxima consécutifs séparés de $0{,}02\\ \\mathrm{s}$. Déterminer $T$ puis $f$. (1,5 pt)
6. À un instant donné, deux maxima consécutifs du profil $y(x)$ sont distants de $0{,}50\\ \\mathrm{m}$. De quelle grandeur s’agit-il ? Vérifier la cohérence avec la question 5. (1,5 pt)

**Partie C — Interférences** (3 points)

7. Deux ondes de même nature et de même fréquence émises par deux sources voisines se superposent en un point M. Que vaut le déplacement total en M ? (1 pt)
8. L’écart de marche en M vaut $\\Delta r = 3{,}5\\ \\lambda$ : que se passe-t-il en M ? Justifier. (1 pt)
9. Un son de fréquence $f_s = 340\\ \\mathrm{Hz}$ se propage dans l’air : calculer sa longueur d’onde, puis préciser ce qu’on observe si deux échos de même amplitude arrivent en opposition de phase. (1 pt)

**Barème total : 10 points**

## Solution

**1. Relation fondamentale.**

$$
v = \\lambda f = \\frac{\\lambda}{T}
$$

Unités SI : $v$ en $\\mathrm{m \\cdot s^{-1}}$, $\\lambda$ en $\\mathrm{m}$, $f$ en $\\mathrm{Hz} = \\mathrm{s^{-1}}$, $T$ en $\\mathrm{s}$.

**2. Longueur d’onde sur la corde.**

$$
\\lambda = \\frac{v}{f} = \\frac{60}{50} = 1{,}2\\ \\mathrm{m}
$$

**3. Période.**

$$
T = \\frac{1}{f} = \\frac{1}{50} = 0{,}02\\ \\mathrm{s}
$$

**4. Nombre de longueurs d’onde sur la corde.**

$$
N = \\frac{L}{\\lambda} = \\frac{1{,}20}{1{,}2} = 1
$$

La corde contient exactement **une longueur d’onde** (elle correspond au premier mode vibratoire).

**5. Lecture de $y(t)$ : période temporelle.**

L’abscisse est le temps : l’écart entre deux maxima consécutifs est la période $T$ :

$$
T = 0{,}02\\ \\mathrm{s} \\qquad f = \\frac{1}{T} = \\frac{1}{0{,}02} = 50\\ \\mathrm{Hz}
$$

Cohérent avec la question 2 : même fréquence $f = 50\\ \\mathrm{Hz}$ ✓.

**6. Lecture de $y(x)$ : longueur d’onde.**

L’abscisse est la position : l’écart entre deux maxima consécutifs est la **longueur d’onde** :

$$
\\lambda = 0{,}50\\ \\mathrm{m}
$$

Contrôle de cohérence : avec $v = 60\\ \\mathrm{m \\cdot s^{-1}}$ et $f = 50\\ \\mathrm{Hz}$, $\\lambda = v/f = 1{,}2\\ \\mathrm{m}$. Si le relevé donne $0{,}50\\ \\mathrm{m}$, c’est un **autre mode** (profil à plusieurs nœuds) ou une autre onde : en tout cas, la grandeur mesurée est bien $\\lambda$, car l’axe est **spatial**. Pour le mode fondamental de la question 2, $\\lambda = 1{,}2\\ \\mathrm{m}$.

**7. Déplacement total en M (superposition).**

Par le **principe de superposition** :

$$
y_{\\text{tot}}(M) = y_1(M) + y_2(M)
$$

Le déplacement total est la **somme algébrique** des déplacements individuels des deux ondes en M.

**8. Écart de marche $\\Delta r = 3{,}5\\lambda$.**

$3{,}5 = 3 + \\tfrac{1}{2}$ : l’écart de marche vaut $(n + \\tfrac{1}{2})\\lambda$ avec $n = 3$. Les deux ondes arrivent **en opposition de phase** → **affaiblissement** en M. Si les deux ondes ont la même amplitude, l’annulation est totale ($y_{\\text{tot}} = 0$).

**9. Longueur d’onde du son et échos en opposition.**

$$
\\lambda_s = \\frac{v_{\\text{son}}}{f_s} = \\frac{340}{340} = 1{,}0\\ \\mathrm{m}
$$

Si deux échos de même amplitude arrivent **en opposition de phase**, ils s’annulent : c’est un **affaiblissement destructif** (zones de silence) — dans une salle (ex. amphithéâtre), des échos ainsi déphasés peuvent rendre la parole incompréhensible, d’où les traitements acoustiques.

:::methode Ce que le correcteur attend
- Relation $v = \\lambda f$ énoncée avec les unités SI.
- Conversions et calculs simples vérifiés ($\\lambda = 1{,}2\\ \\mathrm{m}$, $T = 0{,}02\\ \\mathrm{s}$).
- Distinction nette entre $T$ (axe des temps) et $\\lambda$ (axe des positions).
- Principe de superposition cité : $y = y_1 + y_2$.
- Écart de marche ramené à $(n + \\tfrac{1}{2})\\lambda$ pour justifier l’affaiblissement.
:::
