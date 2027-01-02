---
titre: Sujet type BAC — Radioactivité, énergie de masse et sources d’énergie
difficulte: 3
type: bac
indices:
  - Sépare les trois parties : décroissance, masse-énergie, puis rédaction.
  - Pour la décroissance, choisis $N = N_0/2^n$ si le temps est un multiple de demi-vies.
  - Termine par une argumentation structurée sur les sources d’énergie.
---

## Énoncé

On donne : $c = 3{,}00 \times 10^{8}$ m·s$^{-1}$, $1\ \text{u} = 1{,}66 \times 10^{-27}$ kg, $1\ \text{MeV} = 1{,}60 \times 10^{-13}$ J, $1\ \text{u} = 931{,}5$ MeV/$c^{2}$, $\ln 2 = 0{,}693$.

**Partie A — Radioactivité (5 points)**

Un radioisotope de demi-vie $T_{1/2} = 12$ heures est utilisé en médecine. Une source contient initialement $N_{0} = 3{,}072 \times 10^{17}$ noyaux.

1. Calculer la constante de décroissance $\lambda$ en heures$^{-1}$. **(1 pt)**
2. Calculer le nombre de noyaux restants après 36 heures. **(1,5 pt)**
3. Calculer l’activité initiale de la source en becquerels. **(1,5 pt)**
4. Définir la demi-vie et justifier pourquoi la décroissance est qualifiée d’exponentielle. **(1 pt)**

**Partie B — Défaut de masse (4 points)**

Lors d’une réaction nucléaire, un défaut de masse de $\Delta m = 0{,}020$ u est constaté.

5. Calculer l’énergie libérée, en MeV puis en joules. **(2 pts)**
6. Définir l’énergie de liaison d’un noyau et indiquer vers quelle valeur maximale tend l’énergie par nucléon. **(2 pts)**

**Partie C — Énergie et société (3 points)**

7. Comparer la fission et la fusion sur trois plans : combustible, conditions de mise en œuvre et déchets. **(1,5 pt)**
8. Donner deux raisons pour lesquelles un pays comme le Sénégal développe les énergies renouvelables plutôt que le nucléaire électrique. **(1,5 pt)**

## Solution

**Partie A**

**1.**
$$
\lambda = \frac{\ln 2}{T_{1/2}} = \frac{0{,}693}{12} = 0{,}058\ \text{h}^{-1}
$$

**2.** 36 heures = $36/12 = 3$ demi-vies :
$$
N = \frac{N_{0}}{2^{3}} = \frac{3{,}072 \times 10^{17}}{8} = 3{,}84 \times 10^{16}\ \text{noyaux}
$$

**3.** En s$^{-1}$ : $\lambda = 0{,}058/3\,600 = 1{,}6 \times 10^{-5}$ s$^{-1}$.
$$
A_{0} = \lambda N_{0} = 1{,}6 \times 10^{-5} \times 3{,}072 \times 10^{17} = 4{,}9 \times 10^{12}\ \text{Bq}
$$

**4.** La **demi-vie** est le temps nécessaire pour que la moitié des noyaux présents se désintègre. La décroissance est **exponentielle** car le nombre de noyaux qui disparaît par unité de temps est proportionnel au nombre de noyaux restants ($\mathrm{d}N/\mathrm{d}t = -\lambda N$) : chaque noyau a la même probabilité de se désintégrer, indépendamment de son âge. Le graphique $N(t)$ est donc une courbe décroissante de pente initiale $-\lambda N_0$, jamais une droite.

**Partie B**

**5.**
$$
E = \Delta m \times 931{,}5 = 0{,}020 \times 931{,}5 = 18{,}6\ \text{MeV}
$$
$$
E = 18{,}6 \times 1{,}60 \times 10^{-13} = 3{,}0 \times 10^{-12}\ \text{J}
$$

**6.** L’**énergie de liaison** $E_b$ est l’énergie qu’il faut fournir pour séparer totalement un noyau en ses protons et ses neutrons isolés. Elle correspond au défaut de masse multiplié par $c^2$ : $E_b = (Zm_p + Nm_n - m_{\text{noyau}})c^2$. L’énergie par nucléon $E_b/A$ croît avec $A$ jusqu’à un **maximum d’environ 8,8 MeV** vers $A \approx 60$ (fer, nickel), puis diminue lentement : les noyaux les plus stables sont ceux qui se situent au sommet de la courbe.

**Partie C**

**7.**
- **Combustible** : la fission utilise des noyaux lourds (uranium 235, plutonium 239), dont les gisements sont limités et concentrés dans quelques pays ; la fusion utilise des noyaux légers (deutérium, extrait de l’eau de mer, et tritium, produit à partir du lithium), très abondants.
- **Conditions** : la fission se produit à température ordinaire avec des neutrons lents et elle est maîtrisée industriellement (centrales) ; la fusion exige plus de $10^{8}$ K (plasma) et reste au stade de la recherche (confinement magnétique, ITER).
- **Déchets** : la fission produit des déchets radioactifs à longue durée de vie qu’il faut stocker ; la fusion produit très peu de déchets à longue durée de vie.

**8.** Deux raisons principales : **(i)** le Sénégal dispose d’un fort ensoleillement (de l’ordre de 5 à 6 kWh par m² et par jour) et de vents réguliers sur la côte nord (parc éolien de Taïba Ndiaye), ce qui rend le solaire et l’éolien intéressants sans importation de combustible ; **(ii)** les énergies renouvelables évitent les contraintes du nucléaire : coût d’investissement initial très élevé, déchets à gérer pendant des siècles, compétences et sûreté nucléaire à mettre en place — des obstacles lourds pour un réseau de taille modeste, alors que le solaire se décline en installations décentralisées adaptées aux villages hors réseau.

:::methode Points clés
- $\lambda$ en h$^{-1}$, le décompte en 3 demi-vies, $A_0$ convertie en s$^{-1}$ et en Bq.
- Une définition exacte de la demi-vie et de l’exponentielle (proportionnalité à $N$).
- $E$ en MeV et J avec 931,5, définition de $E_b$ et maximum 8,8 MeV.
- Trois comparaisons fission/fusion explicites (pas seulement « c’est mieux »).
- Deux arguments concrets sur le Sénégal (ensoleillement ; coût/déchets/sûreté).
:::
