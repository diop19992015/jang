---
titre: Structure interne du globe terrestre
accroche: Séismes et structure interne du globe · Énergie interne du globe · Volcans et volcanisme
series: S2, S4, S5
ordre: 45
duree: 20
demo: false
statut: publie
objectifs:
  - Séismes et structure interne du globe
  - Énergie interne du globe
  - Volcans et volcanisme
partie: "Géologie — Structure interne du globe : fonctionnement et conséquences"
source: https://samacours.com/programmes/premiere/svt
---

:::remarque À quoi ça sert au BAC ?
Ce chapitre revient presque chaque année sous trois formes : **lire un sismogramme** (calculer une profondeur de foyer avec les ondes P et S), **compléter la coupe du globe** (croûte, manteau, noyau avec les discontinuïtés) et **interpréter un volcan** (structure, type d’éruption, risques). Le calcul des ondes P/S est un classique à points sûrs : la méthode est fixe, seule l’arithmétique change. Connaissez aussi le vocabulaire exact (Moho, Gutenberg, magnitude) : c’est ce qui fait la différence entre une réponse approximative et une réponse de mention.
:::

## Les séismes et la structure interne

:::definition Séisme et vocabulaire
- **Séisme** : secousse du sol due à la rupture brutale de roches en profondeur.
- **Foyer** (hypocentre) : point d’éclatement en profondeur.
- **Épicentre** : point à la surface vertical au-dessus du foyer.
- **Magnitude** : énergie libérée (logarithmique) ; **intensité** : effets observés à un endroit.
:::

:::formule Les deux ondes sismiques
| Onde | Nature | Milieu traversé | Vitesse | Sur sismogramme |
| --- | --- | --- | --- | --- |
| **P** (primaires) | **longitudinale** (compressions) | solides, liquides, gazeux | **la plus rapide** (~6-7 km/s) | arrive **en premier** |
| **S** (secondaires) | **transversale** (cisaillements) | **solides uniquement** | plus lente (~3-4 km/s) | arrive **en second** |
| **Surface** | détruit la surface | surface du globe | la plus lente | la plus destructrice |
:::

:::methode Calculer la profondeur du foyer en trois étapes
1. Lire le **délai** entre l’arrivée des P et des S : $\Delta t = t_S - t_P$.
2. Lire la **distance épicentrique** $d$ sur la courbe des temps d’arrivée (ou la déduire : sur certaines courbes, $\Delta t$ donne directement $d$).
3. Si la vitesse du foyer est connue $v$ : $h = \sqrt{d^2 - \left(\dfrac{v \cdot \Delta t}{2}\right)^2}$ — ou, dans les exercices simples, $h = v \times t_{\text{foyer}}$ à partir du temps de parcours.
:::

:::formule Lire la Terre avec les séismes
$$
\text{temps d’arrivée des ondes} \;\to\; \text{vitesse et réflexions} \;\to\; \text{profondeur des discontinuïtés}
$$
- Les ondes **S** disparaissent à **2900 km** : le noyau externe est **liquide** (les S ne traversent pas les liquides).
- Les ondes **P** changent de vitesse à la **discontinuité de Mohorovičić** (croûte/manteau) et à la **discontinuité de Gutenberg** (manteau/noyau).
- Le cœur solide a été révélé par les ondes réfléchies (**discontinuité de Lehmann**).
:::

:::exemple Un sismogramme type
Trois séismes enregistrés : S arrive 30 s après P à la station A, 60 s à la station B, 10 s à la station C. Plus $\Delta t$ est grand, plus la station est **loin** du foyer. En croisant les distances de trois stations (méthode des **cercles**), on trouve l’épicentre ; le délai P-S donne la **profondeur**.
:::

:::erreur Les erreurs qui coûtent des points
1. Confondre **foyer** (en profondeur) et **épicentre** (à la surface).
2. Dire que les ondes S traversent tout : elles sont **bloquées par les liquides** — c’est la preuve du noyau externe liquide.
3. Confondre **magnitude** (énergie) et **intensité** (dégâts en un lieu).
4. Oublier l’**unité** du délai (secondes) et de la distance (km) dans le calcul.
:::

