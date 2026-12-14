---
titre: P4. Calorimétrie
accroche: Chaleur et température · Quantité de chaleur, calorimètre · Chaleur latente
series: S1, S2, S3, S4, S5, STIDD
ordre: 15
duree: 60
demo: false
objectifs:
  - Chaleur et température
  - Quantité de chaleur, calorimètre
  - Chaleur latente
---

:::remarque À quoi ça sert au BAC ?
La calorimétrie est la partie « thermique » du programme : calculer $Q = mc\Delta T$ avec un corps chauffé ou refroidi, utiliser l’équation de **chauffage** (ou de mélange) avec un **calorimètre**, puis traiter les **changements d’état** avec la chaleur latente ($L$). Les sujets de BAC proposent souvent une mesure de capacité calorifique d’un solide ou le calcul d’énergie nécessaire à chauffer de l’eau (contexte quotidien : chauffe-eau solaire) : trois formules, une méthode, des points faciles.
:::

## Chaleur et température

:::definition Température et énergie thermique
La **température** ($T$, en ${}^{\circ}\mathrm{C}$ ou $\mathrm{K}$) mesure l’agitation moyenne des molécules ; la **chaleur** ($Q$, en $\mathrm{J}$) est l’énergie **transmise** d’un corps à un autre par effet thermique. Deux corps peuvent avoir la même température mais des énergies thermiques différentes (il faut connaître les masses et les capacités calorifiques).
:::

:::formule Conversion d’échelles de température
$$
\theta\ ({}^{\circ}\mathrm{C}) = T\ (\mathrm{K}) - 273{,}15 \qquad \Delta T (\mathrm{K}) = \Delta T ({}^{\circ}\mathrm{C})
$$

Une **différence** de température a la même valeur en kelvins et en degrés Celsius : on peut l’utiliser telle quelle dans $Q = mc\Delta T$.
:::

:::erreur Les erreurs qui coûtent des points
1. Utiliser $\theta$ (échelle Celsius) dans une formule où il faut $\Delta T$ : écrire $T_{\text{finale}}$ au lieu de $T_{\text{finale}} - T_{\text{initiale}}$.
2. Oublier l’unité SI : chaleur en **joules**, pas en calories (sauf conversion $1\ \mathrm{cal} = 4{,}18\ \mathrm{J}$).
3. Confondre chaleur ($Q$, énergie) et température ($T$, grandeur d’état).
:::

## Quantité de chaleur et capacité calorifique

:::formule Chaleur sensible (sans changement d’état)
$$
\boxed{Q = m \cdot c \cdot \Delta T}
$$

| Grandeur | Symbole | Unité SI |
| --- | --- | --- |
| Chaleur échangée | $Q$ | $\mathrm{J}$ |
| Masse | $m$ | $\mathrm{kg}$ |
| Capacité massique (capacité calorifique) | $c$ | $\mathrm{J \cdot kg^{-1} \cdot K^{-1}}$ |
| Variation de température | $\Delta T = T_f - T_i$ | $\mathrm{K}$ (ou ${}^{\circ}\mathrm{C}$) |
:::

:::formule Capacités calorifiques à connaître
| Substance | $c$ ($\mathrm{J \cdot kg^{-1} \cdot K^{-1}}$) |
| --- | --- |
| Eau | $4180 \approx 4200$ |
| Aluminium | $900$ |
| Cuivre | $385$ |
| Fer | $450$ |
| Verre | $840$ |
| Bois | $\approx 1700$ |
:::

:::methode Calculer une quantité de chaleur
1. Identifier le sens : corps qui **donne** la chaleur ($Q < 0$) ou qui **reçoit** ($Q > 0$).
2. Convertir en SI : $m$ en $\mathrm{kg}$, $\Delta T = T_{\text{finale}} - T_{\text{initiale}}$ en $\mathrm{K}$ ou ${}^{\circ}\mathrm{C}$.
3. Appliquer $Q = mc\Delta T$ et donner l’unité $\mathrm{J}$.
4. Vérifier le signe : un corps qui se refroidit a $\Delta T < 0$, donc $Q < 0$ (il cède de la chaleur).
:::

