---
titre: Sujet type BAC — Angles dans un cercle et similitudes
difficulte: 3
type: bac
indices:
  - Pour la partie A, utilise les angles inscrits qui interceptent le même arc BC.
  - Pour la partie B, montre que les triangles ABE et ADC sont semblables (angle en A commun, angles inscrits interceptant l'arc BD).
  - Pour la partie C, utilise le critère « un angle égal compris entre deux côtés proportionnels », puis le rapport k² pour les aires.
---

## Énoncé

**Partie A — Angles inscrits**

On considère un cercle $\mathcal{C}$ passant par trois points $A$, $B$ et $C$. On note $D$ un point de $\mathcal{C}$, distinct de $A$, situé du même côté de $(BC)$ que $A$, et $E$ un point de $\mathcal{C}$ situé de l'autre côté de $(BC)$.

1. Montrer que $\widehat{BDC} = \widehat{BAC}$.
2. Que vaut $\widehat{BAC} + \widehat{BEC}$ ? Justifier.

**Partie B — Puissance d'un point**

Dans les parties B et C, on considère une autre figure : un cercle $\Gamma$ et un point $A$ **extérieur** à $\Gamma$. Une sécante issue de $A$ coupe $\Gamma$ en $B$ puis en $C$ ; une autre sécante issue de $A$, distincte de la première, coupe $\Gamma$ en $D$ puis en $E$.

3. Montrer que les triangles $ABE$ et $ADC$ sont semblables, puis que $AB \times AC = AD \times AE$.
4. On donne $AB = 4$, $AC = 9$ et $AD = 3$. Calculer $AE$.

**Partie C — Similitude et aires**

5. Déduire de la question 3 que $\dfrac{AB}{AE} = \dfrac{AD}{AC}$, puis que les triangles $ABD$ et $AEC$ sont semblables.
6. Avec les valeurs de la question 4, donner le rapport de similitude $k$ qui fait passer du triangle $AEC$ au triangle $ABD$, puis le rapport de leurs aires. Que vaut l'aire de $ABD$ si celle de $AEC$ vaut $81$ ?

## Solution

**Partie A**

**1.** $A$ et $D$ sont deux points du cercle situés du même côté de la corde $[BC]$. Les angles inscrits $\widehat{BAC}$ et $\widehat{BDC}$ interceptent donc le **même arc** $BC$ (celui qui ne contient ni $A$ ni $D$). Deux angles inscrits qui interceptent le même arc sont égaux :

$$
\widehat{BDC} = \widehat{BAC}.
$$

**2.** $A$ et $E$ sont de part et d'autre de $(BC)$ : le quadrilatère $ABEC$ est **inscrit** dans $\mathcal{C}$, et $\widehat{BAC}$ et $\widehat{BEC}$ sont deux de ses angles opposés. Ils interceptent les deux arcs $BC$ complémentaires, dont les angles au centre ont pour somme $2\pi$ ; chaque angle inscrit valant la moitié de l'angle au centre correspondant :

$$
\widehat{BAC} + \widehat{BEC} = \frac{2\pi}{2} = \pi .
$$

Les angles opposés d'un quadrilatère inscrit sont **supplémentaires**. C'est la réciproque de ce résultat qui sert à démontrer que quatre points sont cocycliques.

**Partie B**

**3.** Comparons les triangles $ABE$ et $ADC$.

- Ils ont l'angle en $A$ en commun : $\widehat{BAE} = \widehat{DAC}$, car $B$ et $C$ sont sur une même demi-droite d'origine $A$, et $D$ et $E$ aussi.
- $\widehat{AEB} = \widehat{DEB}$ et $\widehat{ACD} = \widehat{BCD}$ sont deux angles inscrits dans $\Gamma$ qui interceptent le **même arc** $BD$ : ils sont égaux.

Les deux triangles ont deux angles égaux : ils sont **semblables**, avec la correspondance $A \leftrightarrow A$, $B \leftrightarrow D$, $E \leftrightarrow C$. Leurs côtés homologues sont proportionnels :

$$
\frac{AB}{AD} = \frac{AE}{AC}, \qquad \text{d'où} \qquad \boxed{AB \times AC = AD \times AE}.
$$

Ce produit est la **puissance** du point $A$ par rapport à $\Gamma$ : il ne dépend pas de la sécante choisie et vaut $AO^2 - R^2$, où $O$ et $R$ sont le centre et le rayon de $\Gamma$.

**4.** On applique l'égalité de la question 3 :

$$
4 \times 9 = 3 \times AE \qquad \text{d'où} \qquad AE = \frac{36}{3} = 12.
$$

Vérification : $AD = 3 < AE = 12$, cohérent avec l'ordre $A$, $D$, $E$ sur la sécante.

**Partie C**

**5.** En divisant les deux membres de $AB \times AC = AD \times AE$ par $AE \times AC$ (non nul), on obtient

$$
\frac{AB}{AE} = \frac{AD}{AC}.
$$

Les triangles $ABD$ et $AEC$ ont le même angle en $A$ : $\widehat{BAD} = \widehat{EAC}$ (c'est l'angle entre les deux sécantes). Cet angle est compris entre les côtés $AB$, $AD$ d'une part et $AE$, $AC$ d'autre part, qui sont **proportionnels**. Par le critère « un angle égal compris entre deux côtés proportionnels », les triangles sont **semblables** :

$$
ABD \sim AEC, \qquad \text{avec } A \leftrightarrow A,\; B \leftrightarrow E,\; D \leftrightarrow C .
$$

**6.** Le rapport de similitude qui fait passer de $AEC$ à $ABD$ est le rapport des côtés homologues :

$$
k = \frac{AB}{AE} = \frac{AD}{AC} = \frac{4}{12} = \frac{3}{9} = \frac{1}{3}.
$$

Le rapport des aires est le **carré** du rapport de similitude :

$$
\frac{\text{aire}(ABD)}{\text{aire}(AEC)} = k^2 = \frac{1}{9}.
$$

Si l'aire de $AEC$ vaut $81$, alors

$$
\text{aire}(ABD) = \frac{81}{9} = 9.
$$

:::methode Ce que le correcteur attend
- Partie A : citation du théorème de l'angle inscrit (même arc intercepté) et position des points par rapport à la corde.
- Partie B : deux angles égaux **justifiés** pour la similitude, puis passage à l'égalité des produits de longueurs.
- Partie C : critère de similitude cité avec l'angle **compris** entre les côtés proportionnels, puis rapport des aires $= k^2$ (erreur classique : donner $k$ au lieu de $k^2$).
:::

:::remarque Barème indicatif (10 points)
Partie A : 3 points (1,5 + 1,5). Partie B : 3 points (2 + 1). Partie C : 4 points (2 + 2).
:::
