---
titre: Sujet type BAC — Système et problème d’optimisation
difficulte: 3
type: bac
indices:
  - Traduis chaque phrase de l’énoncé en une inéquation, avec les variables $x$ (aliments A) et $y$ (aliments B).
  - Trace les droites frontières et repère la zone admissible (elle est bornée grâce à $x \geq 0$, $y \geq 0$).
  - Calcule les coordonnées du point d’intersection des deux droites frontières, puis teste $S$ en tous les sommets.
---

## Énoncé

Une entreprise élève deux types de poulets, $A$ et $B$. Pour chaque catégorie, elle utilise deux aliments $N_1$ et $N_2$ selon le tableau suivant :

| | Aliment $N_1$ (sacs/semaine) | Aliment $N_2$ (sacs/semaine) | Profit (milliers de FCFA) |
| --- | --- | --- | --- |
| 100 poulets de type $A$ | 4 | 2 | 60 |
| 100 poulets de type $B$ | 2 | 6 | 80 |

L’entreprise dispose de **40 sacs** d’aliment $N_1$ et de **60 sacs** d’aliment $N_2$ par semaine. On note $x$ le nombre de centaines de poulets de type $A$ et $y$ celui du type $B$.

**Partie A — Mise en équation**

1. Traduire en inéquations les contraintes d’aliment $N_1$, d’aliment $N_2$, et la non-négativité des effectifs. Donner le système complet.

**Partie B — Zone admissible**

2. Tracer la zone admissible $D$ et préciser son nombre de sommets.
3. Calculer les coordonnées du point $I$ d’intersection des droites frontières $4x + 2y = 40$ et $2x + 6y = 60$.

**Partie C — Optimisation**

4. L’entreprise cherche à maximiser le profit
$$
S(x\,;\,y) = 60x + 80y \quad \text{(en milliers de FCFA)}.
$$
Calculer $S$ en chaque sommet de $D$ et dresser un tableau récapitulatif.
5. Conclure : combien de poulets de chaque type l’entreprise doit-elle élever pour maximiser le profit, et quel est ce profit maximal ?

## Solution

**Partie A**

**1.** Chaque centaine de type $A$ consomme $4$ sacs de $N_1$ : $x$ centaines consomment $4x$ sacs. Chaque centaine de $B$ consomme $2$ sacs de $N_1$. Le stock de $N_1$ vaut $40$ sacs :
$$
4x + 2y \leq 40.
$$

Pour l’aliment $N_2$ (stock de $60$ sacs) :
$$
2x + 6y \leq 60.
$$

Les effectifs ne sont pas négatifs :
$$
x \geq 0, \quad y \geq 0.
$$

Système complet :
$$
(D) : \begin{cases}
4x + 2y \leq 40 \\
2x + 6y \leq 60 \\
x \geq 0,\ y \geq 0
\end{cases}
$$

*(Barème : 2 points — 1 point par groupe d’inéquations correct.)*

**Partie B**

**2.** On trace les droites $d_1 : 4x + 2y = 40$, soit $y = -2x + 20$ (passant par $(0\,;\,20)$ et $(10\,;\,0)$), et $d_2 : 2x + 6y = 60$, soit $y = -\dfrac{1}{3}x + 10$ (passant par $(0\,;\,10)$ et $(30\,;\,0)$).

Le point $O(0\,;\,0)$ vérifie $0 \leq 40$ et $0 \leq 60$ : la zone est du côté de l’origine pour les deux droites (traits pleins, inéquations non strictes).

$D$ est le quadrilatère de sommets :
$$
O(0\,;\,0), \quad A(10\,;\,0), \quad I, \quad B(0\,;\,10).
$$

Il y a donc **4 sommets**.

*(Barème : 2 points — 1 point pour le tracé avec traits pleins, 1 point pour l’énumération des sommets.)*

**3.** On résout :
$$
\begin{cases}
4x + 2y = 40 & (1) \\
2x + 6y = 60 & (2)
\end{cases}
$$

On multiplie (2) par $2$ : $4x + 12y = 120$ $(2')$, puis on retranche (1) :
$$
(4x + 12y) - (4x + 2y) = 120 - 40 \quad \Longrightarrow \quad 10y = 80 \quad \Longrightarrow \quad y = 8.
$$

Dans (1) : $4x + 16 = 40$, donc $4x = 24$ et $x = 6$.

Donc $I(6\,;\,8)$. Vérification dans (2) : $2 \times 6 + 6 \times 8 = 12 + 48 = 60$ $\checkmark$.

*(Barème : 2 points — 1 point pour l’élimination, 1 point pour la solution vérifiée.)*

**Partie C**

**4.** On calcule $S(x\,;\,y) = 60x + 80y$ aux quatre sommets :

| Sommet | $S(x\,;\,y) = 60x + 80y$ | Valeur |
| --- | --- | --- |
| $O(0\,;\,0)$ | $60 \times 0 + 80 \times 0$ | $0$ |
| $A(10\,;\,0)$ | $60 \times 10 + 80 \times 0$ | $600$ |
| $I(6\,;\,8)$ | $60 \times 6 + 80 \times 8 = 360 + 640$ | $1\,000$ |
| $B(0\,;\,10)$ | $60 \times 0 + 80 \times 10$ | $800$ |

*(Barème : 2 points — 1 point pour le tableau complet, 1 point pour la comparaison.)*

**5.** La plus grande valeur de $S$ est $1\,000$, atteinte au sommet $I(6\,;\,8)$.

**Conclusion :** le profit maximal est de **1 000 milliers de FCFA**, soit $1\,000\,000$ FCFA par semaine, obtenu pour $x = 6$ et $y = 8$, c’est-à-dire en élevant **600 poulets de type A** et **800 poulets de type B**.

*(Barème : 2 points — 1 point pour la valeur maximale, 1 point pour la conclusion avec interprétation des variables.)*

:::methode Ce que le correcteur attend
- Chaque contrainte traduite **individuellement** depuis l’énoncé, avec les variables définies.
- La zone tracée avec des **traits pleins** (inéquations non strictes) et le point $O$ testé.
- Le point d’intersection obtenu par **résolution du système**, jamais à l’œil.
- Le tableau des sommets obligatoire : c’est lui qui justifie le maximum.
- La conclusion rédigée : valeur + unités + **conversion des variables** en centaines de poulets.
:::
