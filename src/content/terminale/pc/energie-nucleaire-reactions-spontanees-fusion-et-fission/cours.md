---
titre: "P2. Énergie nucléaire : réactions spontanées, fusion et fission"
accroche: Radioactivité et période · Défaut de masse, énergie libérée · Fission et fusion
series: L2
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

:::remarque Objectif du chapitre
Ce chapitre étudie les **réactions nucléaires spontanées** (radioactivité) et **provoquées** (fission et fusion) et l’énergie qu’elles libèrent. Il faut savoir écrire une équation de désintégration (lois de Soddy), exploiter la **loi de décroissance** $N = N_0 e^{-\lambda t}$ et la **demi-vie**, calculer une énergie par $E = \Delta m\,c^2$ et comparer fission et fusion.
:::

## Les noyaux et la radioactivité

:::formule Notation nucléaire
Un noyau est noté ${}^{A}_{Z}\text{X}$ :
- $Z$ : nombre de protons (numéro atomique) ;
- $N$ : nombre de neutrons ;
- $A = Z + N$ : nombre de nucléons.

Exemple : ${}^{14}_{7}\text{N}$ a $Z = 7$, $A = 14$, donc $N = 7$.
:::

:::definition Radioactivité
La **radioactivité** est la désintégration spontanée d’un noyau instable (noyau « père ») en un noyau plus stable (noyau « fils »), avec émission d’une particule et souvent d’un rayonnement $\gamma$. Elle est **aléatoire** (on ne peut pas prévoir l’instant de désintégration d’un noyau donné), **spontanée** et **indépendante** des conditions extérieures (température, pression, combinaison chimique).

| Rayonnement | Nature | Pouvoir de pénétration | Arrêt |
| --- | --- | --- | --- |
| $\alpha$ | noyau d’hélium ${}^{4}_{2}\text{He}$ | faible | une feuille de papier |
| $\beta^-$ | électron ${}^{\ 0}_{-1}\text{e}$ | moyen | quelques mm d’aluminium |
| $\beta^+$ | positon ${}^{0}_{1}\text{e}$ | moyen | quelques mm d’aluminium |
| $\gamma$ | photon (onde électromagnétique de grande énergie) | très élevé | plusieurs cm de plomb ou de béton |
:::

:::formule Lois de Soddy et équations de désintégration
Au cours d’une réaction nucléaire, il y a **conservation du nombre de nucléons $A$** et **conservation du nombre de charge $Z$**.

- Radioactivité $\alpha$ : ${}^{A}_{Z}\text{X} \rightarrow {}^{A-4}_{Z-2}\text{Y} + {}^{4}_{2}\text{He}$ (noyaux lourds). Ex. : ${}^{238}_{92}\text{U} \rightarrow {}^{234}_{90}\text{Th} + {}^{4}_{2}\text{He}$.
- Radioactivité $\beta^-$ : ${}^{A}_{Z}\text{X} \rightarrow {}^{A}_{Z+1}\text{Y} + {}^{\ 0}_{-1}\text{e}$ (excès de neutrons : un neutron devient un proton). Ex. : ${}^{14}_{6}\text{C} \rightarrow {}^{14}_{7}\text{N} + {}^{\ 0}_{-1}\text{e}$.
- Radioactivité $\beta^+$ : ${}^{A}_{Z}\text{X} \rightarrow {}^{A}_{Z-1}\text{Y} + {}^{0}_{1}\text{e}$ (excès de protons : un proton devient un neutron).
- Émission $\gamma$ : le noyau fils, formé dans un état excité ${}^{A}_{Z}\text{Y}^*$, revient à l’état fondamental en émettant un photon : ${}^{A}_{Z}\text{Y}^* \rightarrow {}^{A}_{Z}\text{Y} + \gamma$.
:::

:::formule Loi de décroissance
Pendant une durée $dt$, le nombre de noyaux qui se désintègrent est proportionnel au nombre $N$ de noyaux présents : $dN = -\lambda N\,dt$. Par intégration, le nombre de noyaux restants décroît exponentiellement :

$$
\boxed{N(t) = N_{0}\,e^{-\lambda t}}
$$

$$
\text{Activité : } A(t) = \lambda\,N(t) = A_0\,e^{-\lambda t}
$$

| Grandeur | Unité SI |
| --- | --- |
| $N$ | nombre de noyaux |
| $\lambda$ (constante de décroissance) | s$^{-1}$ |
| $A$ (activité) | becquerel (Bq) = s$^{-1}$ |

