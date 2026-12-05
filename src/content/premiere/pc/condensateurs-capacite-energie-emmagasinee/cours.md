---
titre: "P8. Condensateurs : capacité, énergie emmagasinée"
accroche: Charge et décharge · Capacité · Énergie emmagasinée
series: S1, S2, S3, S4, S5
ordre: 19
duree: 40
demo: false
objectifs:
  - Charge et décharge
  - Capacité
  - Énergie emmagasinée
---

:::remarque À quoi ça sert au BAC ?
Le condensateur est un dipôle incontournable : on vous demande de définir la **capacité** $C = Q/U$, de calculer la charge emmagasinée $Q = CU$, l’**énergie stockée** $E = \\frac{1}{2}CU^2$, puis de décrire la **charge** et la **décharge** (courbes, constantes de temps). Le condensateur plan ($C = \\varepsilon_0 S/d$) relie ce chapitre au champ uniforme. Les applications (alimentation de secours, flash, filtres) font de bonnes questions de culture scientifique.
:::

## Charge et décharge d’un condensateur

:::definition Condensateur
Un **condensateur** est un dipôle composé de deux conducteurs voisins (armatures) isolés l’un de l’autre : quand on le branche sur un générateur, des charges $+Q$ et $-Q$ s’accumulent sur les armatures ; il **emmagasine de l’énergie électrique**.
:::

:::formule Charge et décharge
$$
\text{Charge : } Q(t) = Q_{\text{max}}\left(1 - e^{-t/\tau}\right) \qquad \text{Décharge : } Q(t) = Q_{\text{max}}\, e^{-t/\tau}
$$

La **constante de temps** vaut :

$$
\tau = R C
$$

| Grandeur | Unité SI |
| --- | --- |
| $R$ (résistance du circuit) | $\\mathrm{\\Omega}$ |
| $C$ (capacité) | $\\mathrm{F}$ (farad) |
| $\\tau$ (constante de temps) | $\\mathrm{s}$ |
:::

:::methode Décrire une charge/décharge
1. **Charge** : la tension $U_C$ croît de 0 vers $U_0$ ; après $t = \\tau$, $U_C \\approx 63\\ \\mathrm{\\%}$ de $U_0$ ; après $t = 5\\tau$, la charge est quasi totale ($> 99\\ \\mathrm{\\%}$).
2. **Décharge** : $U_C$ décroît exponentiellement ; après $\\tau$, il reste $37\\ \\mathrm{\\%}$ de la charge initiale.
3. Tracer la courbe : croissance décroissante (charge), décroissance exponentielle (décharge) ; ne jamais tracer de ligne droite.
:::

:::exemple $R = 10\\ \\mathrm{k\\Omega}$, $C = 100\\ \\mathrm{\\mu F}$
$$
\tau = RC = 10 \times 10^{3} \times 100 \times 10^{-6} = 1{,}0\ \mathrm{s}
$$

La charge est complète après environ $5\\ \\mathrm{s}$ ($5\\tau$).
:::

:::erreur Les erreurs qui coûtent des points
1. Oublier les conversions : $\\mathrm{k\\Omega} \\to \\mathrm{\\Omega}$, $\\mathrm{\\mu F} \\to \\mathrm{F}$, $\\mathrm{ms} \\to \\mathrm{s}$.
2. Tracer une décharge **linéaire** : elle est **exponentielle** (pente décroissante).
3. Dire que le condensateur « consomme » du courant en continu une fois chargé : en régime permanent, $I = 0$ (circuits ouverts).
:::

## La capacité

:::definition Capacité
La **capacité** $C$ d’un condensateur est la charge qu’il peut emmagasiner par unité de différence de potentiel : elle mesure sa capacité à stocker des charges.
:::

:::formule Définition de la capacité
$$
\boxed{C = \frac{Q}{U}}
$$

| Grandeur | Unité SI |
| --- | --- |
| Capacité $C$ | $\\mathrm{F}$ (farad) |
| Charge $Q$ | $\\mathrm{C}$ (coulomb) |
| Tension $U$ | $\\mathrm{V}$ (volt) |

$1\\ \\mathrm{F} = 1\\ \\mathrm{C \\cdot V^{-1}}$ est une capacité **très grande** : on utilise $1\\ \\mathrm{\\mu F} = 10^{-6}\\ \\mathrm{F}$, $1\\ \\mathrm{nF} = 10^{-9}\\ \\mathrm{F}$, $1\\ \\mathrm{pF} = 10^{-12}\\ \\mathrm{F}$.
:::

:::methode Calculer $C$, $Q$ ou $U$
1. $C = Q/U$ (définition) ; $Q = CU$ (charge) ; $U = Q/C$ (tension).
2. Convertir : $10\\ \\mathrm{\\mu F} = 10 \\times 10^{-6}\\ \\mathrm{F}$.
3. Vérifier l’ordre de grandeur : un $\\mathrm{\\mu F}$ sous $10\\ \\mathrm{V}$ stocke $10\\ \\mathrm{\\mu C}$ seulement.
:::

