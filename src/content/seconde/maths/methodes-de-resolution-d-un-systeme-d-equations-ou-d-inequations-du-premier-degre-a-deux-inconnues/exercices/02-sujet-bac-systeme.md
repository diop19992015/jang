---
titre: Sujet type BAC — Système et région du plan
difficulte: 3
type: bac
indices:
  - Traduis d'abord chaque phrase de l'énoncé en équation ou inéquation.
  - Résous le système par addition quand les coefficients se prêtent à l'élimination.
  - Pour la région, trace les trois demi-plans et repère la zone commune.
---

## Énoncé

**Partie A — Mise en équation**

Une entreprise de confection à Dakar fabrique deux types de chemises : modèle A et modèle B. Chaque jour :

- l’atelier utilise **4 heures** pour un modèle A et **3 heures** pour un modèle B ;
- il dispose de **84 heures** de travail ;
- il produit **au total 25 chemises**.

On note $x$ le nombre de chemises modèle A et $y$ le nombre de modèles B.

1. Traduire le problème par le système suivant :

$$
\begin{cases} 4x+3y=84 \\ x+y=25 \end{cases}
$$

2. Résoudre ce système par la méthode d’addition.
3. Combien de chemises de chaque modèle sont fabriquées ?

**Partie B — Contrainte supplémentaire**

4. On impose en plus $x\geq 8$ et $y\geq 10$. Exprimer ces contraintes et déterminer le couple $(x\,;y)$ encore possible.

**Partie C — Région du plan**

5. Représenter graphiquement l’ensemble des points du plan vérifiant :

$$
\begin{cases} x\geq 0 \\ y\geq 0 \\ x+y\leq 6 \end{cases}
$$

Préciser la nature de la frontière (ligne pleine ou pointillée) et donner les coordonnées des sommets de la région obtenue.

## Solution

**Partie A**

**1.** Chaque chemise modèle A demande 4 h et chaque modèle B 3 h, soit un total de $4x+3y$ heures, qui doit valoir 84. Le nombre total de chemises est $x+y=25$. Le système est bien :

$$
\begin{cases} 4x+3y=84 \\ x+y=25 \end{cases}
$$

**2.** On multiplie la seconde équation par 3 :

$$
3x+3y=75.
$$

On soustrait cette équation à la première :

$$
(4x+3y)-(3x+3y)=84-75 \iff x=9.
$$

En reportant dans $x+y=25$ :

$$
9+y=25 \iff y=16.
$$

**3.** L’entreprise fabrique **9 chemises modèle A** et **16 chemises modèle B**.

Vérification : $4\times9+3\times16=36+48=84$ h et $9+16=25$ chemises. ✔

**Partie B**

**4.** Avec $x\geq8$ et $y\geq10$ :

- $x=9\geq8$ est vérifié ;
- $y=16\geq10$ est vérifié.

Le couple $(9\,;16)$ respecte les trois contraintes : il n’y a **rien à modifier**, la production peut être maintenue.

:::remarque Et si la contrainte était $x\geq12$ ?
Le système a une **seule** solution, $(9\,;16)$. Avec la contrainte $x\geq12$, ce couple ne conviendrait plus : le problème n’aurait alors **aucune solution** (avec $x=12$ et $y=13$, on aurait bien 25 chemises, mais $4\times12+3\times13=87$ heures, plus que les 84 disponibles).
:::

**Partie C**

**5.** On trace :

- la droite $x+y=6$ en **ligne pleine** (l’inégalité est $\leq$) ;
- les axes $x=0$ et $y=0$, également en ligne pleine ($\geq$).

Test de l’origine : $0+0=0\leq6$, vrai : la région contient l’origine. Avec $x\geq0$ et $y\geq0$, la région solution est le **triangle** (côtés compris) de sommets :

- $O(0\,;0)$,
- $A(6\,;0)$,
- $B(0\,;6)$.

Les sommets sont donc $(0\,;0)$, $(6\,;0)$ et $(0\,;6)$, et la frontière appartient à la solution (lignes pleines).

:::remarque Ce que le correcteur attend
- La traduction du texte en système (1,5 point).
- La résolution par addition avec vérification (1,5 point).
- Les résultats exprimés avec leur contexte (1 point).
- Le traitement des contraintes supplémentaires (1 point).
- La région tracée avec frontière correcte et sommets donnés (1,5 point).
:::
