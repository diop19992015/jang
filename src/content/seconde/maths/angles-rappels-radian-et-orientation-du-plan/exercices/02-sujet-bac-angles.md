---
titre: Sujet type BAC — Angles et géométrie du cercle
difficulte: 3
type: bac
annee: 2023
indices:
  - Convertis systématiquement les angles en radians avant tout calcul de longueur.
  - Utilise le théorème de l'angle inscrit en identifiant bien l'arc soutendu.
  - Pour l'orientation, applique la relation de Chasles en conservant les signes.
---

## Énoncé

On considère un cercle de centre $O$ et de rayon $R=10$ cm. $A$, $B$ et $C$ sont trois points du cercle tels que l’angle au centre $\widehat{AOB}=120°$.

**Partie A — Arcs et secteurs**

1. Convertir $120°$ en radians.
2. Calculer la longueur de l’arc $[AB]$.
3. Calculer l’aire du secteur angulaire $AOB$.

**Partie B — Angle inscrit**

4. $C$ est un point du grand arc $AB$. Calculer la mesure de l’angle inscrit $\widehat{ACB}$.
5. $D$ est un point du petit arc $AB$. Calculer la mesure de $\widehat{ADB}$.
6. Déduire de ces deux résultats une propriété des quadrilatères inscriptibles.

**Partie C — Orientation**

7. On suppose que $\widehat{(OA\,;OB)}=+120°$ (sens direct). Déterminer $\widehat{(OB\,;OA)}$.
8. Si $\widehat{(OA\,;OC)}=250°$ et $\widehat{(OB\,;OC)}=130°$, vérifier la relation de Chasles : $\widehat{(OA\,;OC)}=\widehat{(OA\,;OB)}+\widehat{(OB\,;OC)}$.

## Solution

**Partie A**

**1.** Conversion :

$$
120°=\frac{120\pi}{180}=\frac{2\pi}{3} \text{ radians}.
$$

**2.** Longueur de l’arc avec $\theta=\dfrac{2\pi}{3}$ et $R=10$ :

$$
L=\theta R=\frac{2\pi}{3}\times10=\frac{20\pi}{3}\approx 20{,}9 \text{ cm}.
$$

**3.** Aire du secteur :

$$
S=\frac{1}{2}\theta R^2=\frac{1}{2}\times\frac{2\pi}{3}\times100=\frac{100\pi}{3}\approx 104{,}7 \text{ cm}^2.
$$

**Partie B**

**4.** L’angle au centre $\widehat{AOB}=120°$ soutend l’arc $[AB]$. $C$ étant sur le **grand** arc, l’angle inscrit $\widehat{ACB}$ soutend le même arc $[AB]$ que l’angle au centre :

$$
\widehat{ACB}=\frac{\widehat{AOB}}{2}=\frac{120°}{2}=60°.
$$

**5.** $D$ est sur le petit arc $[AB]$ : l’angle $\widehat{ADB}$ soutend l’arc complémentaire (le grand arc $AB$, qui mesure $360°-120°=240°$). Donc :

$$
\widehat{ADB}=\frac{240°}{2}=120°.
$$

On vérifie : $\widehat{ACB}+\widehat{ADB}=60°+120°=180°$.

**6.** Les points $A$, $C$, $B$, $D$ sont sur le cercle : $ACBD$ est un quadrilatère inscriptible et ses angles opposés $\widehat{C}$ et $\widehat{D}$ sont supplémentaires. C’est exactement la propriété des quadrilatères inscriptibles : **les angles opposés sont supplémentaires**.

**Partie C**

**7.** L’angle orienté de $OA$ vers $OB$ vaut $+120°$ : passer de $OB$ à $OA$ se fait dans le sens opposé :

$$
\widehat{(OB\,;OA)}=-\widehat{(OA\,;OB)}=-120°.
$$

**8.** La relation de Chasles s’écrit :

$$
\widehat{(OA\,;OC)}=\widehat{(OA\,;OB)}+\widehat{(OB\,;OC)}.
$$

On calcule d’abord $\widehat{(OA\,;OB)}$ à partir des données. Puisque $\widehat{(OA\,;OC)}=\widehat{(OA\,;OB)}+\widehat{(OB\,;OC)}$, on a :

$$
\widehat{(OA\,;OB)}=\widehat{(OA\,;OC)}-\widehat{(OB\,;OC)}=250°-130°=120°.
$$

Ce qui est cohérent avec le sens direct $+120°$ de la partie A. La relation demandée devient :

$$
250° \stackrel{?}{=} 120°+130° \quad \checkmark
$$

La relation de Chasles est donc vérifiée : découper un angle en deux en passant par une direction intermédiaire revient à additionner les mesures orientées.

:::remarque Ce que le correcteur attend
- Conversion en radians correcte (0,5 point).
- Longueur d’arc et aire de secteur avec formules et unités (1,5 point).
- Angle inscrit calculé par la moitié, avec distinction des deux arcs (1,5 points).
- Lien établi avec les quadrilatères inscriptibles (1 point).
- Angles orientés signés et vérification de Chasles (1,5 points).
:::
