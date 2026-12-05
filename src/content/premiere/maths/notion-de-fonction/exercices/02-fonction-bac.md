---
titre: Sujet type BAC — Fonctions logarithmiques, parité et équations
difficulte: 3
type: bac
annee: 2023
indices:
  - Pour $D_f$, applique la règle du logarithme : l’argument doit être strictement positif pour chaque logarithme.
  - Avant tout calcul de parité, vérifie la symétrie du domaine.
  - Pour l’équation, utilise la formule $\ln a - \ln b = \ln\!\left(\dfrac{a}{b}\right)$ puis l’injectivité du logarithme.
  - Pour l’inéquation, comme $3 - x > 0$ sur le domaine, tu peux multiplier par $3 - x$ sans changer le sens.
---

## Énoncé

Soit $f$ la fonction définie par
$$
f(x) = \ln(x + 1) - \ln(3 - x).
$$

**Partie A — Ensemble de définition**

1. Déterminer l’ensemble de définition $D_f$ de $f$.

**Partie B — Parité**

2. Montrer que $f$ n’est ni pair ni impair.
3. Soit $g$ la fonction définie sur $D_g = \,]-1\,;\,1[$ par $g(x) = \ln(1 - x^2)$. Montrer que $g$ est paire et préciser une propriété du graphe de $g$.

**Partie C — Équation et inéquation**

4. Résoudre sur $D_f$ l’équation $f(x) = \ln 2$.
5. Déterminer l’ensemble $f(D_f)$ des images de $f$.
6. Résoudre sur $D_f$ l’inéquation $f(x) \leq 0$.

## Solution

**Partie A**

**1.** Les deux logarithmes doivent avoir un argument strictement positif :
- $\ln(x + 1)$ exige $x + 1 > 0$, soit $x > -1$ ;
- $\ln(3 - x)$ exige $3 - x > 0$, soit $x < 3$.

On prend l’**intersection** des deux conditions :
$$
\boxed{D_f = \,]-1\,;\,3[}
$$

*(2 points — 1 point par condition, 1 point pour l’intersection)*

**Partie B**

**2.** Pour tester la parité, il faut d’abord que le domaine soit symétrique par rapport à $0$. Or $2 \in D_f$ (car $-1 < 2 < 3$) mais $-2 \notin D_f$ (car $-2 < -1$).

Le domaine $D_f = \,]-1\,;\,3[$ n’est donc **pas symétrique** par rapport à l’origine : la condition préalable à la parité n’est pas remplie, et on conclut que **$f$ n’est ni pair ni impair**.

*(1 point)*

**3.** $D_g = \,]-1\,;\,1[$ est symétrique : si $x \in D_g$ alors $-x \in D_g$, car $-1 < x < 1 \iff -1 < -x < 1$. Pour tout $x \in D_g$ :
$$
g(-x) = \ln\big(1 - (-x)^2\big) = \ln(1 - x^2) = g(x).
$$

Donc $g(-x) = g(x)$ pour tout $x \in D_g$ : **$g$ est paire**. Par conséquent, son graphe est **symétrique par rapport à l’axe des ordonnées** (l’axe des abscisses).

*(1 point — 1/2 pour la symétrie du domaine et le calcul, 1/2 pour la conclusion)*

**Partie C**

**4.** Sur $D_f$, on utilise $\ln a - \ln b = \ln\!\left(\dfrac{a}{b}\right)$ (valable pour $a > 0$ et $b > 0$, c’est le cas ici) :
$$
f(x) = \ln\!\left(\frac{x + 1}{3 - x}\right).
$$

L’équation $f(x) = \ln 2$ devient :
$$
\ln\!\left(\frac{x + 1}{3 - x}\right) = \ln 2.
$$

La fonction $\ln$ étant **strictement croissante** (donc injective), on a égalité des arguments :
$$
\frac{x + 1}{3 - x} = 2.
$$

Comme $3 - x > 0$ sur $D_f$, on multiplie par $3 - x$ sans changer le sens :
$$
x + 1 = 2(3 - x) \quad \Longleftrightarrow \quad x + 1 = 6 - 2x \quad \Longleftrightarrow \quad 3x = 5.
$$

Donc $x = \dfrac{5}{3}$. On vérifie : $-1 < \dfrac{5}{3} < 3$, donc $\dfrac{5}{3} \in D_f$.

$$
\boxed{\left\{\frac{5}{3}\right\}}
$$

*(2 points — 1 point pour la transformation en équation sans logarithme, 1 point pour la solution vérifiée dans $D_f$)*

**5.** Posons $u = \dfrac{x + 1}{3 - x}$. On cherche les valeurs prises par $u$ quand $x$ varie dans $]-1\,;\,3[$ :

- si $x \to -1^+$, alors $u = \dfrac{x+1}{3-x} \to \dfrac{0^+}{4} = 0^+$ ;
- si $x \to 3^-$, alors $u \to \dfrac{4}{0^+} = +\infty$ ;
- $u$ est **strictement croissante** sur $D_f$ (numérateur croissant, dénominateur positif décroissant, quotient de deux positifs : on le vérifie en réécrivant $u = \dfrac{-(3-x) + 4}{3-x} = -1 + \dfrac{4}{3-x}$, qui croît puisque $\dfrac{4}{3-x}$ croît).

Ainsi $u$ prend toutes les valeurs de $]0\,;\,+\infty[$. Comme $\ln$ est croissante et bijective de $]0\,;\,+\infty[$ sur $\mathbb{R}$ :

$$
\boxed{f(D_f) = \mathbb{R}}
$$

*(2 points — 1 point pour l’étude de $\dfrac{x+1}{3-x}$, 1 point pour la conclusion $f(D_f) = \mathbb{R}$)*

**6.** Sur $D_f$, on a $f(x) = \ln\!\left(\dfrac{x + 1}{3 - x}\right)$, et $\ln t \leq 0 \iff 0 < t \leq 1$. L’inéquation $f(x) \leq 0$ équivaut donc à :
$$
0 < \frac{x + 1}{3 - x} \leq 1.
$$

**Étude de la partie gauche :** $\dfrac{x+1}{3-x} > 0$. Comme $3 - x > 0$ sur $D_f$, cela équivaut à $x + 1 > 0$, soit $x > -1$ : c’est déjà la définition du domaine, toujours vérifiée.

**Étude de la partie droite :** $\dfrac{x + 1}{3 - x} \leq 1$. En multipliant par $3 - x > 0$ (sens conservé) :
$$
x + 1 \leq 3 - x \quad \Longleftrightarrow \quad 2x \leq 2 \quad \Longleftrightarrow \quad x \leq 1.
$$

En croisant avec le domaine $x > -1$ :
$$
\boxed{f(x) \leq 0 \iff x \in \,]-1\,;\,1\,]}
$$

**Vérification :** $f(1) = \ln 2 - \ln 2 = 0$ $\checkmark$ ; $f(0) = \ln 1 - \ln 3 = -\ln 3 < 0$ $\checkmark$.

*(2 points — 1 point pour la réduction de l’inéquation, 1 point pour le domaine final avec la bonne parenthèse)*

:::methode Ce que le correcteur attend
- Chaque argument de logarithme traité **séparément**, puis intersection des conditions.
- Le test de parité précédé du **contrôle de la symétrie du domaine** : c’est le point de méthode primé du sujet.
- L’équation logarithmique ramenée à une équation **rationnelle** par l’injectivité de $\ln$, avec vérification finale dans $D_f$.
- L’inéquation traitée en **réduisant à un seul logarithme**, puis en utilisant la monotonicité de $\ln$ ; les multiplications par $3 - x$ justifiées par son signe positif.
- Des intervalles conclus avec la **bonne parenthèse** : $]-1\,;\,1\,]$ (le $-1$ exclu car hors domaine, le $1$ inclus car $f(1) = 0$).
:::
