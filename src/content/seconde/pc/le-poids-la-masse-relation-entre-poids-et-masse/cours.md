---
titre: P6. Le poids – La masse – Relation entre poids et masse
accroche: Masse, masse volumique, densité · Relation P = m·g · Mouvement des planètes et des satellites
series: L1a, L1b, L'1, L2, LA, S1, S2, S3, S4, S5, STIDD
ordre: 6
duree: 60
demo: false
objectifs:
  - Masse, masse volumique, densité
  - Relation P = m·g
  - Mouvement des planètes et des satellites
---

:::remarque À quoi ça sert au BAC ?
Le poids et la masse sont la porte d’entrée de la mécanique au BFEM et au BAC : calculer $P = m \cdot g$, distinguer masse (kg) et poids (N), manier masse volumique et densité, comprendre pourquoi les planètes tournent. Ces points reviennent presque chaque année et sont les plus sûrs de la partie mécanique.
:::

## La masse

:::definition Masse
La **messe** d’un corps est une grandeur mesurant la **quantité de matière** de ce corps et son inertie (résistance au changement de mouvement). Elle s’exprime en **kilogrammes** ($\mathrm{kg}$).
:::

:::remarque Masse et inertie
La masse traduit l’**inertie** : plus un corps est massif, plus il est difficile de le mettre en mouvement ou d’arrêter son mouvement. Deux corps de masses différentes, soumis à la même force, n’auront pas la même accélération.
:::

:::exemple Des masses du quotidien
- Un œuf : $m \approx 0{,}06\ \mathrm{kg}$ (60 g) ;
- une bouteille d’eau de $1{,}5\ \mathrm{L}$ : $m \approx 1{,}5\ \mathrm{kg}$ ;
- un élève de 4ᵉ : $m \approx 50\ \mathrm{kg}$ ;
- un bus : $m \approx 10\ 000\ \mathrm{kg}$ (10 t).
:::

:::erreur Attention
La masse ne change **jamais** avec le lieu : un objet de $2\ \mathrm{kg}$ à Dakar pèse moins qu’à Paris, mais il pèse toujours $2\ \mathrm{kg}$ de matière. Seul le **poids** varie selon la valeur de $g$.
:::

## La masse volumique et la densité

:::definition Masse volumique
La **masse volumique** $\rho$ (rho) est le rapport entre la masse d’un corps et son volume :

$$
\rho = \frac{m}{V}
$$

- $\rho$ : masse volumique en kilogrammes par mètre cube ($\mathrm{kg/m^3}$) ;
- $m$ : masse en kilogrammes ($\mathrm{kg}$) ;
- $V$ : volume en mètres cubes ($\mathrm{m^3}$).
:::

:::formule Formules déduites
$$
m = \rho \cdot V \qquad \qquad V = \frac{m}{\rho}
$$

:::

:::exemple Quelques masses volumiques
| Matière | $\rho$ ($\mathrm{kg/m^3}$) |
| --- | --- |
| Eau | $1000$ |
| Acier | $7800$ |
| Aluminium | $2700$ |
| Bois (pin) | $\approx 500$ |
| Or | $19\ 300$ |

Exemple : un bloc d’acier de $V = 0{,}002\ \mathrm{m^3}$ (2 L) :

$$
m = \rho \cdot V = 7800 \times 0{,}002 = 15{,}6\ \mathrm{kg}
$$
:::

:::definition Densité
La **densité** $d$ (ou densité relative) d’une substance est le rapport de sa masse volumique à celle de l’eau (à $4°\mathrm{C}$) :

$$
d = \frac{\rho_{\text{substance}}}{\rho_{\text{eau}}} \qquad \text{avec} \qquad \rho_{\text{eau}} = 1000\ \mathrm{kg/m^3}
$$

La densité est **sans unité**. Ex. : $d_{\text{eau}} = 1$, $d_{\text{acier}} = 7{,}8$, $d_{\text{bois}} = 0{,}5$.
:::

:::remarque Interpréter une densité
- $d > 1$ : le corps **coule** dans l’eau (acier, pierre) ;
- $d < 1$ : le corps **flotte** (bois, liège, glace : $d \approx 0{,}92$).

C’est le principe de l’archimédisme et de la navigation : un bateau en acier a une densité globale $< 1$ grâce à sa forme creuse.
:::

:::erreur Les erreurs qui coûtent des points
1. Donner une unité à la densité (elle est sans unité) ou confondre densité et masse volumique.
2. Oublier les conversions de volume : $1\ \mathrm{L} = 10^{-3}\ \mathrm{m^3}$ et $1\ \mathrm{cm^3} = 10^{-6}\ \mathrm{m^3}$.
3. Utiliser $\rho$ en $\mathrm{g/cm^3}$ sans convertir ($1\ \mathrm{g/cm^3} = 1000\ \mathrm{kg/m^3}$).
:::

## Le poids et la relation P = m·g

:::definition Poids
Le **poids** $P$ d’un corps est la force d’attraction exercée par la Terre (ou un autre astre) sur ce corps. Il s’exprime en **newtons** ($\mathrm{N}$).
:::

:::formule Relation entre poids et masse
$$
P = m \cdot g
$$

