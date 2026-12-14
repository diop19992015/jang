## Résolution de systèmes

:::formule Méthode d’addition
Multiplier les équations pour que la somme (ou la différence) élimine une inconnue, résoudre l’équation à une inconnue, puis revenir sur l’autre inconnue.
:::

:::formule Méthode de substitution
Isoler $y$ (ou $x$) dans une équation, substituer dans l’autre, résoudre, puis revenir chercher la seconde inconnue.
:::

:::remarque Cas particuliers
| Configuration | Conséquence |
| --- | --- |
| Pentes différentes | Une solution unique |
| Mêmes pentes, ordonnées à l’origine différentes | Aucune solution |
| Équations proportionnelles | Une infinité de solutions |
:::

## Régionnement

:::formule Droite frontière
L’équation $ax+by=c$ définit la frontière de la région $ax+by\leq c$ (ou $<$, $\geq$, $>$).

| Inégalité | Trait de la droite | Côté choisi |
| --- | --- | --- |
| $\leq$ ou $\geq$ | plein | inclut la droite |
| $<$ ou $>$ | discontinu | exclut la droite |
:::

:::methode Test de l’origine
Substituer $(0\,;0)$ dans $ax+by\leq c$ :
- si c’est vrai → la région contient l’origine ;
- sinon → la région est de l’autre côté.

Si $c=0$ (la droite passe par l’origine), choisir un autre point-test, par exemple $(1\,;0)$.
:::

:::remarque Système d’inéquations
La région admissible est l’**intersection** de toutes les régions : on ne garde que les points qui vérifient toutes les inéquations à la fois.
:::

## Programmation linéaire

:::formule Fonction objectif
$$
z=ax+by
$$

à maximiser ou minimiser sous des contraintes linéaires.
:::

:::formule Procédure
1. Représenter dans le plan toutes les contraintes (dont $x\geq0$, $y\geq0$ si présentes).
2. Déterminer les sommets du polygone admissible.
3. Calculer $z$ en chaque sommet.
4. Le plus grand $z$ (resp. le plus petit) est le maximum (resp. le minimum) — **atteint en un sommet**.
:::

:::remarque Exemple numérique
Contraintes : $x\geq0$, $y\geq0$, $x+y\leq6$, $2x+y\leq8$ ; objectif $z=3x+2y$.

Sommets : $O(0\,;0)$, $A(4\,;0)$, $B(2\,;4)$, $C(0\,;6)$.

| Sommet | $z=3x+2y$ |
| --- | --- |
| $O(0\,;0)$ | $0$ |
| $A(4\,;0)$ | $12$ |
| $B(2\,;4)$ | $14$ |
| $C(0\,;6)$ | $12$ |

Le maximum est $z=14$ en $B(2\,;4)$.
:::

:::erreur Points fréquents
- Oublier un sommet du polygone.
- Évaluer $z$ en un point qui n’est pas un sommet.
- Confondre maximum et minimum selon le signe des coefficients.
:::
