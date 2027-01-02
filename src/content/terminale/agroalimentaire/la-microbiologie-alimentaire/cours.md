---
titre: La microbiologie alimentaire
accroche: Bactéries, levures et moisissures ; croissance microbienne, facteurs de développement, fermentations utiles et toxi-infections.
series: S5
ordre: 2
duree: 45
demo: false
statut: publie
partie: Microbiologie
objectifs:
  - Distinguer les grands groupes de micro-organismes des aliments
  - Calculer une population bactérienne après un nombre de générations
  - Expliquer l’influence de la température, de l’eau, du pH et de l’oxygène
  - Distinguer micro-organismes utiles, d’altération et pathogènes
prerequis:
  - Les constituants biochimiques des aliments
  - Les puissances de 2
---

## Les micro-organismes des aliments

| Groupe | Caractères | Exemples dans les aliments |
| --- | --- | --- |
| Bactéries | cellules sans noyau, très petites, se divisent en deux | lactobacilles du lait caillé, salmonelles, *Staphylococcus aureus* |
| Levures | champignons unicellulaires | levure du pain, fermentation du vin de palme |
| Moisissures | champignons filamenteux | taches vertes du pain ; *Aspergillus flavus* sur l’arachide ou le maïs mal séchés, qui produit des **aflatoxines** |

On distingue trois rôles :
- micro-organismes **utiles** : fermentations (lait caillé, pain, vinaigre) ;
- micro-organismes **d’altération** : ils abîment l’aliment (odeur, goût, aspect) ;
- micro-organismes **pathogènes** : ils rendent malade.

## La croissance bactérienne

:::definition Temps de génération
Une bactérie se divise en deux à intervalle régulier : le **temps de génération** $G$. Après $n$ générations, une population initiale $N_0$ devient :
$$
N = N_0 \times 2^n \qquad n = \frac{t}{G}
$$
:::

:::exemple Un plat laissé à température ambiante
100 bactéries par gramme, temps de génération 20 min, 4 heures à 30 °C : $n = 240 / 20 = 12$ générations.
$$
N = 100 \times 2^{12} = 409\,600 \text{ bactéries par gramme}
$$
:::

La croissance passe par quatre phases : **latence** (adaptation au milieu, pas encore de divisions), **croissance exponentielle** (la population double à chaque génération), **phase stationnaire** (ressources épuisées, déchets accumulés : autant de divisions que de morts), **déclin** (les morts l’emportent).

:::methode Calculer un nombre de générations
Si l’on connaît $N_0$ et $N$, on retrouve $n$ avec les logarithmes :
$$
2^n = \frac{N}{N_0} \quad \Longrightarrow \quad n = \frac{\log (N / N_0)}{\log 2}
$$
Exemple : de $100$ à $102\,400$ bactéries, $N/N_0 = 1\,024 = 2^{10}$, donc $n = 10$ générations ; avec $G = 20$ min, il a fallu $200$ min.
:::

## Les facteurs de développement

| Facteur | Effet | Application |
| --- | --- | --- |
| Température | la plupart des pathogènes se multiplient entre 10 et 60 °C (« zone dangereuse »), surtout vers 37 °C | réfrigération (moins de 4 °C) ralentit ; cuisson et pasteurisation détruisent |
| Eau disponible | sans eau, pas de croissance | séchage, salage, sucrage (confitures) |
| pH | la plupart des bactéries préfèrent un pH neutre | acidification (vinaigre, fermentation lactique) |
| Oxygène | aérobies, anaérobies ou les deux | conditionnement sous vide (attention aux anaérobies comme *Clostridium botulinum*) |

:::remarque Les spores résistent à la cuisson
Certaines bactéries (*Clostridium*, *Bacillus cereus*) forment des **spores**, formes de résistance qui survivent à la cuisson ordinaire. Un riz ou une sauce cuits puis laissés tièdes plusieurs heures permettent aux spores de germer et aux bactéries de se multiplier. Seule la **stérilisation** (plus de $100\ ^\circ\mathrm{C}$, sous pression) les détruit.
:::

## Les fermentations utiles

:::definition Fermentation
Une **fermentation** est une dégradation des glucides **sans oxygène** par des micro-organismes.
- **Lactique** : les bactéries lactiques transforment le lactose en **acide lactique** ; le pH baisse et le lait caille (lait caillé, yaourt). L’acidité protège l’aliment.
- **Alcoolique** : les levures transforment les sucres en **éthanol** et **dioxyde de carbone** (pain, boissons fermentées).
:::

$$
\text{C}_6\text{H}_{12}\text{O}_6 \longrightarrow 2\,\text{C}_2\text{H}_5\text{OH} + 2\,\text{CO}_2
$$

## Les toxi-infections alimentaires

:::definition Toxi-infection alimentaire collective (TIAC)
Une **TIAC** est l’apparition d’au moins deux cas de troubles (souvent digestifs) dus à un même aliment. Causes fréquentes : salmonelles (œufs, volailles), staphylocoques (mains, plats manipulés), *Clostridium perfringens* et *Bacillus cereus* (plats préparés à l’avance).
:::

:::remarque Infection ou intoxination ?
Certaines bactéries rendent malade en se multipliant dans l’intestin (**infection** : salmonelles). D’autres produisent dans l’aliment une **toxine** qui suffit à provoquer la maladie (**intoxination**) : la toxine du staphylocoque résiste à la chaleur, si bien qu’un plat contaminé reste dangereux même après avoir été réchauffé. Les **aflatoxines** des moisissures, elles, agissent à long terme : consommées régulièrement, elles favorisent le **cancer du foie**.
:::

:::methode Prévenir
- **Hygiène** : lavage des mains, propreté du matériel, séparation du cru et du cuit.
- **Chaîne du froid** : ne pas laisser les plats entre 10 et 60 °C.
- **Cuisson** suffisante et **refroidissement** rapide.
- **Séchage** correct des céréales et de l’arachide pour éviter les moisissures.
:::

:::erreur Erreurs classiques
- Écrire $N = N_0 \times 2n$ au lieu de $N_0 \times 2^n$.
- Oublier de convertir la durée dans la même unité que le temps de génération.
- Croire que le froid **tue** les bactéries : il les **ralentit** seulement.
:::
