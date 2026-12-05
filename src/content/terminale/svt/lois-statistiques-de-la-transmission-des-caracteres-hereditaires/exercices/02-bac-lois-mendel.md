---
titre: Sujet type BAC — Lois de Mendel et carte factorielle
difficulte: 3
type: bac
annee: 2023
indices:
  - Document 1 : vérifiez que le rapport F2 est bien 3:1, puis identifiez le génotype des parents.
  - Document 2 : utilisez le test-cross pour déduire le génotype du taureau.
  - Document 3 : calculez la distance par recombinés / total, puis additionnez les intervalles.
---

## Énoncé

**Document 1 — Ségrégation de la couleur des grains de mil.**

Un croisement entre des lignées pures donne :
- F1 : 100 % de grains à grain ambré ;
- F2 (F1 × F1) : 782 grains ambrés, 254 grains foncés.

**Document 2 — Croisement de recouvrement chez le bétail.**

Un taureau de robe claire (dominante) est croisé avec trois vaches de robe foncée (récessive) :
- avec la vache 1 : 8 descendants, tous de robe claire ;
- avec la vache 2 : 6 descendants, 3 clairs et 3 foncés ;
- avec la vache 3 : 9 descendants, 4 clairs et 5 foncés.

**Document 3 — Carte du chromosome portant les gènes A, B et C.**

Chez une espèce, $A > a$ (grain rond), $B > b$ (grain jaune). Croisement $AaBb \times aabb$ sur 1 000 descendants : 470 $AaBb$, 460 $aabb$ (parentaux) et 30 $Aabb$, 40 $aaBb$ (recombinants). Les gènes $B$ et $C$ sont distants de 15 cM sur la même carte, $A$ étant à 8 cM de $B$.

1. (3 pts) Analyser le document 1 : vérifier le rapport 3:1 par un calcul, puis en déduire le génotype des parents de la F1 et celui de la F1.
2. (3 pts) Analyser le document 2 : déduire le génotype du taureau en justifiant chaque croisement.
3. (3 pts) Analyser le document 3 : calculer la distance entre les gènes $A$ et $B$, puis entre $A$ et $C$ ; préciser l’ordre des gènes.
4. (1 pt) Justifier le rapport 3:1 du document 1 par un événement de la méiose.

## Solution

**1. Document 1.**

Total F2 : $782 + 254 = 1\,036$ grains. Si le rapport est 3:1, on attend $3/4 \times 1\,036 = 777$ ambrés et $1/4 \times 1\,036 = 259$ foncés. Les valeurs observées ($782$ et $254$) sont très proches des valeurs théoriques : l’écart est du simple hasard statistique, donc le rapport **3:1** est vérifié. Comme la F1 est uniforme (100 % ambré) et que le rapport est 3:1, le caractère ambré est **dominant** et les parents de la F1 étaient des **lignées pures croisées $AA \times aa$** : la F1 est donc forcément **$Aa$** (100 % hétérozygote).

**2. Document 2.**

La robe foncée étant récessive, les trois vaches sont $aa$ (elles ne peuvent transmettre qu’un allèle $a$). Le taureau est de phénotype clair : $A\_$.
- **Vache 1** : tous les descendants sont clairs ($Aa$) → aucun individu $aa$ n’apparaît : le taureau ne fournit que des gamètes $A$, donc il est **$AA$** (homozygote).
- **Vache 2** : 3 clairs ($Aa$) et 3 foncés ($aa$) → rapport 1:1 : le taureau produit des gamètes $A$ et $a$ en parts égales, donc il est **$Aa$** (hétérozygote). C’est le test-cross qui l’a révélé.
- **Vache 3** : 4 clairs ($Aa$) et 5 foncés ($aa$) → proche du rapport **1:1** : la proportion de descendants foncés ($aa$) prouve encore que le taureau transmet l’allèle $a$ à la moitié de sa descendance, ce qui confirme le génotype **$Aa$**. Deux croisements indépendants donnant le même rapport 1:1, la conclusion est solide : le taureau est bien **hétérozygote $Aa$**, alors que la vache 1 montrait qu’un $AA$ ne produit jamais de descendant récessif.

**3. Document 3.**

Recombinants : $30 + 40 = 70$ ; total : $1\,000$. Distance :
$$
d(A,B) = \frac{70}{1000} \times 100 = 7 \text{ cM} \approx 8 \text{ cM}
$$
(les écarts entre parents et recombinants sont dus au hasard). L’énoncé situe $A$ à $8$ cM de $B$ : cohérent. Les gènes $B$ et $C$ étant distants de $15$ cM sur la même carte, deux ordres sont a priori possibles ($A - B - C$ ou $C - B - A$ pour ce segment) : comme $A$ est plus proche de $B$ ($8$ cM) que $B$ de $C$ ($15$ cM), l’ordre déduit des distances est **$A - B - C$**, et $d(A,C) = 8 + 15 = \mathbf{23\ cM}$.

**4. Justification méiotique.**

Le rapport 3:1 est l’expression de la **loi de ségrégation** : pendant l’**anaphase I**, les deux chromosomes homologues portant $A$ et $a$ se séparent vers les pôles opposés ; chaque gamète ne reçoit qu’un seul allèle ($A$ ou $a$, au hasard, en parts égales). La rencontre aléatoire de ces gamètes au moment de la fécondation produit $1\,AA : 2\,Aa : 1\,aa$, d’où les $3/4$ de phénotype dominant et $1/4$ de phénotype récessif.

:::methode Ce que le correcteur attend
- Un **calcul** montrant que 3:1 est vérifié (valeurs théoriques comparées aux observées).
- Chaque conclusion de génotype **justifiée par le rapport de la descendance**, pas devinée.
- Les mots **anaphase I**, **ségrégation** et **gamètes équiprobables** dans la justification méiotique.
- La distance exprimée en **cM** avec la formule recombinés/total × 100.
:::
