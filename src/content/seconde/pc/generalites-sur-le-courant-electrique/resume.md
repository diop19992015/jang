---
titre: P2. Généralités sur le courant électrique
accroche: Circuit et symboles normalisés · Montages en série et en dérivation · Effets, sens et nature du courant
series: S1, S2, S3, S4, S5, STIDD
ordre: 12
duree: 30
demo: false
objectifs:
  - Circuit et symboles normalisés
  - Montages en série et en dérivation
  - Effets, sens et nature du courant
---

## L’essentiel du chapitre

:::formule Circuit électrique
Ensemble de dipôles reliés par des conducteurs en **boucle fermée** : **générateur** (pile, batterie) + **récepteurs** (lampe, résistor) + fils et interrupteur.
:::

:::formule Montages
| | Série | Dérivation |
| --- | --- | --- |
| Chemin | un seul | plusieurs branches |
| Courant | identique partout | $I = I_1 + I_2$ |
| Coupure d’un dipôle | tout s’arrête | les autres continuent |
| Exemple | guirlande ancienne | installation domestique |
:::

:::formule Effets du courant
1. **Thermique** : effet Joule (fer à repasser).
2. **Chimique** : électrolyse (eau, galvanoplastie).
3. **Magnétique** : champ magnétique (électroaimant).
:::

:::formule Sens conventionnel
À l’**extérieur** du générateur : de la borne **positive (+)** vers la borne **négative (−)**. À l’intérieur : de − vers +. Le sens **réel** des électrons est **opposé** au sens conventionnel.
:::

:::formule Intensité
$$
I = \frac{q}{t}
$$

$I$ en ampères ($\mathrm{A}$), $q$ en coulombs ($\mathrm{C}$), $t$ en secondes ($\mathrm{s}$).

Ex. : $q = 30\ \mathrm{C}$ en $t = 6\ \mathrm{s} \Rightarrow I = 30/6 = 5\ \mathrm{A}$.
:::

:::formule Nature du courant
- **Continu (CC)** : sens et intensité constants (pile, solaire).
- **Alternatif (CA)** : sens et intensité variables (réseau 230 V, 50 Hz).
:::

## Méthode express

1. Repérer le générateur et ses bornes : trait long = +, trait court = −.
2. Suivre le courant **+ → − à l’extérieur** ; dire si le circuit est **fermé**.
3. Déterminer le montage : un seul chemin → **série** ; plusieurs branches entre deux mêmes points → **dérivation**.
4. Pour les effets : chaleur → Joule ; réaction chimique → électrolyse ; aimant → effet magnétique.
5. Pour un calcul : $I = q/t$, remplacer avec les unités ($\mathrm{C}$, $\mathrm{s}$, $\mathrm{A}$) et arrondir.

:::erreur Les erreurs qui coûtent des points
1. Inverser le sens conventionnel dans les fils extérieurs (− vers +).
2. Confondre courant continu et alternatif.
3. Oublier l’unité $\mathrm{A}$ dans $I = q/t$.
4. Croire qu’en dérivation le courant est le même dans chaque branche : il se **partage**.
:::

## Vocabulaire

- **Circuit électrique** : boucle fermée de dipôles reliés.
- **Générateur** : dipôle qui fournit l’énergie (pile, batterie, solaire).
- **Récepteur** : dipôle qui consomme l’énergie (lampe, résistor, moteur).
- **Interrupteur** : élément qui ouvre ou ferme le circuit.
- **Série** : montage en un seul chemin. **Dérivation** : montage en parallèle.
- **Sens conventionnel** : + vers − à l’extérieur du générateur.
- **Courant continu / alternatif** : constant / variable dans le temps.
- **Ampère** ($\mathrm{A}$) : unité de l’intensité, $I = q/t$.