:::exemple Chauffer $2{,}0\ \mathrm{kg}$ d’eau de $20\ {}^{\circ}\mathrm{C}$ à $80\ {}^{\circ}\mathrm{C}$
$$
Q = mc\Delta T = 2{,}0 \times 4180 \times (80 - 20) = 2{,}0 \times 4180 \times 60 = 501\,600\ \mathrm{J} \approx 5{,}0 \times 10^{5}\ \mathrm{J}
$$

Soit environ $0{,}14\ \mathrm{kWh}$ : c’est l’ordre de grandeur d’un chauffe-eau.
:::

:::remarque Pourquoi l’eau chauffe-t-elle si lentement ?
Son $c = 4180\ \mathrm{J \cdot kg^{-1} \cdot K^{-1}}$ est élevé : elle stocke beaucoup d’énergie pour peu de variation de température. C’est pour cela qu’on utilise l’eau comme **fluide caloporteur** (radiateurs, bouillottes) et que le climat côtier de Dakar est tempéré par l’océan.
:::

## Le calorimètre

:::definition Calorimètre
Un **calorimètre** est un appareil isolé (thermos) permettant d’échanger la chaleur entre un corps et l’eau du caloriomètre **sans perte avec l’extérieur**. On suppose : $Q_{\text{reçu}} + Q_{\text{cédé}} = 0$.
:::

:::formule Équation de chauffage (ou de mélange)
$$
\boxed{Q_{\text{cédé}} + Q_{\text{reçu}} = 0}
$$

Exemple : un solide chaud plongé dans l’eau du calorimètre :

$$
m_s c_s (T_f - T_{s,i}) + m_w c_w (T_f - T_{w,i}) + m_c c_c (T_f - T_{w,i}) = 0
$$

($m_c$, $c_c$ : masse et capacité du calorimètre lui-même, souvent négligé ou donné).
:::

:::methode Résoudre un problème de calorimétrie
1. Lister : $m$, $c$, $T_i$ de chaque corps, $T_f$ inconnue ou $m$ inconnue.
2. Écrire $Q_{\text{cédé}} + Q_{\text{reçu}} = 0$ (le corps chaud a $T_f < T_{s,i}$ : $Q_s < 0$).
3. Remplacer par $mc(T_f - T_i)$ avec les SI.
4. Résoudre l’équation (souvent un seul $T_f$ inconnue).
5. Vérifier : $T_f$ doit être **entre** les deux températures initiales.
:::

:::exemple Mélange : $0{,}50\ \mathrm{kg}$ de cuivre à $100\ {}^{\circ}\mathrm{C}$ dans $1{,}0\ \mathrm{kg}$ d’eau à $20\ {}^{\circ}\mathrm{C}$ ($c_{Cu} = 385\ \mathrm{J \cdot kg^{-1} \cdot K^{-1}}$, calorimètre négligé)
$$
0{,}50 \times 385 \times (T_f - 100) + 1{,}0 \times 4180 \times (T_f - 20) = 0
$$
$$
192{,}5\,T_f - 19\,250 + 4180\,T_f - 83\,600 = 0 \Rightarrow 4372{,}5\,T_f = 102\,850
$$
$$
T_f \approx 23{,}5\ {}^{\circ}\mathrm{C}
$$

Le résultat est bien entre 20 et 100 ${}^{\circ}\mathrm{C}$ ✓ (le cuivre, à petit $c$, n’a que peu refroidi l’eau).
:::

:::piege Signes des $\Delta T$
Le corps chaud **se refroidit** : $T_f - T_{\text{chaud}}$ est négatif. Le corps froid se réchauffe : $T_f - T_{\text{froid}}$ est positif. La somme doit être **nulle** : si vous trouvez les deux positifs, vous avez inversé un signe.
:::