L’**activité** est le nombre de désintégrations par seconde : $A = -\dfrac{dN}{dt} = \lambda N$. La **constante radioactive** $\lambda$ est caractéristique du noyau ; $\tau = 1/\lambda$ est la constante de temps.
:::

:::formule Demi-vie
$$
\boxed{T_{1/2} = \frac{\ln 2}{\lambda} = \frac{0{,}693}{\lambda}}
$$

Après une demi-vie, la moitié des noyaux subsiste. Après $n$ demi-vies :
$$
N = \frac{N_{0}}{2^{n}}
$$

Exemple : le ${}^{14}\text{C}$ a $T_{1/2} = 5\,730$ ans, base de la **datation au carbone 14** en archéologie : un être vivant garde une teneur en carbone 14 constante ; après sa mort, elle décroît selon la loi $A = A_0\,e^{-\lambda t}$, ce qui permet de calculer l’âge $t = \dfrac{1}{\lambda}\ln\dfrac{A_0}{A}$.
:::

:::exemple Décroissance rapide
Une source de $A_0 = 800$ Bq a une demi-vie de 10 min. Après 30 min ($n = 3$ demi-vies) :
$$
A = \frac{800}{2^{3}} = 100\ \text{Bq}
$$
:::

:::methode Exploiter une loi de décroissance
1. Identifier $T_{1/2}$ ou $\lambda$ et **unifier les unités de temps**.
2. Si le temps est un multiple entier de demi-vies : $N = N_0/2^n$ (le plus rapide).
3. Sinon : calculer $\lambda = 0{,}693/T_{1/2}$ puis $N = N_0 e^{-\lambda t}$.
4. Vérifier : $N(t) < N_0$ et $N(T_{1/2}) = N_0/2$.
:::

:::erreur Les erreurs qui coûtent des points
1. Utiliser une décroissance **linéaire** au lieu de l’exponentielle.
2. Oublier $\ln 2 = 0{,}693$ ou inverser $T_{1/2} = \ln 2/\lambda$.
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

L’énergie de liaison est l’énergie qu’il faut fournir au noyau au repos pour le dissocier en nucléons isolés et immobiles ; $\Delta m = Z\,m_p + N\,m_n - m_{\text{noyau}}$ est le **défaut de masse**. Plus $\varepsilon$ (énergie de liaison par nucléon) est grande, plus le noyau est stable. Elle vaut au maximum environ 8,8 MeV autour de $A \approx 60$ (fer, nickel) : c’est le minimum de la **courbe d’Aston** ($-E_b/A$ en fonction de $A$).

Énergie libérée par une réaction nucléaire : $E_{\text{lib}} = \left(m_{\text{réactifs}} - m_{\text{produits}}\right)c^2 = \Delta m\,c^2$.
:::

:::exemple Énergie d’une réaction
La fission d’un noyau d’${}^{235}\text{U}$ libère environ **200 MeV**, soit
$$
200 \times 1{,}60 \times 10^{-13} = 3{,}2 \times 10^{-11}\ \text{J}
$$

Par réaction, c’est environ **cent millions de fois** l’énergie d’une réaction chimique (quelques eV). Par kilogramme de combustible, la fission de l’uranium 235 ($\approx 8 \times 10^{13}$ J/kg) libère environ **deux millions de fois** plus d’énergie que la combustion du pétrole ($\approx 4 \times 10^{7}$ J/kg).
:::

:::erreur Les erreurs qui coûtent des points
1. Oublier de convertir $\Delta m$ en kg avant $E = \Delta m\,c^2$ (ou utiliser directement 931,5 MeV par u).
2. Confondre défaut de masse $\Delta m$ et nombre de nucléons $A$.
3. Donner l’énergie en MeV alors que la question demande des joules (ou l’inverse).
:::

## Fission et fusion

:::formule Fission nucléaire
La **fission** est la division d’un noyau lourd (dit **fissile**) en deux noyaux plus légers, provoquée par l’impact d’un neutron lent (dit thermique) :

$$
{}^{235}_{92}\text{U} + {}^{1}_{0}\text{n} \rightarrow \text{fragments} + 2\text{ à }3\ {}^{1}_{0}\text{n} + \text{énergie}
$$

- Exemple : ${}^{235}_{92}\text{U} + {}^{1}_{0}\text{n} \rightarrow {}^{94}_{38}\text{Sr} + {}^{140}_{54}\text{Xe} + 2\,{}^{1}_{0}\text{n}$.
- Libère $\approx 200$ MeV par noyau.
- Les neutrons émis provoquent de nouvelles fissions : c’est la **réaction en chaîne**, principe des réacteurs nucléaires.
:::

