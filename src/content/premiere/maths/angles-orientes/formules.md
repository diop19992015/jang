## Définitions

:::formule Angle orienté
Rotation amenant un vecteur $\vec{u}$ sur $\vec{v}$ :
- $\theta > 0$ : rotation **directe** (anti-horaire) ;
- $\theta < 0$ : rotation **indirecte** (horaire) ;
- angles équivalents : $\theta' = \theta + 2k\pi$, $k \in \mathbb{Z}$.
:::

:::formule Mesure principale
$$
\boxed{\theta \equiv \theta_0 \ [2\pi] \ \text{avec} \ \theta_0 \in\ ]-\pi\,;\pi] \ (\text{ou } [0\,;2\pi[)}
$$
:::

:::formule Passer de degrés à radians
$$
\text{rad} = \text{deg} \times \frac{\pi}{180} \qquad \text{deg} = \text{rad} \times \frac{180}{\pi}
$$

| Degrés | Radians | Degrés | Radians |
| --- | --- | --- | --- |
| $360°$ | $2\pi$ | $90°$ | $\dfrac{\pi}{2}$ |
| $180°$ | $\pi$ | $45°$ | $\dfrac{\pi}{4}$ |
| $120°$ | $\dfrac{2\pi}{3}$ | $60°$ | $\dfrac{\pi}{3}$ |
:::

:::remarque Mesures principales en exercice
- $\dfrac{7\pi}{3} - 2\pi = \dfrac{\pi}{3}$ ;
- $-\dfrac{5\pi}{4} + 2\pi = \dfrac{3\pi}{4}$ ;
- $420° - 360° = 60°$ ;
- $-30° + 360° = 330°$.
:::

## Relation de Chasles

:::formule Chasles (points $O$, $A$, $B$, $C$)
$$
\boxed{\widehat{(OA\,;OB)} + \widehat{(OB\,;OC)} \equiv \widehat{(OA\,;OC)} \ [2\pi]}
$$

$O$ est le sommet commun ; l'ordre des vecteurs donne le **signe**.
:::

:::formule Propriétés du signe
$$
\widehat{(AB\,;AC)} = -\,\widehat{(AC\,;AB)} \qquad \widehat{(AB\,;AB)} = 0 \ [2\pi]
$$

Vecteurs colinéaires de même sens : angle $\equiv 0 \ [2\pi]$ ; de sens contraire : $\equiv \pi \ [2\pi]$.
:::

:::methode Méthode pour exploiter Chasles
1. Identifier le **sommet commun** (première lettre de chaque vecteur) ;
2. écrire la chaîne d'angles : $(OA\,;OB) + (OB\,;OC) \equiv (OA\,;OC)$ ;
3. **modifie**r par $2\pi$ si l'énoncé demande une mesure principale ;
4. isoler l'angle demandé.
:::

:::exemple Exemple type
$\widehat{(OA\,;OB)} = \dfrac{2\pi}{3}$ et $\widehat{(AB\,;AC)} = \dfrac{\pi}{6}$ avec $O = A$ ? Non : si les sommets diffèrent, utiliser Chasles en points différents — ici on suppose $O$ sommet commun :
$$
\widehat{(OA\,;OC)} = \widehat{(OA\,;OB)} + \widehat{(OB\,;OC)} = \frac{2\pi}{3} + \frac{\pi}{6} = \frac{5\pi}{6} \ [2\pi].
$$
:::

:::piege Pièges
- Chasles est une égalité **modulo $2\pi$** : écrire « $=$ » sans précision est insuffisant au BAC.
- Attention aux sommets différents : $(AB\,;AC)$ a pour sommet $A$, pas $O$.
- Un angle géométrique est toujours $\geq 0$ : un résultat négatif doit être ramené dans l'intervalle.
:::
