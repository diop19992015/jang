## Composition de forces

:::formule Cas particuliers
$$
\text{Alignées même sens : } R = F_1 + F_2 \qquad \text{Sens opposés : } R = |F_1 - F_2|
$$

$$
\text{Perpendiculaires : } R = \sqrt{F_1^2 + F_2^2}
$$
:::

:::formule Règle du triangle (forces quelconques)
Tracer $\vec{F_1}$, puis $\vec{F_2}$ **à partir de la pointe** de $\vec{F_1}$ ; la jointure du départ à l’arrivée est $\vec{R}$. À l’échelle : $R$ (en $\mathrm{N}$) = longueur (en $\mathrm{cm}$) × valeur de l’échelle ($\mathrm{N/cm}$).
:::

:::remarque Forces quelconques non perpendiculaires
Au BAC, on traite souvent le cas **perpendiculaire** (Pythagore). Pour des angles autres que $90°$, on décompose : $R_x = F_1 + F_2\cos\theta$, $R_y = F_2\sin\theta$, puis $R = \sqrt{R_x^2 + R_y^2}$.
:::

:::formule Angle de la résultante
$$
\tan\alpha = \frac{R_y}{R_x}
$$

Ex. : $R_x = 30\ \mathrm{N}$, $R_y = 40\ \mathrm{N} \Rightarrow \alpha \approx 53{,}1°$.
:::

## Conditions d’équilibre

:::formule Les deux conditions
$$
\sum \vec{F} = \vec{0} \qquad \text{et} \qquad \sum M = 0
$$

- $\sum \vec{F} = \vec{0}$ : pas de translation (solide ne s’éloigne pas).
- $\sum M = 0$ : pas de rotation (solide ne tourne pas).
:::

:::formule Décomposition selon deux axes
$$
\sum F_x = 0 \qquad \sum F_y = 0
$$

| Force $\theta$ par rapport à $x$ | $F_x$ | $F_y$ |
| --- | --- | --- |
| $\theta$ | $F\cos\theta$ | $F\sin\theta$ |
| $0°$ | $F$ | $0$ |
| $90°$ | $0$ | $F$ |
:::

:::formule Exemple : plateau suspendu
Deux cordes à $30°$ de la verticale, $P = 19{,}6\ \mathrm{N}$ :

$$
\sum F_y = 2T\cos30° - P = 0 \Rightarrow T = \frac{19{,}6}{2 \times 0{,}866} \approx 11{,}3\ \mathrm{N}
$$

$\sum F_x$ : $T\sin30°$ gauche $= T\sin30°$ droite ✓ (composantes horizontales compensées).
:::

:::formule Exemple : forces concourantes en équilibre
Trois forces concourantes en équilibre → **triangle fermé** (construction bout à bout). Avec $F_1 = 30\ \mathrm{N}$, $F_2 = 40\ \mathrm{N}$ perpendiculaires, la troisième force doit valoir $\sqrt{30^2+40^2} = 50\ \mathrm{N}$ en sens inverse de la résultante.
:::

## Méthode d’équilibre : fiche récapitulative

1. **Solide** : quel corps étudie-t-on ? (nœud, objet, point d’application)
2. **Forces** : poids ($P = mg$, bas), tensions (le long des fils), réactions (perpendiculaires aux supports), frottements (opposés au mouvement).
3. **Axes** : $x$ horizontal, $y$ vertical ; décomposer chaque force.
4. **Équations** : $\sum F_x = 0$, $\sum F_y = 0$ (et $\sum M = 0$ si nécessaire).
5. **Résolution** : système d’équations, résultats avec unités.
6. **Vérification** : cohérence ($T > 0$), retomber sur un cas simple ($\theta = 0°$ donne $T = P/2$).

:::remarque Choix de l’axe pour un moment
Autour du point où se croisent deux forces **inconnues**, leur moment est nul : une seule équation $\sum M = 0$ suffit alors à trouver la troisième force. C’est le raccourci des sujets bien rédigés.
:::

## Tableau de contrôle

| Situation | Forces | Relation d’équilibre |
| --- | --- | --- |
| Objet au repos sur le sol | $P$ bas, $R$ haut | $R = P$ |
| Objet suspendu à un fil | $P$ bas, $T$ haut | $T = P$ |
| Deux cordes symétriques à $\theta$ | $2T$, $P$ | $2T\cos\theta = P$ |
| Boîte tirée horizontalement | $F$ avant, frottement $f$ arrière | $f = F$ |
| Trois forces concourantes équilibrées | $F_1$, $F_2$, $F_3$ | triangle fermé |

:::remarque Contrôle d’unité
Toutes les forces s’expriment en **newtons** ($\mathrm{N}$) : $P = m \cdot g$ avec $m$ en $\mathrm{kg}$ et $g = 9{,}8\ \mathrm{N/kg}$. Un résultat de « $50\ \mathrm{m}$ » ou « $50\ \mathrm{kg}$ » dans un bilan de forces signale une erreur : ce sont des forces, pas des longueurs ou des masses.
:::
