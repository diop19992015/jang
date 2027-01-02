---
titre: pH, produit ionique et indicateurs colorés
difficulte: 1
type: entrainement
indices:
  - Part toujours de $K_w = [H^+][OH^-] = 10^{-14}$ à 25 °C.
  - Utilise $pH = -\log[H^+]$ et l’inverse $[H^+] = 10^{-pH}$.
  - Pour l’indicateur, compare le pH de virage au pH de la solution.
---

## Énoncé

On travaille à 25 °C, où $K_w = 1{,}0 \times 10^{-14}$ (mol·L$^{-1}$)$^2$.

On considère quatre solutions :
- **S1** : solution dont $[H^+] = 10^{-2}$ mol·L$^{-1}$ ;
- **S2** : solution dont $[OH^-] = 10^{-4}$ mol·L$^{-1}$ ;
- **S3** : solution de pH 11,0 ;
- **S4** : eau pure.

1. Calculer le pH de chacune des solutions S1, S2 et S3, puis indiquer la nature de chacune (acide, neutre ou basique).
2. Calculer $[OH^-]$ de S1 et $[H^+]$ de S2.
3. Rangement : classer les quatre solutions par ordre d’acidité décroissante.
4. On ajoute une goutte de bleu de bromothymol (virage de 6,0 à 7,6) dans chacune des solutions. Décrire les couleurs observées.
5. Expliquer pourquoi l’eau pure contient à la fois des ions $H_3O^+$ et des ions $OH^-$.

## Solution

**1. pH des solutions.**

- **S1** : $[H^+] = 10^{-2}$ mol·L$^{-1}$ → $pH = -\log 10^{-2} = 2{,}0$. Comme $pH < 7$, la solution est **acide**.
- **S2** : $[OH^-] = 10^{-4}$ mol·L$^{-1}$ → $pOH = 4{,}0$ → $pH = 14 - 4{,}0 = 10{,}0 > 7$ : solution **basique**.
- **S3** : $pH = 11{,}0 > 7$ : solution **basique**.
- **S4** (eau pure) : $[H^+] = [OH^-] = 10^{-7}$ mol·L$^{-1}$ → $pH = 7{,}0$, solution **neutre**.

**2. Concentrations complémentaires.**

Pour S1 :
$$
[OH^-] = \frac{K_w}{[H^+]} = \frac{10^{-14}}{10^{-2}} = 10^{-12}\ \text{mol·L}^{-1}
$$

Pour S2 :
$$
[H^+] = \frac{K_w}{[OH^-]} = \frac{10^{-14}}{10^{-4}} = 10^{-10}\ \text{mol·L}^{-1}
\quad (pH = 10{,}0\ \text{cohérent})
$$

**3. Classement par acidité décroissante.**

On compare les pH : plus le pH est petit, plus la solution est acide. Or $pH(\text{S1}) = 2{,}0 < pH(\text{S4}) = 7{,}0 < pH(\text{S2}) = 10{,}0 < pH(\text{S3}) = 11{,}0$ :

$$
\text{S1} > \text{S4} > \text{S2} > \text{S3} \quad (\text{acidité décroissante})
$$

S1 est la plus acide, S3 la plus basique (donc la moins acide).

**4. Couleurs avec le bleu de bromothymol.**

Le bleu de bromothymol est **jaune en milieu acide** (pH < 6,0), **bleu en milieu basique** (pH > 7,6), et de teinte intermédiaire (vert) dans sa zone de virage :
- **S1** (pH 2) : **jaune** (bien en dessous du virage) ;
- **S4** (pH 7) : **vert** (dans la zone de virage 6,0 – 7,6, couleur intermédiaire) ;
- **S2** (pH 10) et **S3** (pH 11) : **bleu** (bien au-dessus du virage).

**5. Présence simultanée des ions.**

L’eau s’ionise spontanément selon la réaction d’**autoprotolyse** : $2H_2O \rightleftharpoons H_3O^+ + OH^-$. L’équilibre, très déplacé vers la gauche, ne produit que $10^{-7}$ mol·L$^{-1}$ de chaque ion — mais il en produit **toujours autant de chaque sorte** : chaque molécule d’eau qui cède un proton (et devient $OH^-$) le donne à une autre molécule d’eau (qui devient $H_3O^+$). C’est pourquoi $[H^+] = [OH^-] = 10^{-7}$ mol·L$^{-1}$ dans l’eau pure, et pourquoi toute solution aqueuse contient les deux types d’ions, dans le rapport fixé par $K_w$.

:::remarque Contrôle
Les pH calculés (2,0 / 10,0 / 11,0 / 7,0) sont tous dans l’intervalle $[0; 14]$ et les concentrations complémentaires sont cohérentes avec $K_w$. Résultats vérifiés.
:::
