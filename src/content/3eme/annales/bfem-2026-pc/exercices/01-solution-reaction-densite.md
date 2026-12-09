---
titre: Sujet type BFEM — Solution, réaction et densité (d'après BFEM 2026)
difficulte: 2
type: bfem
annee: 2026
indices:
  - Pose d'abord la masse molaire du soluté avant de calculer la quantité de matière.
  - Équilibre l'équation-bilan, puis utilise la stœchiométrie pour passer d'un corps à l'autre.
  - La densité se calcule avec la masse molaire du gaz, jamais avec celle de l'eau.
---

## Énoncé

Une conserverie de **Thiès** fabrique des jus de fruits locaux. Pour préserver les bocaux, on injecte du dioxyde de carbone $\mathrm{CO_2}$ produit par réaction de l'acide chlorhydrique $\mathrm{HCl}$ sur du carbonate de calcium $\mathrm{CaCO_3}$.

**Données** : $M(\mathrm{Ca}) = 40$, $M(\mathrm{C}) = 12$, $M(\mathrm{O}) = 16$, $M(\mathrm{H}) = 1$, $M(\mathrm{Cl}) = 35{,}5$ (en g/mol) ; $V_m = 22{,}4\ \mathrm{L/mol}$ aux CNTP ; $M_{\text{air}} = 29\ \mathrm{g/mol}$.

1. Donne la formule du dioxyde de carbone, puis calcule sa masse molaire. *(1 pt)*
2. Écris l'équation-bilan de la réaction entre $\mathrm{CaCO_3}$ et $\mathrm{HCl}$ (produits : $\mathrm{CaCl_2}$, $\mathrm{H_2O}$ et $\mathrm{CO_2}$). *(1,5 pt)*
3. On verse de l'acide en excès sur 50 g de $\mathrm{CaCO_3}$ :
   a) Calcule la quantité de matière de $\mathrm{CaCO_3}$. *(1 pt)*
   b) Détermine le volume de $\mathrm{CO_2}$ obtenu dans les CNTP. *(1,5 pt)*
4. Calcule la densité du $\mathrm{CO_2}$ par rapport à l'air. *(1 pt)*

## Solution

**1.** Le dioxyde de carbone s'écrit $\mathrm{CO_2}$ (un atome de carbone, deux d'oxygène).

$$
M(\mathrm{CO_2}) = 12 + 2\times16 = 44\ \mathrm{g/mol}
$$

**2.** $\mathrm{CaCO_3}$ + $\mathrm{HCl}$ → $\mathrm{CaCl_2}$ + $\mathrm{H_2O}$ + $\mathrm{CO_2}$.
Il y a 2 atomes de chlore à droite : il faut $2\,\mathrm{HCl}$. Équation équilibrée :

$$
\mathrm{CaCO_3 + 2\,HCl \longrightarrow CaCl_2 + H_2O + CO_2}
$$

Vérification : Ca (1/1), C (1/1), O (3/3), H (2/2), Cl (2/2) ✓.

**3. a)** Masse molaire du carbonate :

$$
M(\mathrm{CaCO_3}) = 40 + 12 + 3\times16 = 100\ \mathrm{g/mol}
$$

$$
n(\mathrm{CaCO_3}) = \frac{50}{100} = 0{,}5\ \mathrm{mol}
$$

**b)** D'après l'équation, la réaction met en jeu $\mathrm{CaCO_3}$ et $\mathrm{CO_2}$ dans le rapport 1 : 1, donc $n(\mathrm{CO_2}) = 0{,}5$ mol (HCl en excès). Aux CNTP :

$$
V(\mathrm{CO_2}) = 0{,}5 \times 22{,}4 = 11{,}2\ \mathrm{L}
$$

**Réponse : 11,2 L de $\mathrm{CO_2}$.**

**4.** Densité du dioxyde de carbone :

$$
d = \frac{M(\mathrm{CO_2})}{M_{\text{air}}} = \frac{44}{29} \approx 1{,}52
$$

Le $\mathrm{CO_2}$ est donc **1,52 fois plus dense que l'air** : il se dépose au fond des bocaux (ce qui l'a d'ailleurs d'abord fait passer pour un gaz « lourd » dans les cours de physique).