## La structure interne du globe

:::formule Les couches du globe — de la surface au centre
| Couche | Limite basse | Nature | Remarque |
| --- | --- | --- | --- |
| **Croûte** océanique | ~5-10 km | basaltique, fine | sous les océans |
| **Croûte** continentale | ~30-40 km | granitique, épaisse | les continents |
| **Lithosphère** | ~100 km | croûte + manteau supérieur **rigide** | se scinde en **plaques** |
| **Asthénosphère** | ~200-300 km | manteau **ductile**, partiellement fondu | permet le mouvement des plaques |
| **Manteau** | **2900 km** | silicates solides, convection lente | ~84 % du volume |
| **Noyau externe** | **5150 km** | **liquide** (fer-nickel) | circule → champ magnétique |
| **Noyau interne** | **6371 km** (centre) | **solide** (fer-nickel), ~5000 °C | pression énorme |
:::

:::formule Les trois discontinuïtés majeures
| Discontinuité | Auteur | Entre |
| --- | --- | --- |
| **Mohorovičić** (« Moho ») | 1909 | **croûte / manteau** |
| **Gutenberg** | 1914 | **manteau / noyau externe** (2900 km) |
| **Lehmann** | 1936 | **noyau externe / noyau interne** (5150 km) |
:::

:::remarque Comment on a « vu » l’intérieur de la Terre
On ne creuse pas : on utilise les **séismes** (vitesse et réflexion des ondes), le **champ magnétique** (noyau conducteur), la **densité** (matériau le plus dense au centre) et l’**extrapolation** à partir des météorites et des roches remontées par le volcanisme.
:::

## L’énergie interne du globe

:::formule Les sources de chaleur
| Source | Détail |
| --- | --- |
| **Chaleur résiduelle** | la Terre s’est formée il y a 4,6 Ga et refroidit encore |
| **Radioactivité** | désintégration des isotopes (U, K, Th) dans le manteau et la croûte — source dominante aujourd’hui |
| **Chaleur de différenciation** | chute des matériaux denses vers le centre lors de la formation |
:::

:::formule Le gradient géothermique
$$
\text{gradient géothermique} \approx 30\ \text{°C par km de profondeur}
$$
- Mesure : dans les **mines** et les **forages** (le forage de Kola, ~12 km, ~180 °C seulement : la chaleur vient surtout du manteau).
- Conséquence : la chaleur remonte par **convection** dans le manteau → moteur de la **tectonique des plaques**.
:::

:::methode Remonter du volcanisme à la tectonique
1. Un volcan signale une **remontée de magma** (chaleur + pression, ou décompression).
2. La nature du magma (basaltique riche, granitique) indique la **profondeur** et le **contexte tectonique**.
3. Répartition des volcans (front de subduction, dorsale, points chauds) = **plan de la tectonique des plaques**.
:::

:::erreur Attention
Le gradient géothermique (~30 °C/km) **n’est pas constant** : il varie selon les régions (dorsales, points chauds). Et ce n’est pas « le centre qui chauffe » : la radioactivité du manteau est le moteur dominant — d’où les **sources thermales** (le Sénégal en possède, témoignage de l’énergie interne) et les éruptions volcaniques.
:::

## Les volcans et le volcanisme

:::formule Structure d’un volcan
1. **Chambre magmatique** : réserve de magma en profondeur.
2. **Cheminée / conduit** : passage du magma vers la surface.
3. **Cratère** : ouverture au sommet.
4. **Cones** : à partir des matériaux projetés (cendres, scories, laves).
:::

:::formule Les deux familles d’éruptions
| Type | Exemple | Magma | Danger principal |
| --- | --- | --- | --- |
| **Effusif** | hawaïen, fissural | **basaltique**, fluide, peu gazeux | **coulées de lave** (lentes, peu mortelles) |
| **Explosif** | strombolien, vulcanien, plinien | **andésitique à rhyolitique**, visqueux, gazeux | **nuées ardentes** (pyroclastiques), cendres, lahars |
:::

