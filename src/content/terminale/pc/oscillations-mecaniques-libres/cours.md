---
titre: P11. Oscillations mécaniques libres
accroche: Pendule élastique, période propre · Oscillations amorties · Analogie électrique-mécanique
series: S1, S2, S3, S4, S5, STIDD
ordre: 21
duree: 40
demo: false
statut: publie
objectifs:
  - Pendule élastique, période propre
  - Oscillations amorties
  - Analogie électrique-mécanique
partie: Physique — Oscillations et optique
source: https://samacours.com/programmes/terminale/sciences
---

:::remarque À quoi ça sert au BAC ?
Ce chapitre est le jumeau mécanique des oscillations électriques : même équation, mêmes propriétés, formules en miroir. Le BAC y pose trois questions typées — calculer la **période propre** d’un pendule élastique ($T_0 = 2\pi\sqrt{m/k}$), décrire les **oscillations amorties** (enveloppe exponentielle), et compléter le **tableau d’analogie mécanique-électrique**. Le pendule élastique sert aussi d’introduction aux vibrations des bâtiments et des ponts face au vent ou aux secousses.

:::

## Le pendule élastique

:::definition Pendule élastique
Un système élastique (masse accrochée à un ressort) est soumis à une force restauratrice proportionnelle à l’élongation : c’est un **pendule élastique**, qui oscille autour de sa position d’équilibre.
:::

:::formule Loi de Hooke
$$
\vec{F} = -k\,\vec{x}
$$

| Grandeur | Symbole | Unité SI |
| --- | --- | --- |
| Force élastique | $F$ | newton (N) |
| Raideur du ressort | $k$ | N·m$^{-1}$ |
| Élongation | $x$ | mètre (m) |

Le signe moins traduit le fait que la force est **restauratrice** : elle est toujours dirigée vers la position d’équilibre.
:::

:::formule Pulsation et période propres
$$
\boxed{\omega_0 = \sqrt{\frac{k}{m}} \quad (\text{rad·s}^{-1})}
$$

$$
\boxed{T_0 = 2\pi\sqrt{\frac{m}{k}} \quad (\text{s})}, \qquad f_0 = \frac{1}{2\pi}\sqrt{\frac{k}{m}}
$$

- La période **augmente** avec la masse (plus lourd, plus lent).
- La période **diminue** avec la raideur (plus raide, plus rapide).
- Elle ne dépend **pas de l’amplitude** (propriété d’isochronisme, dans le domaine des petites oscillations).
:::

:::exemple Ressort et masse
$m = 0{,}50$ kg sur un ressort de $k = 200$ N·m$^{-1}$ :
$$
T_0 = 2\pi\sqrt{\frac{0{,}50}{200}} = 2\pi \times 0{,}05 = 0{,}31\ \text{s}
$$

Si l’on double la raideur ($k = 400$ N·m$^{-1}$) : $T_0 = 0{,}31/\sqrt{2} = 0{,}22$ s.
:::

:::formule Comparaison : pendule simple gravitationnel
$$
T_0 = 2\pi\sqrt{\frac{L}{g}}
$$

Pour un pendule simple de longueur $L = 1$ m : $T_0 = 2{,}0$ s. La pesanteur joue le rôle de la raideur ($k \to mg$) : c’est la base de l’horloge de pesanteur et des compte-tours.
:::

:::erreur Les erreurs qui coûtent des points
1. Inverser $k$ et $m$ : c’est $T_0 = 2\pi\sqrt{m/k}$, pas $\sqrt{k/m}$.
2. Oublier le facteur $2\pi$ (fréquence et pulsation se confondent).
3. Utiliser la formule hors domaine des petites oscillations (ressort étiré au-delà de sa limite élastique).
:::

## Oscillations amorties

:::definition Oscillations amorties
En présence d’un frottement (air, résistance d’un support), l’énergie mécanique se dissipe : l’amplitude décroît d’une oscillation à l’autre. Ce sont des **oscillations amorties**.
:::

:::formule Enveloppe exponentielle
L’élongation s’écrit :
$$
x(t) = A_0\,e^{-\alpha t}\cos(\omega_1 t + \varphi)
$$

$$
\text{Enveloppe : } A(t) = A_0\,e^{-\alpha t}
$$

| Grandeur | Unité | Rôle |
| --- | --- | --- |
| $\alpha$ (coefficient d’amortissement) | s$^{-1}$ | vitesse de décroissance |
| $\omega_1$ (pulsation amortie) | rad·s$^{-1}$ | rythme des oscillations |
| $A_0$ | m | amplitude initiale |
:::

:::formule Temps de décroissance et qualité
$$
\text{Après } t = \frac{1}{\alpha} : A = \frac{A_0}{e} \approx 0{,}37\,A_0
$$

