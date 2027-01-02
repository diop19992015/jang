---
titre: Sujet type BAC — Lois de Mendel et carte factorielle
difficulte: 3
type: bac
indices:
  - Document 1 : vérifiez que le rapport F2 est bien 3:1, puis identifiez le génotype des parents.
  - Document 2 : utilisez le test-cross pour déduire le génotype du taureau.
  - Document 3 : calculez la distance par recombinés / total, puis additionnez les intervalles.
---

## Énoncé

**Document 1 — Ségrégation de la couleur des grains de mil.**

Un croisement entre des lignées pures donne :
- F1 : 100 % de grains ambrés ;
- F2 (F1 × F1) : 782 grains ambrés, 254 grains foncés.

**Document 2 — Test-cross chez le bétail.**

Un taureau de robe claire (dominante) est croisé avec trois vaches de robe foncée (récessive) :
- avec la vache 1 : 4 descendants, tous de robe claire ;
- avec la vache 2 : 6 descendants, 3 clairs et 3 foncés ;
- avec la vache 3 : 9 descendants, 4 clairs et 5 foncés.

**Document 3 — Carte du chromosome portant les gènes A, B et C.**

Chez une espèce, $A > a$ (grain rond), $B > b$ (grain jaune). Un double hétérozygote issu du croisement de lignées pures $[AB] \times [ab]$ est croisé avec un double récessif $aabb$. Sur 1 000 descendants : 470 ronds-jaunes, 460 ridés-verts, 30 ronds-verts et 40 ridés-jaunes. Par ailleurs, on sait que les gènes $B$ et $C$ sont distants de 15 cM et les gènes $A$ et $C$ de 22 cM.

1. (3 pts) Analyser le document 1 : vérifier le rapport 3:1 par un calcul, puis en déduire le génotype des parents de la F1 et celui de la F1.
2. (3 pts) Analyser le document 2 : déduire le génotype du taureau en justifiant, et expliquer le résultat obtenu avec la vache 1.
3. (3 pts) Analyser le document 3 : montrer que les gènes $A$ et $B$ sont liés, calculer leur distance, puis déduire l’ordre des gènes $A$, $B$ et $C$.
4. (1 pt) Justifier le rapport 3:1 du document 1 par un événement de la méiose.

## Solution

**1. Document 1.**

Total F2 : $782 + 254 = 1\,036$ grains. Si le rapport est 3:1, on attend $3/4 \times 1\,036 = 777$ ambrés et $1/4 \times 1\,036 = 259$ foncés. Les valeurs observées ($782$ et $254$) sont très proches des valeurs théoriques : l’écart est du simple hasard statistique, donc le rapport **3:1** est vérifié. Comme la F1 est uniforme (100 % ambré) et que le rapport est 3:1, le caractère ambré est **dominant** et les parents de la F1 étaient des **lignées pures croisées $AA \times aa$** : la F1 est donc forcément **$Aa$** (100 % hétérozygote).

**2. Document 2.**

La robe foncée étant récessive, les trois vaches sont $aa$ (elles ne peuvent transmettre qu’un allèle $a$). Le taureau est de phénotype clair : $A\_$.
- **Vaches 2 et 3** : 3 clairs et 3 foncés, puis 4 clairs et 5 foncés → des descendants foncés $aa$ apparaissent, dans un rapport proche de **1:1**. Chacun a reçu un allèle $a$ de sa mère et un allèle $a$ de son père : le taureau produit des gamètes $A$ et $a$ en parts égales, il est donc **hétérozygote $Aa$**. Un seul descendant foncé suffit à le prouver.
- **Vache 1** : 4 descendants, tous clairs. Pris seul, ce résultat pourrait faire croire à un taureau $AA$, mais il s’agit du **même taureau** : c’est le hasard. La probabilité que 4 descendants d’un croisement $Aa \times aa$ soient tous clairs est $(1/2)^4 = 1/16 \approx 6\,\%$. Un test-cross ne permet donc de conclure à l’homozygotie que sur un effectif suffisant.

**3. Document 3.**

Si les gènes étaient indépendants, le test-cross donnerait quatre phénotypes à $25\,\%$ chacun. Or les deux phénotypes **parentaux** (rond-jaune et ridé-vert) représentent $930$ descendants sur $1\,000$ ($93\,\%$) et les deux **recombinés** seulement $70$ ($7\,\%$) : les gènes $A$ et $B$ sont **liés** (génotype du double hétérozygote : $\frac{AB}{ab}$), et les recombinés proviennent de crossing-over en prophase I.
$$
d(A,B) = \frac{30 + 40}{1000} \times 100 = 7 \text{ cM}
$$
Ordre des gènes : $d(A,B) + d(B,C) = 7 + 15 = 22$ cM $= d(A,C)$. Le gène $B$ est donc situé **entre** $A$ et $C$ : l’ordre est **$A - B - C$**.

**4. Justification méiotique.**

Le rapport 3:1 est l’expression de la **loi de ségrégation** : pendant l’**anaphase I**, les deux chromosomes homologues portant $A$ et $a$ se séparent vers les pôles opposés ; chaque gamète ne reçoit qu’un seul allèle ($A$ ou $a$, au hasard, en parts égales). La rencontre aléatoire de ces gamètes au moment de la fécondation produit $1\,AA : 2\,Aa : 1\,aa$, d’où les $3/4$ de phénotype dominant et $1/4$ de phénotype récessif.

:::methode Points clés
- Un **calcul** montrant que 3:1 est vérifié (valeurs théoriques comparées aux observées).
- Chaque conclusion de génotype **justifiée par le rapport de la descendance**, pas devinée.
- Les mots **anaphase I**, **ségrégation** et **gamètes équiprobables** dans la justification méiotique.
- La distance exprimée en **cM** avec la formule recombinés/total × 100.
:::
