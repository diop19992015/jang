---
titre: P4. Énergie mécanique
accroche: Énergie potentielle de pesanteur · Énergie mécanique et sa conservation
series: L2
ordre: 4
duree: 40
demo: false
objectifs:
  - Énergie potentielle de pesanteur
  - Énergie mécanique et sa conservation
---

## L’essentiel du chapitre

:::formule Énergie potentielle de pesanteur
$$
E_{p} = m \, g \, z
$$

- $m$ en $\mathrm{kg}$, $g \approx 9{,}8\ \mathrm{m \cdot s^{-2}}$, $z$ en $\mathrm{m}$ (altitude depuis le niveau zéro), $E_p$ en $\mathrm{J}$.
- Seule la variation $m g \Delta z$ est indépendante du niveau zéro.
:::

:::formule Énergie cinétique (rappel)
$$
E_{c} = \frac{1}{2} m \, v^{2}
$$
:::

:::formule Énergie mécanique
$$
E_{m} = E_{c} + E_{p} = \frac{1}{2} m \, v^{2} + m \, g \, z
$$
:::

:::formule Conservation sans frottement
$$
E_{m,i} = E_{m,f} \qquad \frac{1}{2} m v_{i}^{2} + m g z_{i} = \frac{1}{2} m v_{f}^{2} + m g z_{f}
$$
:::

:::formule Avec frottements : dégradation
$$
E_{m,i} = E_{m,f} + Q, \qquad Q = E_{m,i} - E_{m,f}
$$

$Q$ : énergie dissipée en **chaleur** (toujours $Q \geq 0$).
:::

## Méthode express

1. Choisir le **niveau zéro** (le plus souvent le sol).
2. Identifier deux positions : initiale $i$ et finale $f$.
3. Remplir $E_c$, $E_p$, $E_m$ à chaque position (tableau si nécessaire).
4. Sans frottement : $E_{m,i} = E_{m,f}$ → isoler l’inconnue et calculer.
5. Avec frottements : $Q = E_{m,i} - E_{m,f} > 0$ (énergie thermique).

:::erreur Les erreurs qui coûtent des points
1. Oublier $g$ dans $E_p = m g z$.
2. Mélanger les niveaux zéro entre $i$ et $f$.
3. Écrire $E_{m,i} = E_{m,f}$ alors que les frottements sont présents : il faut $E_{m,i} = E_{m,f} + Q$.
4. Oublier le $\frac{1}{2}$ de $E_c$.
5. Vitesse en $\mathrm{km/h}$ au lieu de $\mathrm{m \cdot s^{-1}}$.
:::

## Vocabulaire

- **Énergie potentielle de pesanteur** $E_p$ : énergie liée à l’altitude, $m g z$.
- **Niveau zéro** : référence où $E_p = 0$ (choix libre).
- **Énergie cinétique** $E_c$ : énergie du mouvement, $\frac{1}{2} m v^2$.
- **Énergie mécanique** $E_m$ : somme $E_c + E_p$.
- **Conservation** : $E_{m,i} = E_{m,f}$ sans frottement.
- **Dégradation** : diminution de $E_m$ transformée en chaleur.
- **Force conservative** : force dont le travail ne dépend pas du chemin (pesanteur).