:::formule Le volcan : types de matériaux
| Matériau | Origine | Exemple |
| --- | --- | --- |
| **Lave**, basalte | magma basaltique refroidi sur place | coulées hawaïennes |
| **Cendres, scories, bombses** | projections fragmentées | tufs, brèches |
| **Nuée ardente** (nuée pyroclastique) | mélange brûlant de gaz et débris à > 500 km/h | Mont Pelée (1902) |
| **Lahar** (coulée de boue) | cendres + eau de pluie ou glacier | Merapi |
:::

:::formule Répartition des volcans du monde
$$
\text{fronts de subduction (« ceinture de feu »)} \;+\; \text{dorsales} \;+\; \text{points chauds (hors plaque)}
$$
- **Subduction** : andésites, éruptions explosives (Andes, Japon).
- **Dorsale** : basaltes, éruptions effusives (Atlantique, Islande).
- **Point chaud** : basaltes, îles en chapelet (Hawaï, **Île de l’Ascension** et **Canaries** près de l’Afrique de l’Ouest).
:::

:::remarque Le Sénégal et le volcanisme
Le Sénégal est une **marge passive** de l’Atlantique : **aucun volcan actif** sur le territoire, aucune subduction. On y observe pourtant les traces de l’énergie interne : **roches volcaniques** de la presqu’île du Cap-Vert (basaltes de la fin du Tertiaire à Gorée et au Cap Manuel, volcan des **Mamelles** au Quaternaire, éteint depuis environ 600 000 ans), **sources thermales** (témoins du gradient géothermique) et des **sills** (intrusions basaltiques) dans les bassins. Les volcans actifs les plus proches sont ceux de l’archipel du **Cap-Vert** (le Fogo est entré en éruption en 2014-2015), à environ 600 km à l’ouest.
:::

:::piege Les pièges du volcanisme
1. Confondre **intensité** (dégâts) et **magnitude** (énergie) : déjà vu pour les séismes.
2. Croire que **tous les volcans sont explosifs** : les plus grands coulées de lave (Hawaï) sont effusives.
3. Dire que le magma est « de la lave » : la **lave** est le magma **à la surface**.
4. Oublier que le danger majeur des éruptions explosives est la **nuée ardente**, pas la coulée.
:::

## Méthode : ce chapitre au BAC

:::methode Les quatre exercices classiques
1. **Définir** : séisme, magnitude, gradient géothermique, nuée ardente, point chaud.
2. **Calculer** : profondeur du foyer à partir du délai P/S (métode fixe).
3. **Compléter** la coupe du globe : croûte, manteau, noyau + discontinuïtés + nature.
4. **Interpréter un volcan** : structure, type d’éruption, matériaux, contexte tectonique.
:::

:::formule Plan type — « Le centre de la Terre nous est-il accessible ? »
**I. Oui, indirectement** : séismes, champ magnétique, géothermie, forages, roches volcaniques remontées.
**II. Non, directement** : le forage le plus profond (~12 km) n’atteint pas le Moho continental ; températures et pressions immenses.
**III. En réalité** : distinguer **accès direct** et **connaissance indirecte** : la science connaît le centre par la **preuve physique** (ondes, densité), pas par l’observation — la connaissance d’un système fermé passe par ses **effets mesurables**.
:::

## Ce qu’il faut retenir

- **Ondes P** : rapides, toutes milieux ; **ondes S** : lentes, solides uniquement — leur disparition à 2900 km prouve le noyau externe **liquide**.
- **Profondeur du foyer** : délai P-S + distance épicentrique (courbe ou méthode des cercles).
- **Coupe du globe** : croûte (granitique/basaltique) → lithosphère/asthénosphère → manteau (2900 km) → noyau externe liquide (5150 km) → noyau interne solide (6371 km).
- **Discontinuités** : Moho (croûte/manteau), Gutenberg (manteau/noyau), Lehmann (noyau externe/interne).
- **Énergie interne** : résiduelle + **radioactivité** + gradient géothermique (~30 °C/km) → convection → tectonique des plaques.
- **Volcans** : effusif (basaltique, coulées) vs explosif (visqueux, gaz, nuées ardentes) ; contextes : subduction, dorsale, point chaud.
- **Sénégal** : marge passive, sans volcan actif, mais basaltes anciens et sources thermales témoins de l’énergie interne.