:::exemple Exemple : condensateur de $4{,}7\\ \\mathrm{\\mu F}$ sous $12\\ \\mathrm{V}$
Pour un condensateur de capacité $C = 4{,}7\\ \\mathrm{\\mu F}$ branché sous une tension $U = 12\\ \\mathrm{V}$, la charge emmagasinée se calcule par $Q = CU$ (voir ci-dessous).
:::

:::formule Condensateur chargé : charge emmagasinée
$$
Q = C U = 4{,}7 \times 10^{-6} \times 12 = 5{,}64 \times 10^{-5}\ \mathrm{C} \approx 56\ \mathrm{\mu C}
$$

Chaque armature porte $+56\\ \\mathrm{\\mu C}$ et $-56\\ \\mathrm{\\mu C}$ (la charge totale du dipôle reste nulle).
:::

:::formule Condensateur plan (champ uniforme)
$$
C = \varepsilon_0 \frac{S}{d} \qquad \varepsilon_0 = 8{,}85 \times 10^{-12}\ \mathrm{F \cdot m^{-1}}
$$

| Grandeur | Unité SI |
| --- | --- |
| Surface des armatures $S$ | $\\mathrm{m^{2}}$ |
| Distance entre armatures $d$ | $\\mathrm{m}$ |
:::

:::remarque Facteurs qui augmentent $C$
Plus $S$ est grande et $d$ petit, plus $C$ est grande : c’est le principe des condensateurs de grande capacité (rouleaux d’armure et diélectrique très mince). Avec un **diélectrique** (matière isolante), $C$ est multiplié par la permittivité relative $\\varepsilon_r$ : $C = \\varepsilon_0\\varepsilon_r S/d$.
:::

## L’énergie emmagasinée

:::formule Énergie stockée dans un condensateur
$$
\boxed{E = \frac{1}{2} C U^{2} = \frac{Q^{2}}{2C} = \frac{1}{2}QU}
$$

| Grandeur | Unité SI |
| --- | --- |
| Énergie $E$ | $\\mathrm{J}$ |
| Capacité $C$ | $\\mathrm{F}$ |
| Tension $U$ | $\\mathrm{V}$ |
:::

:::methode Calculer l’énergie
1. Utiliser $E = \\frac{1}{2}CU^2$ si $C$ et $U$ sont connus (cas le plus fréquent).
2. Convertir $\\mathrm{\\mu F} \\to \\mathrm{F}$ et tensions en volts.
3. Comparaison : l’énergie est en $10^{-6}\\ \\mathrm{J}$ pour les condensateurs électroniques : ils ne remplacent pas une batterie en énergie, mais peuvent la **libérer très vite**.
:::

:::exemple $C = 100\\ \\mathrm{\\mu F}$ sous $U = 250\\ \\mathrm{V}$
$$
E = \frac{1}{2}CU^{2} = \frac{1}{2} \times 100 \times 10^{-6} \times 250^{2} = 50 \times 10^{-6} \times 62\,500 = 3{,}1\ \mathrm{J}
$$

$3\\ \\mathrm{J}$ libérés en quelques millisecondes : c’est l’énergie du **flash** d’un appareil photo.
:::

:::remarque Condensateurs et applications au Sénégal
- **Flash photo** et allumage des lampes : libération rapide de $\\frac{1}{2}CU^2$.
- **Filtres d’alimentation** : lisser le courant des alimentations solaires.
- **Moteurs** : démarrage des moteurs monophasés.
- **Pannes de courant** : les condensateurs de secours des équipements de télécommunications des zones hors réseau.
:::

:::piege Le condensateur ne stocke pas de l’énergie « à l’infini »
En régime permanent (une fois chargé et sans courant), le condensateur ne consomme plus rien ($I = 0$), mais il **retient** son énergie $\\frac{1}{2}CU^2$ : elle reste disponible jusqu’à sa décharge (c’est un stockeur, pas un générateur). Ses pertes réelles (fuites) sont négligées au programme.
:::

## Ce qu’il faut retenir

- Capacité : $C = Q/U$ ($\\mathrm{F} = \\mathrm{C \\cdot V^{-1}}$) ; $Q = CU$.
- Charge/décharge : $\\tau = RC$ ; après $\\tau$, 63 % chargé (charge) ou 37 % restant (décharge) ; régime permanent $I = 0$.
- Énergie emmagasinée : $E = \\frac{1}{2}CU^2 = \\frac{Q^2}{2C} = \\frac{1}{2}QU$.
- Condensateur plan : $C = \\varepsilon_0S/d$ ($S$ en $\\mathrm{m^2}$, $d$ en $\\mathrm{m}$).
- Conversions : $\\mathrm{\\mu F} = 10^{-6}\\ \\mathrm{F}$, $\\mathrm{nF} = 10^{-9}\\ \\mathrm{F}$, $\\mathrm{pF} = 10^{-12}\\ \\mathrm{F}$.
- Courbes : charge croissante décroissante, décharge exponentielle (jamais linéaire).
