---
titre: Sujet type BAC — Radioactivité, énergie de liaison et fission
difficulte: 3
type: bac
annee: 2023
indices:
  - Sépare les trois parties : masse-énergie, décroissance, puis réaction nucléaire.
  - Pour la décroissance, choisis $N = N_0/2^n$ si le temps est un multiple de demi-vies.
  - Termine par une question de rédaction sur la protection ou l’énergie.
---

## Énoncé

On donne : $c = 3{,}00 \times 10^{8}$ m·s$^{-1}$, $1\ \text{u} = 1{,}66 \times 10^{-27}$ kg, $1\ \text{MeV} = 1{,}60 \times 10^{-13}$ J, $1\ \text{u} = 931{,}5$ MeV/$c^{2}$, $\ln 2 = 0{,}693$.

**Partie A — Masse et énergie (4 points)**

Un noyau a une masse mesurée à $m = 219{,}98$ u alors que la somme des masses de ses nucléons (132 protons et 88 neutrons) vaut $m_{\text{somme}} = 221{,}60$ u.

1. Calculer le défaut de masse $\Delta m$ de ce noyau. **(1 pt)**
2. Calculer son énergie de liaison en MeV. **(1,5 pt)**
3. Calculer l’énergie de liaison par nucléon. **(1,5 pt)**

**Partie B — Radioactivité (4 points)**

Un radioisotope de demi-vie $T_{1/2} = 12$ heures est utilisé en médecine. Une source contient initialement $N_{0} = 3{,}072 \times 10^{17}$ noyaux.

4. Calculer la constante de décroissance $\lambda$ en heures$^{-1}$. **(1 pt)**
5. Calculer le nombre de noyaux restants après 36 heures. **(1,5 pt)**
6. Calculer l’activité initiale en becquerels. **(1,5 pt)**

**Partie C — Fission et protection (4 points)**

7. Écrire un exemple de réaction de fission de l’${}^{235}\text{U}$ et indiquer l’énergie libérée par noyau. **(1,5 pt)**
8. Expliquer ce qu’est une réaction en chaîne et le rôle des barres de commande. **(1,5 pt)**
9. Citer les trois facteurs de protection contre les rayonnements et donner la loi de la distance. **(1 pt)**

## Solution

**Partie A**

**1.** Défaut de masse :
$$
\Delta m = m_{\text{somme}} - m = 221{,}60 - 219{,}98 = 1{,}62\ \text{u}
$$

**2.** Énergie de liaison (en utilisant directement $1\ \text{u} = 931{,}5$ MeV/$c^{2}$) :
$$
E_b = \Delta m \times 931{,}5 = 1{,}62 \times 931{,}5 = 1{,}51 \times 10^{3}\ \text{MeV} = 1\,510\ \text{MeV}
$$

**3.** Nombre de nucléons : $A = 132 + 88 = 220$.
$$
\varepsilon = \frac{E_b}{A} = \frac{1\,510}{220} = 6{,}9\ \text{MeV par nucléon}
$$

Cette valeur, inférieure au maximum de 8,8 MeV, indique que le noyau n’est pas au sommet de la courbe de stabilité : il peut être le siège de transformations nucléaires.

**Partie B**

**4.**
$$
\lambda = \frac{\ln 2}{T_{1/2}} = \frac{0{,}693}{12} = 0{,}058\ \text{h}^{-1}
$$

**5.** 36 heures = $36/12 = 3$ demi-vies :
$$
N = \frac{N_{0}}{2^{3}} = \frac{3{,}072 \times 10^{17}}{8} = 3{,}84 \times 10^{16}\ \text{noyaux}
$$

**6.** Activité initiale. En s$^{-1}$ : $\lambda = 0{,}058\ \text{h}^{-1} = 0{,}058/3\,600 = 1{,}6 \times 10^{-5}$ s$^{-1}$.
$$
A_{0} = \lambda N_{0} = 1{,}6 \times 10^{-5} \times 3{,}072 \times 10^{17} = 4{,}9 \times 10^{12}\ \text{Bq}
$$

**Partie C**

**7.** Exemple de fission :
$$
{}^{235}_{92}\text{U} + {}^{1}_{0}\text{n} \rightarrow {}^{141}_{56}\text{Ba} + {}^{92}_{36}\text{Kr} + 3\,{}^{1}_{0}\text{n} + \text{énergie}
$$

Chaque noyau d’uranium qui fissionne libère environ **200 MeV** (soit $3{,}2 \times 10^{-11}$ J), soit environ un million de fois l’énergie d’une réaction chimique.

**8.** La **réaction en chaîne** est l’enchaînement des fissions : les neutrons émis par chaque fission provoquent de nouvelles fissions, qui en émettent d’autres, et ainsi de suite. Le facteur de multiplication $k$ donne le nombre de neutrons de la génération suivante par rapport à la précédente. Les **barres de commande** (contenant du cadmium ou du bore) absorbent une fraction des neutrons : elles permettent de maintenir $k = 1$ (régime critique, réacteur stable) ou de l’abaisser sous 1 pour arrêter la réaction.

**9.** Les trois facteurs de protection sont : **réduire le temps** d’exposition, **augmenter la distance** à la source, et interposer un **écran** adapté. La loi de la distance est la loi inverse du carré :
$$
\Phi = \frac{\Phi_{0}}{d^{2}}
$$
Doubler la distance divise le flux de rayonnement par 4 : c’est la mesure la plus efficace et la plus simple.

:::methode Ce que le correcteur attend
- $\Delta m$ positif (somme − noyau), $E_b$ en MeV avec 931,5, $\varepsilon$ avec $A = 220$.
- $\lambda$ en h$^{-1}$, le décompte en demi-vies, $A_0$ convertie en s$^{-1}$.
- Une équation de fission équilibrée en $A$ et $Z$, avec 200 MeV.
- Les trois facteurs de protection et la loi $1/d^{2}$.
:::
