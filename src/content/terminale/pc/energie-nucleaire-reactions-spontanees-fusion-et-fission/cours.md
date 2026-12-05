---
titre: "P2. Énergie nucléaire : réactions spontanées, fusion et fission"
accroche: Radioactivité et période · Défaut de masse, énergie libérée · Fission et fusion
series: L
ordre: 2
duree: 40
demo: false
statut: publie
objectifs:
  - Radioactivité et période
  - Défaut de masse, énergie libérée
  - Fission et fusion
partie: Physique — Énergie
source: https://samacours.com/programmes/terminale/sciences
---

:::remarque À quoi ça sert au BAC ?
Pour la série **L**, ce chapitre traite de la grande question des sources d’énergie : le BAC y alterne calculs simples (**loi de décroissance** $N = N_0 e^{-\lambda t}$, **demi-vie**, **défaut de masse** $E = \Delta m\,c^2$) et questions de rédaction (avantages et limites du nucléaire, gestion des déchets, énergie solaire). Les trois compétences attendues : exploiter une loi de décroissance, convertir une masse en énergie, comparer fission et fusion avec des arguments précis.

## Les noyaux et la radioactivité

:::formule Notation nucléaire
Un noyau est noté ${}^{A}_{Z}\text{X}$ :
- $Z$ : nombre de protons (numéro atomique) ;
- $N$ : nombre de neutrons ;
- $A = Z + N$ : nombre de nucléons.

Exemple : ${}^{14}_{7}\text{N}$ a $Z = 7$, $A = 14$, donc $N = 7$.
:::

:::definition Radioactivité
La **radioactivité** est la transformation spontanée d’un noyau instable qui émet un rayonnement pour devenir plus stable. Trois familles :

| Rayonnement | Nature | Pouvoir de pénétration | Arrêt |
| --- | --- | --- | --- |
| $\\alpha$ | noyau d’hélium ${}^{4}_{2}\text{He}$ | faible | une feuille de papier |
| $\\beta^-$ | électron | moyen | quelques mm d’aluminium |
| $\\gamma$ | photon | très élevé | cm de plomb ou béton |
:::

:::formule Loi de décroissance
Le nombre de noyaux restants décroît exponentiellement :

$$
\boxed{N(t) = N_{0}\,e^{-\lambda t}}
$$

$$
\text{Activité : } A(t) = \lambda\,N(t) = A_0\,e^{-\lambda t}
$$

| Grandeur | Unité SI |
| --- | --- |
| $N$ | nombre de noyaux |
| $\\lambda$ (constante de décroissance) | s$^{-1}$ |
| $A$ (activité) | becquerel (Bq) = s$^{-1}$ |
:::

:::formule Demi-vie
$$
\boxed{T_{1/2} = \frac{\ln 2}{\lambda} = \frac{0{,}693}{\lambda}}
$$

Après une demi-vie, la moitié des noyaux subsiste. Après $n$ demi-vies :
$$
N = \frac{N_{0}}{2^{n}}
$$

Exemple : l’${}^{14}\text{C}$ a $T_{1/2} = 5\,730$ ans — base du **datation au carbone 14**, utilisée en archéologie.
:::

:::exemple Décroissance rapide
Une source de $A_0 = 800$ Bq a une demi-vie de 10 min. Après 30 min ($n = 3$ demi-vies) :
$$
A = \frac{800}{2^{3}} = 100\ \text{Bq}
$$
:::

:::methode Exploiter une loi de décroissance
1. Identifier $T_{1/2}$ ou $\\lambda$ et **unifier les unités de temps**.
2. Si le temps est un multiple entier de demi-vies : $N = N_0/2^n$ (le plus rapide).
3. Sinon : calculer $\\lambda = 0{,}693/T_{1/2}$ puis $N = N_0 e^{-\\lambda t}$.
4. Vérifier : $N(t) < N_0$ et $N(T_{1/2}) = N_0/2$.
:::

:::erreur Les erreurs qui coûtent des points
1. Utiliser une décroissance **linéaire** au lieu de l’exponentielle.
2. Oublier $\\ln 2 = 0{,}693$ ou inverser $T_{1/2} = \\ln 2/\\lambda$.
3. Mélanger années et secondes sans conversion.
4. Confondre activité (Bq) et énergie du rayonnement (MeV).
:::

## Défaut de masse et énergie libérée

:::formule Équivalence masse-énergie (Einstein)
$$
\boxed{E = \Delta m\,c^{2}}
$$

En unités nucléaires :
$$
1\ \text{u} = 1{,}66 \times 10^{-27}\ \text{kg} = 931{,}5\ \text{MeV}/c^{2}
\qquad
1\ \text{MeV} = 1{,}60 \times 10^{-13}\ \text{J}
$$