$$
\boxed{Q = \pi\,\frac{N}{\delta}} \quad \text{ou} \quad Q = \frac{\omega_0}{2\alpha}
$$

où $N$ est le nombre d’oscillations pour que l’amplitude soit divisée par $e$.

- Amortissement **faible** : beaucoup d’oscillations, $Q$ grand (bon oscillateur).
- Amortissement **fort** : l’oscillation disparaît en un ou deux cycles (système critique).
:::

:::exemple Un pendule amorti
Un pendule élastique a une enveloppe qui vaut 4 cm au départ et 1,5 cm après 5 oscillations. L’amplitude décroît régulièrement : en traçant $\ln A$ en fonction de $t$, on obtient une droite de pente $-\alpha$, ce qui permet de mesurer le coefficient d’amortissement du système — méthode classique de TP au BAC.
:::

:::remarque Les trois régimes
| Régime | Comportement | Exemple |
| --- | --- | --- |
| Amorti faible | oscillations lentes à s’éteindre | pendule élastique |
| Critique | retour à l’équilibre sans oscillation | amortisseurs de voiture |
| Sur-amorti | retour très lent | porte à fermeture lente |
:::

:::piege « Les oscillations amorties ont la même période »
Non : la pulsation amortie $\omega_1 = \sqrt{\omega_0^2 - \alpha^2}$ est **légèrement inférieure** à $\omega_0$. L’écart reste faible pour un amortissement faible, mais il existe bien.
:::

## Analogie électrique-mécanique

:::formule Le tableau d’analogie
Les équations du pendule élastique et du circuit RLC ont la **même forme** :

| Mécanique | Électrique | Unités |
| --- | --- | --- |
| Masse $m$ | Inductance $L$ | kg / H |
| Raideur $k$ | Inverse de la capacité $1/C$ | N·m$^{-1}$ / F$^{-1}$ |
| Élongation $x$ | Charge $q$ | m / C |
| Vitesse $v = \dot{x}$ | Courant $i = \dot{q}$ | m·s$^{-1}$ / A |
| Force $F$ | Fem $\mathcal{E}$ | N / V |
| Amortissement $b\dot{x}$ | Résistance $Ri$ | N / V |
| Pulsation $\omega_0 = \sqrt{k/m}$ | $\omega_0 = 1/\sqrt{LC}$ | rad·s$^{-1}$ |
:::

:::formule Équations comparées
$$
\text{Mécanique : } m\frac{d^{2}x}{dt^{2}} + b\frac{dx}{dt} + kx = F(t)
$$

$$
\text{Électrique : } L\frac{d^{2}q}{dt^{2}} + R\frac{dq}{dt} + \frac{q}{C} = \mathcal{E}(t)
$$

Les deux systèmes sont décrits par la même **équation différentielle linéaire du second ordre** : tous les résultats (résonance, amortissement, bande passante) sont valables dans les deux domaines.
:::

:::methode Utiliser l’analogie
1. Identifier le système mécanique et ses paramètres ($m$, $k$, $b$).
2. Les transporter dans le tableau : $m \to L$, $k \to 1/C$, $b \to R$.
3. Appliquer les formules électriques déjà connues ($\omega_0$, $\tau$, résonance).
4. Revenir au mécanique pour interpréter : c’est souvent plus rapide que de résoudre l’équation mécanique directement.
:::

:::remarque Applications au Sénégal
Les immeubles et les ponts sont des systèmes élastiques : leur période propre dépend de leur masse et de leur raideur. Connaître $T_0$ permet d’éviter la **résonance** avec le vent ou les secousses — d’où les études sismiques des bâtiments importants et le dimensionnement des ouvrages d’art comme le pont Faidherbe.
:::

## Ce qu’il faut retenir

- Loi de Hooke : $\vec{F} = -k\vec{x}$ (force restauratrice).
- Pendule élastique : $\omega_0 = \sqrt{k/m}$, $T_0 = 2\pi\sqrt{m/k}$ ; indépendant de l’amplitude.
- Pendule simple : $T_0 = 2\pi\sqrt{L/g}$.
- Oscillations amorties : $x(t) = A_0 e^{-\alpha t}\cos(\omega_1 t + \varphi)$ ; enveloppe exponentielle, $\omega_1 < \omega_0$.
- Qualité : $Q = \omega_0/2\alpha$ (ou $\pi N/\delta$) : plus $Q$ est grand, moins l’amortissement est fort.
- Analogie : $m \leftrightarrow L$, $k \leftrightarrow 1/C$, $x \leftrightarrow q$, $v \leftrightarrow i$, $b \leftrightarrow R$ : mêmes équations, mêmes phénomènes (résonance, amortissement).
