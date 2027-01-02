---
titre: Sujet type BAC — Racines carrées, parité et équations
difficulte: 3
type: bac
indices:
  - Pour $D_f$, chaque expression sous une racine carrée doit être positive ou nulle ; on prend l’intersection des conditions.
  - Avant tout calcul de parité, vérifie la symétrie du domaine.
  - Deux racines carrées sont égales si et seulement si les nombres sous les racines sont égaux.
  - Pour le sens de variation, regarde séparément $x \mapsto \sqrt{x + 1}$ et $x \mapsto -\sqrt{3 - x}$.
---

## Énoncé

Soit $f$ la fonction définie par
$$
f(x) = \sqrt{x + 1} - \sqrt{3 - x}.
$$

**Partie A — Ensemble de définition**

1. Déterminer l’ensemble de définition $D_f$ de $f$.

**Partie B — Parité**

2. Montrer que $f$ n’est ni paire ni impaire.
3. Soit $g$ la fonction définie sur $D_g = [-1\,;\,1]$ par $g(x) = \sqrt{1 - x^2}$. Montrer que $g$ est paire et en déduire une propriété de sa courbe.

**Partie C — Équation, variations et inéquation**

4. Résoudre sur $D_f$ l’équation $f(x) = 0$.
5. Étudier le sens de variation de $f$ sur $D_f$, puis déterminer l’ensemble $f(D_f)$ des images de $f$.
6. Résoudre sur $D_f$ l’inéquation $f(x) \leq 0$.

## Solution

**Partie A**

**1.** Les deux racines carrées doivent porter sur des nombres positifs ou nuls :
- $\sqrt{x + 1}$ exige $x + 1 \geq 0$, soit $x \geq -1$ ;
- $\sqrt{3 - x}$ exige $3 - x \geq 0$, soit $x \leq 3$.

On prend l’**intersection** des deux conditions :
$$
\boxed{D_f = [-1\,;\,3]}
$$

*(2 points — 1 point pour les deux conditions, 1 point pour l’intersection)*

**Partie B**

**2.** Pour tester la parité, il faut d’abord que le domaine soit symétrique par rapport à $0$. Or $2 \in D_f$ (car $-1 \leq 2 \leq 3$) mais $-2 \notin D_f$ (car $-2 < -1$).

Le domaine $D_f = [-1\,;\,3]$ n’est donc **pas symétrique** par rapport à $0$ : la condition préalable n’est pas remplie, et **$f$ n’est ni paire ni impaire**.

*(1 point)*

**3.** $D_g = [-1\,;\,1]$ est symétrique : si $-1 \leq x \leq 1$, alors $-1 \leq -x \leq 1$. Pour tout $x \in D_g$ :
$$
g(-x) = \sqrt{1 - (-x)^2} = \sqrt{1 - x^2} = g(x).
$$

Donc **$g$ est paire** : sa courbe est **symétrique par rapport à l’axe des ordonnées**. (C’est le demi-cercle de centre $O$ et de rayon $1$ situé au-dessus de l’axe des abscisses.)

*(1 point — 1/2 pour la symétrie du domaine et le calcul, 1/2 pour la conclusion)*

**Partie C**

**4.** Sur $D_f$ :
$$
f(x) = 0 \iff \sqrt{x + 1} = \sqrt{3 - x}.
$$

Deux nombres positifs ou nuls ont la même racine carrée si et seulement s’ils sont égaux :
$$
x + 1 = 3 - x \iff 2x = 2 \iff x = 1.
$$

On vérifie : $1 \in D_f$, et $f(1) = \sqrt{2} - \sqrt{2} = 0$.

$$
\boxed{S = \{1\}}
$$

*(2 points — 1 point pour l’équivalence, 1 point pour la solution vérifiée dans $D_f$)*

**5.** *Sens de variation.* Soient $a$ et $b$ dans $D_f$ avec $a < b$.
- $a + 1 < b + 1$ et la racine carrée est croissante, donc $\sqrt{a + 1} \leq \sqrt{b + 1}$ ;
- $3 - a > 3 - b$, donc $\sqrt{3 - a} \geq \sqrt{3 - b}$, c’est-à-dire $-\sqrt{3 - a} \leq -\sqrt{3 - b}$.

En additionnant, $f(a) \leq f(b)$. L’égalité demanderait les deux égalités à la fois, donc $a = b$ : elle est impossible. Ainsi $f(a) < f(b)$ : **$f$ est strictement croissante sur $[-1\,;\,3]$**.

*Ensemble des images.* $f(-1) = \sqrt{0} - \sqrt{4} = -2$ et $f(3) = \sqrt{4} - \sqrt{0} = 2$. La fonction $f$ est continue sur $[-1\,;\,3]$ (somme de fonctions continues) et strictement croissante : d’après le théorème des valeurs intermédiaires, elle prend une fois et une seule chaque valeur comprise entre $f(-1)$ et $f(3)$.

$$
\boxed{f(D_f) = [-2\,;\,2]}
$$

*(2 points — 1 point pour le sens de variation, 1 point pour $f(D_f)$)*

**6.** Sur $D_f$ :
$$
f(x) \leq 0 \iff \sqrt{x + 1} \leq \sqrt{3 - x}.
$$

Les deux nombres sous les racines sont positifs ou nuls et la racine carrée est strictement croissante sur $[0\,;\,+\infty[$, donc
$$
\sqrt{x + 1} \leq \sqrt{3 - x} \iff x + 1 \leq 3 - x \iff x \leq 1.
$$

En croisant avec le domaine $[-1\,;\,3]$ :
$$
\boxed{f(x) \leq 0 \iff x \in [-1\,;\,1]}
$$

**Vérification :** $f(0) = 1 - \sqrt{3} < 0$ $\checkmark$ ; $f(2) = \sqrt{3} - 1 > 0$ $\checkmark$. On retrouve aussi ce résultat avec la question 5 : $f$ est croissante et s’annule en $1$.

*(2 points — 1 point pour la réduction de l’inéquation, 1 point pour l’intervalle final)*

:::methode Ce que le correcteur attend
- Chaque racine carrée traitée **séparément**, puis intersection des conditions.
- Le test de parité précédé du **contrôle de la symétrie du domaine** : c’est le point de méthode central du sujet.
- L’équation et l’inéquation ramenées à des comparaisons sans racine, en justifiant que les nombres sous les racines sont positifs ou nuls.
- Le sens de variation démontré (comparaison de $f(a)$ et $f(b)$), puis l’ensemble des images donné par les valeurs aux bornes.
- Des intervalles conclus avec les **bons crochets** : $[-1\,;\,1]$ ($-1$ et $1$ inclus car $f$ y est définie et $f(1) = 0$).
:::