**1 u de masse « disparue » libère 931,5 MeV.**
:::

:::formule Énergie de liaison
$$
E_b = \left[Z\,m_p + N\,m_n - m_{\text{noyau}}\right]c^{2}
\qquad
\varepsilon = \frac{E_b}{A}
$$

$\varepsilon$ (énergie par nucléon) vaut au maximum environ 8,8 MeV autour de $A \\approx 60$ (fer) : c’est le sommet de la **courbe de stabilité**.
:::

:::exemple Énergie d’une réaction
La fission d’un noyau d’${}^{235}\text{U}$ libère environ **200 MeV**, soit
$$
200 \times 1{,}60 \times 10^{-13} = 3{,}2 \times 10^{-11}\ \text{J}
$$

C’est environ **un million de fois** l’énergie d’une réaction chimique (quelques eV par atome).
:::

:::erreur Les erreurs qui coûtent des points
1. Oublier de convertir $\\Delta m$ en kg avant $E = \\Delta m\\,c^2$ (ou utiliser directement 931,5 MeV par u).
2. Confondre défaut de masse $\\Delta m$ et nombre de nucléons $A$.
3. Donner l’énergie en MeV alors que la question demande des joules (ou l’inverse).
:::

## Fission et fusion

:::formule Fission nucléaire
La **fission** est la division d’un noyau lourd en noyaux plus légers, sous l’effet d’un neutron :

$$
{}^{235}_{92}\text{U} + {}^{1}_{0}\text{n} \rightarrow \text{fragments} + 2\text{ à }3\ {}^{1}_{0}\text{n} + \text{énergie}
$$

- Libère $\\approx 200$ MeV par noyau.
- Les neutrons émis provoquent de nouvelles fissions : c’est la **réaction en chaîne**, principe des réacteurs nucléaires.
:::

:::formule Réaction en chaîne et contrôle
| Facteur $k$ | Régime |
| --- | --- |
| $k < 1$ | la réaction **s’éteint** |
| $k = 1$ | régime **critique** (réacteur stable) |
| $k > 1$ | régime **surcritique** |

Les **barres de commande** (cadmium, bore) absorbent des neutrons pour maintenir $k = 1$.
:::

:::formule Fusion nucléaire
La **fusion** assemble des noyaux légers :

$$
{}^{2}_{1}\text{H} + {}^{3}_{1}\text{H} \rightarrow {}^{4}_{2}\text{He} + {}^{1}_{0}\text{n} + 17{,}6\ \text{MeV}
$$

- Nécessite plusieurs millions de degrés (plasma) : c’est le processus du **Soleil**.
- Libère plus d’énergie **par kilogramme** de combustible que la fission.
- Reste difficile à maîtriser sur Terre (recherche internationale, ITER).
:::

:::formule Comparatif fission / fusion
| | Fission | Fusion |
| --- | --- | --- |
| Combustible | uranium, plutonium | deutérium, tritium (eau) |
| Température | modérée | $> 10^{8}$ K |
| Déchets | radioactifs à longue durée | peu de déchets à longue période |
| Maîtrise | réacteurs actuels | en recherche |
| Énergie / kg | $\\sim 10^{13}$ J/kg | $\\sim 10^{14}$ J/kg |
:::

:::remarque Énergie et Sénégal
Le Sénégal privilégie les **énergies renouvelables** (solaire, éolien de Fatick et Taïba, biomasse des arachides) plutôt que le nucléaire électrique. La physique nucléaire n’en reste pas moins présente : radioactivité naturelle des sols, datation géologique, et surtout le fonctionnement du Soleil qui alimente les panneaux solaires par **fusion** de l’hydrogène.
:::

## Ce qu’il faut retenir

- Radioactivité : $\\alpha$, $\\beta$, $\\gamma$ ; loi $N = N_0 e^{-\\lambda t}$, $A = \\lambda N$, $T_{1/2} = \\ln 2/\\lambda$.
- Après $n$ demi-vies : $N = N_0/2^{n}$.
- $E = \\Delta m\\,c^2$ ; $1$ u $= 931{,}5$ MeV ; $1$ MeV $= 1{,}60 \\times 10^{-13}$ J.
- Énergie de liaison $E_b/A$ max ≈ 8,8 MeV vers $A \\approx 60$ : fusion des légers, fission des lourds.
- Fission : $\\approx 200$ MeV/noyau, réaction en chaîne contrôlée ($k = 1$).
- Fusion : deutérium + tritium → hélium + 17,6 MeV, température extrême, Soleil.
- Trois facteurs de protection : temps, distance ($1/d^{2}$), écran adapté.