- $P$ : poids en newtons ($\mathrm{N}$) ;
- $m$ : masse en kilogrammes ($\mathrm{kg}$) ;
- $g$ : constante de la pesanteur, $g = 9{,}8\ \mathrm{N/kg}$ (on retient souvent $g \approx 10\ \mathrm{N/kg}$).
:::

:::formule Formules déduites
$$
m = \frac{P}{g} \qquad \qquad g = \frac{P}{m}
$$

:::

:::exemple Calculer un poids
Un élève de $m = 50\ \mathrm{kg}$ :

$$
P = m \cdot g = 50 \times 9{,}8 = 490\ \mathrm{N}
$$

Un bidon d’eau de $10\ \mathrm{kg}$ : $P = 10 \times 9{,}8 = 98\ \mathrm{N}$.
:::

:::methode Résoudre un problème avec P = m·g
1. Écrire les données avec leurs unités ($m$ en $\mathrm{kg}$, sinon convertir : $1\ \mathrm{g} = 10^{-3}\ \mathrm{kg}$, $1\ \mathrm{t} = 1000\ \mathrm{kg}$).
2. Écrire la formule $P = m \cdot g$ avec $g = 9{,}8\ \mathrm{N/kg}$.
3. Remplacer et calculer, avec l’unité $\mathrm{N}$.
4. Vérifier l’ordre de grandeur : un objet de $1\ \mathrm{kg}$ pèse $\approx 10\ \mathrm{N}$.
:::

:::erreur Les erreurs qui coûtent des points
1. Confondre **masse** ($\mathrm{kg}$) et **poids** ($\mathrm{N}$) : « l’objet pèse $2\ \mathrm{kg}$ » est faux, il pèse $19{,}6\ \mathrm{N}$.
2. Oublier de convertir les grammes en kilogrammes ($500\ \mathrm{g} = 0{,}5\ \mathrm{kg}$).
3. Écrire $P = m/g$ ou $P = m + g$.
4. Oublier l’unité $\mathrm{N}$ dans le résultat.
:::

:::piege Poids nul ?
Dans l’espace (Station spatiale), $g$ y est presque nul : les objets « flottent ». Leur masse, elle, n’a pas changé — il faudrait la même force pour les faire accélérer. « Flotter » ne signifie pas « ne plus avoir de masse ».
:::

## Le mouvement des planètes et des satellites

:::definition Forces gravitationnelles
Tous les corps s’attirent mutuellement. La **force de gravitation** entre deux masses :

- dépend des **masses** (plus elles sont grandes, plus l’attaction est forte) ;
- diminue avec la **distance** (très rapidement : en $1/d^2$).
:::

:::formule Pourquoi les planètes tournent ?
$$
\text{Attraction Terre–Lune} = \text{force centripète qui maintient la Lune sur son orbite}
$$

La Lune, « lancée » latéralement, serait retombée sur la Terre ; l’attraction terrestre dévie sans cesse sa trajectoire : elle **tombe en permanence autour de la Terre** sans l’atteindre → **orbite circulaire**.
:::

:::remarque Satellites artificiels
Un satellite (comme les satellites de télécommunications au-dessus du Sénégal) reste en orbite parce que sa vitesse est exactement celle qui équilibre l’attraction terrestre : s’il allait plus vite, il s’échapperait ; plus lentement, il retomberait. Les satellites géostationnaires tournent en $24\ \mathrm{h}$, comme la Terre : ils semblent immobiles dans le ciel, idéaux pour les antennes de télévision.
:::

:::formule Poids et astres
$$
P_{\text{astre}} = m \cdot g_{\text{astre}}
$$

Sur la Lune, $g \approx 1{,}6\ \mathrm{N/kg}$ : un objet de $50\ \mathrm{kg}$ y pèse seulement $80\ \mathrm{N}$ (contre $490\ \mathrm{N}$ sur Terre). Sa **masse**, elle, reste $50\ \mathrm{kg}$.
:::

:::remarque Sur Saturne…
Sur Saturne, $g \approx 10{,}4\ \mathrm{N/kg}$ : le poids y est presque le même qu’ici, mais le « poids apparent » varie selon la densité du milieu (un nageur y flotterait presque). Cela illustre la différence entre poids, masse et poussée d’Archimède.
:::

## Ce qu’il faut retenir

- **Masse** $m$ : quantité de matière, en $\mathrm{kg}$, **ne change pas** selon le lieu ; traduit l’inertie.
- **Poids** $P = m \cdot g$ : force en $\mathrm{N}$, avec $g = 9{,}8\ \mathrm{N/kg}$ ; il varie selon l’astre.
- **Masse volumique** $\rho = m/V$ en $\mathrm{kg/m^3}$ ; **densité** $d = \rho/1000$ sans unité ; $d > 1$ → coule, $d < 1$ → flotte.
- Planètes et satellites : l’attraction gravitationnelle (fonction des masses et de la distance) fournit la force nécessaire à l’orbite.
- Convertir avant de calculer : $\mathrm{g} \to \mathrm{kg}$, $\mathrm{L} \to \mathrm{m^3}$, $\mathrm{t} \to \mathrm{kg}$.
- Toujours écrire l’unité du résultat : $\mathrm{kg}$ pour la masse, $\mathrm{N}$ pour le poids.