:::formule Réaction en chaîne et contrôle
| Facteur $k$ | Régime |
| --- | --- |
| $k < 1$ | la réaction **s’éteint** |
| $k = 1$ | régime **critique** (réacteur stable) |
| $k > 1$ | régime **surcritique** |

$k$ est le nombre moyen de neutrons, issus d’une fission, qui provoquent une nouvelle fission. Les **barres de commande** (cadmium, bore) absorbent des neutrons pour maintenir $k = 1$ ; un **modérateur** (eau, graphite) ralentit les neutrons. Dans une bombe, $k > 1$ : la réaction s’emballe.
:::

:::formule Fusion nucléaire
La **fusion** assemble des noyaux légers :

$$
{}^{2}_{1}\text{H} + {}^{3}_{1}\text{H} \rightarrow {}^{4}_{2}\text{He} + {}^{1}_{0}\text{n} + 17{,}6\ \text{MeV}
$$

- Les noyaux, chargés positivement, se repoussent : il faut des températures très élevées (plasma) pour qu’ils se rapprochent assez. Au cœur du Soleil (environ $1{,}5 \times 10^{7}$ K), c’est la fusion de l’hydrogène en hélium qui produit l’énergie ; pour la fusion deutérium-tritium sur Terre, il faut plus de $10^{8}$ K.
- Libère plus d’énergie **par kilogramme** de combustible que la fission.
- Reste difficile à maîtriser sur Terre (recherche internationale, projet ITER) ; la bombe H utilise une fusion non contrôlée.
:::

:::formule Comparatif fission / fusion
| | Fission | Fusion |
| --- | --- | --- |
| Combustible | uranium 235, plutonium 239 | deutérium (extrait de l’eau) et tritium (produit à partir du lithium) |
| Température | ordinaire (neutrons lents) | $> 10^{8}$ K |
| Déchets | radioactifs à longue durée de vie | peu de déchets à longue durée de vie |
| Maîtrise | centrales nucléaires actuelles | en recherche |
| Énergie / kg de combustible | $\approx 8 \times 10^{13}$ J/kg | $\approx 3 \times 10^{14}$ J/kg (D-T) |
:::

## Effets biologiques et protection

:::formule Doses et radioprotection
Les rayonnements ionisants peuvent détruire ou modifier les cellules (brûlures, cancers, mutations). On mesure :
- la **dose absorbée** $D = E/m$, en gray (Gy = J/kg) ;
- la **dose équivalente** $H = w_R\,D$, en sievert (Sv), qui tient compte de la nocivité du rayonnement.

On se protège en **limitant la durée** d’exposition, en **s’éloignant** de la source (pour une source ponctuelle, le débit de dose varie comme $1/d^2$) et en interposant un **écran** adapté au rayonnement.
:::

:::remarque Utilisations
- **Médecine** : radiothérapie (cobalt 60), imagerie et traitement de la thyroïde (iode 131).
- **Datation** : carbone 14 (archéologie), uranium-plomb (géologie).
- **Énergie** : le Sénégal n’a pas de centrale nucléaire ; il développe surtout le solaire et l’éolien (parc éolien de Taïba Ndiaye). L’énergie solaire elle-même provient de la **fusion** de l’hydrogène dans le Soleil.
:::

## Ce qu’il faut retenir

- Radioactivité : $\alpha$, $\beta^-$, $\beta^+$, $\gamma$ ; lois de Soddy : conservation de $A$ et de $Z$.
- Loi $N = N_0 e^{-\lambda t}$, $A = \lambda N$, $T_{1/2} = \ln 2/\lambda$.
- Après $n$ demi-vies : $N = N_0/2^{n}$.
- $E = \Delta m\,c^2$ ; $1$ u $= 931{,}5$ MeV ; $1$ MeV $= 1{,}60 \times 10^{-13}$ J.
- Énergie de liaison $E_b/A$ max ≈ 8,8 MeV vers $A \approx 60$ : fusion des légers, fission des lourds.
- Fission : $\approx 200$ MeV/noyau, réaction en chaîne contrôlée ($k = 1$).
- Fusion : deutérium + tritium → hélium + 17,6 MeV, température extrême, Soleil.
- Trois facteurs de protection : temps, distance ($1/d^{2}$), écran adapté.
