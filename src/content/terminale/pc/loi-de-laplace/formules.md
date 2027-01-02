## Force de Laplace

:::formule Expression
$$
\vec{F} = I\,\vec{L} \wedge \vec{B}, \qquad
F = B\,I\,L\,\sin\theta
$$

| Grandeur | Symbole | Unité SI |
| --- | --- | --- |
| Force | $F$ | N |
| Champ magnétique | $B$ | T |
| Courant | $I$ | A |
| Longueur du conducteur | $L$ | m |
| Angle fil / champ | $\theta$ | rad |

$$
1 \ \text{T·A·m} = 1 \ \text{N}
$$
:::

:::remarque Cas particuliers
- Fil perpendiculaire : $F = BIL$.
- Fil parallèle : $F = 0$.
- Fil incliné d’angle $\theta$ : $F = BIL\sin\theta$.
:::

## Couple sur une bobine

:::formule Couple moteur
$$
\mathcal{C} = N\,B\,I\,S\sin\alpha \qquad (\alpha \text{ = angle entre le vecteur surface, normal à la bobine, et } \vec{B})
$$

$$
\mathcal{C}_{\max} = N\,B\,I\,S \qquad (\text{champ parallèle au plan de la bobine}), \qquad \mathcal{C} = 0 \ (\text{plan perpendiculaire au champ})
$$

| Grandeur | Unité |
| --- | --- |
| $\mathcal{C}$ | N·m |
| $S$ (surface de la bobine) | m² |
| $N$ | sans unité |
:::

:::formule Relation force-couple (bobine rectangulaire $a \times b$)
Champ parallèle au plan de la bobine : les deux côtés de longueur $a$, perpendiculaires au champ, subissent des forces opposées $F = NBIa$, dont les droites d’action sont distantes de $b$ :
$$
\mathcal{C} = F \times b = N B I (a b) = N B I S
$$
:::

## Puissance et rendement

:::formule Puissance mécanique
$$
P_{\text{méc}} = \mathcal{C}\,\omega
\qquad
\omega = \frac{2\pi n}{60} \quad (n \text{ en tr·min}^{-1})
$$

$$
P_{\text{élec}} = U \times I
\qquad
\eta = \frac{P_{\text{méc}}}{P_{\text{élec}}} \times 100\,\%
$$
:::

:::formule Exemple chiffré
Un moteur de 24 V consomme 3 A et développe un couple de 0,40 N·m à 1 400 tr·min$^{-1}$ :
$$
\omega = \frac{2\pi \times 1\,400}{60} = 147 \ \text{rad·s}^{-1}
$$
$$
P_{\text{méc}} = \mathcal{C}\,\omega = 0{,}40 \times 147 = 59 \ \text{W}, \qquad
P_{\text{élec}} = U I = 24 \times 3 = 72 \ \text{W}
$$
$$
\eta = \frac{59}{72} \times 100\,\% = 82\,\%
$$

Les 13 W manquants se dissipent en chaleur (résistance des bobines et frottements) : le rendement reste toujours inférieur à 100 %.
:::

:::remarque Puissance en translation
Quand une force déplace un mobile : $P = F \cdot v$ (W). Par exemple $F = 100$ N à $v = 2$ m·s$^{-1}$ donne $P = 200$ W.
:::

## Haut-parleur

:::formule Force variable
$$
F(t) = N\,B\,L\,i(t)
$$

Le champ étant **radial**, le conducteur lui est toujours perpendiculaire : pas de facteur $\sin\theta$.

| Étape | Transformation |
| --- | --- |
| Signal électrique $i(t)$ | force $F(t) \propto i(t)$ |
| Force sur la bobine | mouvement de la membrane |
| Membrane | onde sonore dans l’air |
:::

:::formule Équation mécanique de la membrane
$$
m\,\frac{d^{2}x}{dt^{2}} + r\,\frac{dx}{dt} + k\,x = NBL\,i(t)
$$

Résonance pour $f_0 = \dfrac{1}{2\pi}\sqrt{\dfrac{k}{m}}$.
:::

:::remarque Comparaison moteur / haut-parleur
- **Moteur** : courant **continu** → couple **constant** → rotation **continue** (collecteur).
- **Haut-parleur** : courant **variable** → force **variable** → oscillation de translation de la membrane (pas de collecteur nécessaire).
Les deux découlent de la même loi de Laplace.
:::
