## Angle orienté

:::formule Définition
Rotation amenant un vecteur $\vec{u}$ sur un vecteur $\vec{v}$ :
- $\theta > 0$ : rotation **directe** (anti-horaire) ;
- $\theta < 0$ : rotation **indirecte** (horaire) ;
- angles équivalents : $\theta' = \theta + 2k\pi$ avec $k \in \mathbb{Z}$.
:::

:::formule Mesure principale
$$
\boxed{\theta \equiv \theta_0 \ [2\pi] \ \text{avec} \ \theta_0 \in\ ]-\pi\,;\,\pi] \ (\text{ou } [0\,;2\pi[)}
$$
:::

:::formule Passer de degrés à radians
$$
\text{rad} = \text{deg} \times \frac{\pi}{180} \qquad \text{deg} = \text{rad} \times \frac{180}{\pi}
$$

| Degrés | Radians | Degrés | Radians |
| --- | --- | --- | --- |
| $360°$ | $2\pi$ | $90°$ | $\dfrac{\pi}{2}$ |
| $180°$ | $\pi$ | $60°$ | $\dfrac{\pi}{3}$ |
| $120°$ | $\dfrac{2\pi}{3}$ | $45°$ | $\dfrac{\pi}{4}$ |
| $150°$ | $\dfrac{5\pi}{6}$ | $30°$ | $\dfrac{\pi}{6}$ |
:::

:::remarque Exercices de mesure principale
- $\dfrac{7\pi}{3} - 2\pi = \dfrac{\pi}{3}$ ;
- $-\dfrac{11\pi}{6} + 2\pi = \dfrac{\pi}{6}$ ;
- $420° - 360° = 60°$ ;
- $-30° + 360° = 330°$ (ou $-30°$ dans $]-180°\,;\,180°]$).
:::

## Relation de Chasles

:::formule Chasles (vecteurs)
$$
\boxed{\widehat{(\vec{u}\,;\,\vec{v})} + \widehat{(\vec{v}\,;\,\vec{w})} \equiv \widehat{(\vec{u}\,;\,\vec{w})} \ [2\pi]}
$$
:::

:::formule Chasles (points)
$$
\boxed{\widehat{(OA\,;\,OB)} + \widehat{(OB\,;\,OC)} \equiv \widehat{(OA\,;\,OC)} \ [2\pi]}
$$

Le sommet commun est la première lettre de chaque vecteur ; l'ordre des vecteurs donne le **signe**.
:::

:::formule Propriétés du signe
$$
\widehat{(AB\,;\,AC)} = -\,\widehat{(AC\,;\,AB)} \qquad \widehat{(AB\,;\,AB)} \equiv 0 \ [2\pi]
$$

Vecteurs colinéaires de même sens : angle $\equiv 0 \ [2\pi]$ ; de sens contraire : angle $\equiv \pi \ [2\pi]$.
:::

:::methode Méthode pour exploiter Chasles
1. Identifier le **sommet commun** (première lettre de chaque vecteur) ;
2. écrire la chaîne d'angles : $(\vec{u}\,;\,\vec{v}) + (\vec{v}\,;\,\vec{w}) \equiv (\vec{u}\,;\,\vec{w}) \ [2\pi]$ ;
3. isoler l'angle demandé ;
4. ramener à la **mesure principale** si l'énoncé le demande.
:::

:::exemple Exemple type
$\widehat{(OA\,;\,OB)} = \dfrac{2\pi}{3}$ et $\widehat{(OB\,;\,OC)} = \dfrac{\pi}{6}$, donc
$$
\widehat{(OA\,;\,OC)} = \frac{2\pi}{3} + \frac{\pi}{6} = \frac{5\pi}{6} \ [2\pi],
$$
et $\widehat{(OC\,;\,OA)} \equiv -\dfrac{5\pi}{6} \ [2\pi]$.
:::

:::piege Pièges classiques
- Chasles est une égalité **modulo $2\pi$** : écrire « $=$ » sans le préciser est insuffisant au BAC.
- Attention au sommet : $(AB\,;\,AC)$ a pour sommet $A$, pas $O$.
- Un angle géométrique est toujours $\geq 0$ : un résultat négatif doit être ramené dans l'intervalle demandé.
:::

## À mémoriser absolument

- $180° = \pi$ ; $90° = \dfrac{\pi}{2}$ ; $60° = \dfrac{\pi}{3}$ ; $45° = \dfrac{\pi}{4}$ ; $30° = \dfrac{\pi}{6}$.
- Mesure principale : un seul tour à retirer ou à ajouter, puis vérifier l'intervalle.
- Chasles avec le $[2\pi]$, toujours dans l'ordre des vecteurs.
- $\widehat{(AB\,;\,AC)} = -\widehat{(AC\,;\,AB)}$ : l'ordre change le signe.
