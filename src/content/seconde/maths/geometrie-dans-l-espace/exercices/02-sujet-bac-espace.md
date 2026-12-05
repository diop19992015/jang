---
titre: Sujet type BAC — Géométrie dans l’espace
difficulte: 3
type: bac
annee: 2023
indices:
  - Utilise les vecteurs : directeurs pour les droites, normaux pour les plans.
  - Pour perpendiculaire à un plan, il faut deux droites concourantes.
  - Vérifie toujours qu'une droite "parallèle à un plan" n'est pas contenue dans ce plan.
---

## Énoncé

Dans un repère orthonormé $(O\,;\vec{i},\vec{j},\vec{k})$, on considère les points :
$A(0\,;0\,;0)$, $B(4\,;0\,;0)$, $C(4\,;3\,;0)$, $D(0\,;3\,;0)$, $A'(0\,;0\,;2)$, $B'(4\,;0\,;2)$, $C'(4\,;3\,;2)$, $D'(0\,;3\,;2)$.

Le volume $ABCDA'B'C'D'$ est un parallélépipède rectangle.

**Partie A — Positions relatives**

1. Donner un vecteur directeur de la droite $(A'C)$ et un vecteur directeur de la droite $(B'D)$.
2. Déterminer la nature de la position relative de ces deux droites (sécantes, parallèles ou gauches) et justifier.

**Partie B — Orthogonalité**

3. Montrer que la droite $(AA')$ est perpendiculaire au plan $(ABCD)$.
4. Déterminer si la droite $(A'C)$ est perpendiculaire au plan $(BDD'B')$, et justifier.

**Partie C — Parallélisme**

5. Déterminer si la droite $(A'B')$ est parallèle, sécante ou contenue dans le plan $(BDC)$, et justifier.

6. Les plans $(A'B'C'D')$ et $(ABCD)$ sont-ils parallèles ? Justifier.

## Solution

**Partie A**

**1.**

$$
\overrightarrow{A'C}=(4-0\,;3-0\,;0-2)=(4\,;3\,;-2)
$$

$$
\overrightarrow{B'D}=(0-4\,;3-0\,;0-2)=(-4\,;3\,;-2)
$$

**2.** Les vecteurs ne sont pas proportionnels (les rapports $4/(-4)=-1$ et $3/3=1$ diffèrent) : les droites ne sont pas parallèles. Cherchons un point commun : un point de $(A'C)$ s’écrit $M=(4t\,;3t\,;2-2t)$ et un point de $(B'D)$ s’écrit $M=(4-4s\,;3s\,;2-2s)$.

Égalité des $z$ : $2-2t=2-2s$ donne $t=s$. Égalité des $x$ : $4t=4-4t$ donne $t=\dfrac{1}{2}$ (et $y$ est alors cohérent : $3t=3s$).

Donc $t=s=\dfrac{1}{2}$ et il existe un point commun $M=(2\,;1{,}5\,;1)$, centre du parallélépipède. Les droites $(A'C)$ et $(B'D)$ sont donc **sécantes** en $M$.

**Partie B**

**3.** $\overrightarrow{AA'}=(0\,;0\,;2)$ est colinéaire au vecteur normal du plan $(ABCD)$ (qui est le plan $z=0$, de normal $(0\,;0\,;1)$). Plus explicitement, $AA'$ est perpendiculaire à deux droites concourantes du plan :

$$
\overrightarrow{AA'}\cdot\overrightarrow{AB}=(0\,;0\,;2)\cdot(4\,;0\,;0)=0,
\qquad
\overrightarrow{AA'}\cdot\overrightarrow{AD}=(0\,;0\,;2)\cdot(0\,;3\,;0)=0.
$$

$(AB)$ et $(AD)$ se rencontrent en $A$ : donc $(AA')\perp(ABCD)$.

**4.** $\vec{u}=\overrightarrow{A'C}=(4\,;3\,;-2)$ et le plan $(BDD'B')$ contient les deux droites concourantes $(BD)$ et $(BB')$ :

$$
\overrightarrow{BD}=(-4\,;3\,;0), \qquad \overrightarrow{BB'}=(0\,;0\,;2).
$$

Calculons :

$$
\vec{u}\cdot\overrightarrow{BD}=4\times(-4)+3\times3+(-2)\times0=-16+9=-7\neq0.
$$

Le premier produit scalaire n’est pas nul : $(A'C)$ n’est pas perpendiculaire à $(BD)$, donc elle n’est pas perpendiculaire au plan $(BDD'B')$.

**Conclusion :** $(A'C)$ **n’est pas** perpendiculaire au plan $(BDD'B')$ (il faudrait que les deux produits scalaires soient nuls ; le premier vaut $-7$).

**Partie C**

**5.** $\overrightarrow{A'B'}=(4\,;0\,;0)$. Les points $B(4\,;0\,;0)$, $D(0\,;3\,;0)$ et $C(4\,;3\,;0)$ ont tous $z=0$ : le plan $(BDC)$ est le plan horizontal $z=0$, de vecteur normal $\vec{n}=(0\,;0\,;1)$.

$$
\overrightarrow{A'B'}\cdot\vec{n}=(4\,;0\,;0)\cdot(0\,;0\,;1)=0.
$$

Donc $(A'B')$ est parallèle au plan $(BDC)$ ou contenu dans lui. Or $A'(0\,;0\,;2)$ a $z=2\neq0$ : $A'$ n’appartient pas au plan. La droite $(A'B')$ est donc **strictement parallèle** au plan $(BDC)$.

**6.** Le plan $(A'B'C'D')$ est le plan $z=2$ et $(ABCD)$ est le plan $z=0$. Ils ont le même vecteur normal $(0\,;0\,;1)$ et sont distincts : les plans sont **parallèles**.

On peut aussi le voir graphiquement : ce sont les deux faces supérieure et inférieure du parallélépipède rectangle.

:::remarque Ce que le correcteur attend
- Vecteurs directeurs corrects et confrontation (1,5 point).
- Existence du point commun justifiée par un système (1,5 points).
- Preuve de perpendicularité avec deux droites concourantes (1,5 points).
- Réponse négative argumentée pour la question 4 (1 point).
- Parallélisme de droite et plan avec vérification du non-appartenance (1 point).
:::