## Les changements d’état et la chaleur latente

:::definition Chaleur latente
La **chaleur latente** est l’énergie absorbée (ou libérée) lors d’un **changement d’état**, à température constante : elle casse (ou reforme) les liaisons entre molécules sans faire varier $T$.
:::

:::formule Chaleur de changement d’état
$$
\boxed{Q = m \cdot L}
$$

| Grandeur | Symbole | Unité SI |
| --- | --- | --- |
| Masse | $m$ | $\mathrm{kg}$ |
| Chaleur latente | $L$ | $\mathrm{J \cdot kg^{-1}}$ |
| Chaleur échangée | $Q$ | $\mathrm{J}$ |
:::

:::formule Chaleurs latentes de l’eau (à connaître)
| Transition | $L$ ($\mathrm{J \cdot kg^{-1}}$) | Sens |
| --- | --- | --- |
| Vaporisation (liquide → gaz) à $100\ {}^{\circ}\mathrm{C}$ | $L_v = 2{,}26 \times 10^{6}$ | absorbée (chauffage) |
| Solidification (liquide → solide) à $0\ {}^{\circ}\mathrm{C}$ | $L_f = 3{,}34 \times 10^{5}$ | libérée (refroidissement) |
:::

:::formule Courbe de chauffe d’un corps pur
$$
Q_{\text{total}} = mc\Delta T_{\text{échauffement}} + mL_{\text{fusion}} + mc\Delta T_{\text{liquide}} + mL_{\text{vaporisation}} + \dots
$$

Pendant les changements d’état, $T$ **reste constante** (palier sur la courbe) : l’énergie va à la rupture des liaisons, pas à l’agitation.
:::

:::exemple Évaporer $0{,}10\ \mathrm{kg}$ d’eau à $100\ {}^{\circ}\mathrm{C}$
$$
Q = mL_v = 0{,}10 \times 2{,}26 \times 10^{6} = 2{,}26 \times 10^{5}\ \mathrm{J}
$$

C’est **quatre fois plus** que pour chauffer cette même eau de 0 à 100 ${}^{\circ}\mathrm{C}$ ($4{,}18 \times 10^{4}\ \mathrm{J}$) : les transitions d’état sont très coûteuses en énergie.
:::

:::remarque Applications au Sénégal
- Les **chauffe-eau solaires** (thermosiphon) des hôtels et ménages chauffent l’eau avec le soleil : dimensionner, c’est calculer $Q = mc\Delta T$.
- L’**évaporation** de l’eau du fleuve Gambie ou des bolongs rafraîchit l’air : c’est la chaleur latente de vaporisation qui absorbe l’énergie.
- La glace des **poches réfrigérantes** fond à $0\ {}^{\circ}\mathrm{C}$ en absorbant $L_f$ : elle garde les produits frais sans changer de température.
:::

## Ce qu’il faut retenir

- Température (${}^{\circ}\mathrm{C}$, $\mathrm{K}$) ≠ chaleur ($Q$, $\mathrm{J}$) ; $\Delta T$ en $\mathrm{K}$ ou ${}^{\circ}\mathrm{C}$ (même valeur).
- Chaleur sensible : $Q = mc\Delta T$ ; $c_{\text{eau}} = 4180\ \mathrm{J \cdot kg^{-1} \cdot K^{-1}}$.
- Calorimètre : $Q_{\text{cédé}} + Q_{\text{reçu}} = 0$ ; $T_f$ forcément entre les températures initiales.
- Chaleur latente : $Q = mL$ ; $L_v(\text{eau}) = 2{,}26 \times 10^6\ \mathrm{J \cdot kg^{-1}}$, $L_f = 3{,}34 \times 10^5\ \mathrm{J \cdot kg^{-1}}$.
- Pendant un changement d’état : température **constante**.
- Toujours : masses en $\mathrm{kg}$, énergies en $\mathrm{J}$, signes vérifiés.
