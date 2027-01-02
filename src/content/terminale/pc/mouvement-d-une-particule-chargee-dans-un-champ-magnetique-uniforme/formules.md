## Constantes

:::formule Valeurs à connaître
| Grandeur | Symbole | Valeur |
| --- | --- | --- |
| Charge élémentaire | $e$ | $1{,}60 \times 10^{-19}$ C |
| Masse de l’électron | $m_e$ | $9{,}11 \times 10^{-31}$ kg |
| Masse du proton | $m_p$ | $1{,}67 \times 10^{-27}$ kg |
| Rapport $m_p/m_e$ | — | 1 836 |
:::

## Force de Lorentz

:::formule Expression vectorielle et scalaire
$$
\vec{F} = q\,\vec{v} \wedge \vec{B}, \qquad
F = |q|\,v\,B\,\sin\theta
$$

| Grandeur | Unité SI |
| --- | --- |
| $F$ | N |
| $q$ | C |
| $v$ | m·s$^{-1}$ |
| $B$ | T |
| $\theta$ | rad (ou °) |

Propriétés : $\vec{F} \perp \vec{v}$ et $\vec{F} \perp \vec{B}$ ; travail nul ; $F_{\max} = |q|vB$ pour $\theta = 90°$.
:::

:::remarque Sens de la force
Trois doigts de la main droite : pouce = $q\vec{v}$, index = $\vec{B}$, majeur = $\vec{F}$.
Charge négative : $q\vec{v}$ est opposé à $\vec{v}$, la force est inversée.
:::

## Mouvement circulaire

:::formule Rayon et période
$$
r = \frac{m\,v}{|q|\,B}
\qquad\qquad
T = \frac{2\pi r}{v} = \frac{2\pi m}{|q| B}
\qquad\qquad
\omega = \frac{|q|B}{m}
$$

Énergie cinétique liée au rayon :
$$
E_c = \frac{1}{2}mv^{2} = \frac{q^{2}B^{2}r^{2}}{2m}
$$
:::

:::formule Formules dérivées utiles
$$
v = \frac{|q|Br}{m}, \qquad
B = \frac{mv}{|q|r}, \qquad
m = \frac{|q|BT}{2\pi}, \qquad
T = \frac{2\pi r}{v}
$$

Spectrographe (accélération sous la tension $U$) : $v = \sqrt{\dfrac{2|q|U}{m}}$, $\quad R = \dfrac{1}{B}\sqrt{\dfrac{2mU}{|q|}}$. Filtre de vitesse : $v = E/B$.
:::

:::remarque Ce qu’il faut retenir sur $T$
$T = 2\pi m/(qB)$ : pour un champ donné, **toutes les particules de même masse et de même charge** font un tour dans le même temps, quelle que soit leur vitesse. En revanche, $r$ croît avec $v$ : les particules énergétiques décrivent de grands cercles.
:::

## Trajectoire hélicoïdale

:::formule Décomposition
$$
v_{\parallel} = v\cos\theta \ (\text{MRU le long de } \vec{B}),
\qquad
v_{\perp} = v\sin\theta \ (\text{cercle de rayon } r = mv_{\perp}/|q|B)
$$

$$
p = v_{\parallel}\,T = v\cos\theta \cdot \frac{2\pi m}{|q|B}
$$
:::

:::remarque Aurores polaires
Les particules solaires spiralent le long des lignes du champ magnétique terrestre vers les pôles : leur collision avec l’atmosphère émet la lumière des aurores.
:::

## Applications numériques

:::formule Exemple : proton dans un cyclotron
$B = 1{,}5$ T, $v = 1{,}0 \times 10^{7}$ m·s$^{-1}$ :
$$
r = \frac{m_p v}{eB} = \frac{1{,}67 \times 10^{-27} \times 1{,}0 \times 10^{7}}{1{,}60 \times 10^{-19} \times 1{,}5} = 7{,}0 \times 10^{-2} \ \text{m} = 7{,}0 \ \text{cm}
$$

$$
T = \frac{2\pi m_p}{eB} = \frac{2\pi \times 1{,}67 \times 10^{-27}}{1{,}60 \times 10^{-19} \times 1{,}5} = 4{,}4 \times 10^{-8} \ \text{s}
$$
:::

:::formule Déflexion dans une zone de champ de largeur $d$
Pour un faisceau qui entre perpendiculairement à la frontière de la zone (avec $d < r$), la déviation angulaire vérifie :
$$
\sin\alpha = \frac{d}{r} = \frac{d\,|q|B}{mv}
$$

Si $d \ll r$ : $\alpha \approx \dfrac{d}{r}$ (petit angle, en radians).
:::

:::remarque Ordre de grandeur
Un électron de 10 eV ($v \approx 1{,}9 \times 10^{6}$ m·s$^{-1}$) dans $B = 10^{-3}$ T : $r \approx 1{,}1$ cm. Un champ terrestre ($5 \times 10^{-5}$ T) dévie très faiblement les particules énergétiques : c’est la protection partielle offerte par la magnétosphère.
:::
