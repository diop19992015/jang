---
titre: P3. Énergie cinétique
accroche: Translation et rotation · Moment d’inertie · Théorème de l’énergie cinétique
series: L2, S1, S2, S3, S4, S5, STIDD
ordre: 3
duree: 40
demo: false
objectifs:
  - Translation et rotation
  - Moment d’inertie
  - Théorème de l’énergie cinétique
---

## L’essentiel du chapitre

:::formule Énergie cinétique en translation
$$
E_{c} = \frac{1}{2} m \, v^{2}
$$

- $E_c$ en $\mathrm{J}$, $m$ en $\mathrm{kg}$, $v$ en $\mathrm{m \cdot s^{-1}}$.
- $E_c \geq 0$ ; si $v$ double, $E_c$ est multipliée par 4.
:::

:::formule Énergie cinétique de rotation
$$
E_{c,\text{rot}} = \frac{1}{2} I \, \omega^{2}
$$

- $I$ : moment d’inertie en $\mathrm{kg \cdot m^{2}}$ ; $\omega$ : vitesse angulaire en $\mathrm{rad \cdot s^{-1}}$.
:::

:::formule Moments d’inertie
| Solide | Axe | $I$ |
| --- | --- | --- |
| Disque / cylindre | axe de symétrie | $m R^{2} / 2$ |
| Tige fine | central, perpendiculaire | $m L^{2} / 12$ |
| Tige fine | en une extrémité | $m L^{2} / 3$ |
| Sphère pleine | central | $2 m R^{2} / 5$ |
:::

:::formule Roue sans glissement
$$
v = r \, \omega \qquad E_{c,\text{tot}} = \frac{1}{2} m v^{2} + \frac{1}{2} I \omega^{2}
$$
:::

:::formule Théorème de l’énergie cinétique
$$
W_{\text{total}} = \Delta E_{c} = \frac{1}{2} m \, v_{f}^{2} - \frac{1}{2} m \, v_{i}^{2}
$$

$W_{\text{total}}$ : travail de la **force totale**, en $\mathrm{J}$.
:::

## Méthode express

1. Calculer $E_c = \frac{1}{2} m v^2$ (vitesse en $\mathrm{m \cdot s^{-1}}$ !).
2. Rotation : identifier $I$ (tableau) puis $E_c = \frac{1}{2} I \omega^2$.
3. Problème « force → vitesse » : théorème $W_{\text{total}} = \Delta E_c$.
4. Calculer $W_{\text{total}}$ (toutes les forces) et égaler à $\frac{1}{2} m (v_f^2 - v_i^2)$.
5. Contrôler : $W_{\text{total}} > 0$ → accélération ; $W_{\text{total}} < 0$ → freinage.

:::erreur Les erreurs qui coûtent des points
1. Oublier $\frac{1}{2}$ dans $E_c$.
2. Vitesse en $\mathrm{km/h}$ non convertie ($v$ doit être en $\mathrm{m \cdot s^{-1}}$).
3. Utiliser une seule force au lieu de la **force totale** dans le théorème.
4. Confondre $I$ du disque ($mR^2/2$) et $I$ de la tige ($mL^2/12$).
5. Oublier le carré de $v_f$ et $v_i$ : $\Delta E_c \neq \frac{1}{2} m (v_f - v_i)^2$.
:::

## Vocabulaire

- **Énergie cinétique** $E_c$ : énergie du mouvement, $\frac{1}{2} m v^2$, en $\mathrm{J}$.
- **Moment d’inertie** $I$ : résistance à la rotation, $\mathrm{kg \cdot m^{2}}$.
- **Vitesse angulaire** $\omega$ : rotation par unité de temps, $\mathrm{rad \cdot s^{-1}}$.
- **Théorème de l’énergie cinétique** : $W_{\text{total}} = \Delta E_c$.
- **Force totale (résultante)** : somme vectorielle des forces.
- **Roulement sans glissement** : $v = r\omega$.
