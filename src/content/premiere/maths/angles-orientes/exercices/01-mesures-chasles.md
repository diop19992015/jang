---
titre: Mesures principales et relation de Chasles
difficulte: 1
type: entrainement
indices:
  - Pour la mesure principale, ajoute ou retranche des multiples de $2\pi$.
  - Pour Chasles, repère le sommet commun des deux angles à sommer.
  - Pense à convertir en radians si l'énoncé le demande.
---

## Énoncé

1. Déterminer la mesure principale des angles suivants dans $]-\pi\,;\pi]$ :
   - $\dfrac{11\pi}{6}$ ;
   - $-\dfrac{7\pi}{4}$ ;
   - $\dfrac{13\pi}{3}$.

2. Convertir en radians : $150°$ et $270°$.

3. Convertir en degrés : $\dfrac{5\pi}{6}$ et $\dfrac{\pi}{8}$.

Soient $O$, $A$, $B$, $C$ quatre points du plan tels que
$$
\widehat{(OA\,;OB)} = \frac{2\pi}{3} \qquad \text{et} \qquad \widehat{(OB\,;OC)} = -\frac{\pi}{6}.
$$

4. Calculer $\widehat{(OA\,;OC)}$.
5. Déterminer la mesure principale de $\widehat{(OA\,;OC)}$ dans $]-\pi\,;\pi]$.
6. Que vaut $\widehat{(OC\,;OA)}$ ?

## Solution

**1. Mesures principales** (dans $]-\pi\,;\pi]$).

*$\dfrac{11\pi}{6}$ :* $\dfrac{11\pi}{6} - 2\pi = \dfrac{11\pi}{6} - \dfrac{12\pi}{6} = -\dfrac{\pi}{6}$, qui appartient à $]-\pi\,;\pi]$.
$$
\boxed{-\frac{\pi}{6}}
$$

*$-\dfrac{7\pi}{4}$ :* $-\dfrac{7\pi}{4} + 2\pi = -\dfrac{7\pi}{4} + \dfrac{8\pi}{4} = \dfrac{\pi}{4}$.
$$
\boxed{\frac{\pi}{4}}
$$

*$\dfrac{13\pi}{3}$ :* $\dfrac{13\pi}{3} - 2\pi = \dfrac{13\pi}{3} - \dfrac{6\pi}{3} = \dfrac{7\pi}{3}$ (encore $> \pi$), puis $\dfrac{7\pi}{3} - 2\pi = \dfrac{\pi}{3}$.
$$
\boxed{\frac{\pi}{3}}
$$

**2. Degrés $\to$ radians.** Multiplions par $\dfrac{\pi}{180}$ :
$$
150° \times \frac{\pi}{180} = \frac{150\pi}{180} = \boxed{\frac{5\pi}{6}} \qquad 270° \times \frac{\pi}{180} = \frac{270\pi}{180} = \boxed{\frac{3\pi}{2}}
$$

**3. Radians $\to$ degrés.** Multiplions par $\dfrac{180}{\pi}$ :
$$
\frac{5\pi}{6} \times \frac{180}{\pi} = \frac{5 \times 180}{6} = \boxed{150°} \qquad \frac{\pi}{8} \times \frac{180}{\pi} = \boxed{22{,}5°}
$$

**4. Relation de Chasles.** Le sommet commun est $O$ :
$$
\widehat{(OA\,;OC)} \equiv \widehat{(OA\,;OB)} + \widehat{(OB\,;OC)} \equiv \frac{2\pi}{3} - \frac{\pi}{6} \ [2\pi].
$$
$$
\frac{2\pi}{3} - \frac{\pi}{6} = \frac{4\pi}{6} - \frac{\pi}{6} = \frac{3\pi}{6} = \frac{\pi}{2}.
$$
$$
\boxed{\widehat{(OA\,;OC)} \equiv \frac{\pi}{2} \ [2\pi]}
$$

**5.** $\dfrac{\pi}{2}$ appartient déjà à $]-\pi\,;\pi]$ : la mesure principale est
$$
\boxed{\frac{\pi}{2}}
$$

**6.** Inverser les vecteurs change le signe :
$$
\boxed{\widehat{(OC\,;OA)} \equiv -\frac{\pi}{2} \ [2\pi]}
$$

:::remarque Le bon réflexe
Chasles donne une égalité **modulo $2\pi$** : après chaque calcul, demandez-vous si le résultat doit être ramené dans l'intervalle des mesures principales — et vérifiez le **sens** des vecteurs.
:::
