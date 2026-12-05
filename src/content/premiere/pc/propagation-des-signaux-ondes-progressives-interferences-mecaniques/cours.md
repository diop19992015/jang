---
titre: P10. Propagation des signaux, ondes progressives, interférences mécaniques
accroche: Signal et onde, célérité · Double périodicité · Interférences mécaniques
series: S1, S2, S3, S4, S5
ordre: 21
duree: 60
demo: false
objectifs:
  - Signal et onde, célérité
  - Double périodicité
  - Interférences mécaniques
---

:::remarque À quoi ça sert au BAC ?
Ce chapitre des phénomènes vibratoires vous demande de distinguer **signal et onde**, de calculer la **célérité** d’une onde ($v = \\lambda \\cdot f$), de décrire la **double périodicité** (période spatiale $\\lambda$ et période temporelle $T$), puis d’expliquer les **interférences mécaniques** (renforcement et affaiblissement sur une corde ou une surface d’eau). Les questions de calcul de longueur d’onde et de superposition de deux ondes tombent régulièrement : c’est un chapitre à points faciles.
:::

## Signal et onde

:::definition Signal et onde
Un **signal** est une perturbation qui transmet une information (électrique, sonore, lumineuse…). Une **onde** est le transport d’une perturbation **sans transport de matière** : l’énergie se propage, les particules du milieu oscillent autour de leur position d’équilibre.
:::

:::formule Caractéristiques d’une onde progressive sinusoïdale
$$
v = \\frac{\\lambda}{T} = \\lambda \\cdot f
$$

| Grandeur | Symbole | Unité SI |
| --- | --- | --- |
| Célérité (vitesse de propagation) | $v$ | $\\mathrm{m \\cdot s^{-1}}$ |
| Longueur d’onde | $\\lambda$ | $\\mathrm{m}$ |
| Période | $T$ | $\\mathrm{s}$ |
| Fréquence | $f = 1/T$ | $\\mathrm{Hz}$ (hertz) |
:::

:::methode Calculer $v$, $\\lambda$, $f$ ou $T$
1. Identifier les grandeurs données et convertir en unités SI (cm → m, kHz → Hz, ms → s).
2. Utiliser $v = \\lambda f$, $f = 1/T$, $\\lambda = v/f$.
3. Vérifier l’ordre de grandeur : le son dans l’air $\\approx 340\\ \\mathrm{m \\cdot s^{-1}}$, la lumière dans le vide $= 3 \\times 10^{8}\\ \\mathrm{m \\cdot s^{-1}}$.
4. Donner le résultat avec l’unité et le nombre de chiffres significatifs de l’énoncé.
:::

:::exemple Onde sonore de $f = 200\\ \\mathrm{Hz}$ dans l’air ($v = 340\\ \\mathrm{m \\cdot s^{-1}}$)
$$
\\lambda = \\frac{v}{f} = \\frac{340}{200} = 1{,}7\\ \\mathrm{m}
$$

Une telle onde a une longueur d’onde de l’ordre de la taille d’une pièce : d’où la diffraction du son autour des obstacles.
:::

:::erreur Les erreurs qui coûtent des points
1. Confondre $v = \\lambda/T$ et $v = \\lambda \\cdot T$ : c’est le **produit** par la fréquence, ou le quotient par la période.
2. Oublier de convertir : $\\mathrm{kHz} \\to \\mathrm{Hz}$ ($10^{3}$), $\\mathrm{MHz} \\to \\mathrm{Hz}$ ($10^{6}$), cm → m.
3. Croire que l’onde transporte de la matière : seul le **signal** (l’énergie) se déplace, les particules oscillent en place.
:::

## Double périodicité

:::definition Double périodicité
Une onde progressive sinusoïdale présente deux périodicités : **temporelle** (au point fixe, la perturbation se répète chaque période $T$) et **spatiale** ( à un instant fixe, le profil de l’onde se répète chaque longueur d’onde $\\lambda$).
:::

:::formule Période temporelle et période spatiale
$$
T = \\frac{1}{f} \\qquad \\lambda = v \\cdot T
$$

| Lecture | Variable fixée | Période |
| --- | --- | --- |
| En un point du milieu | $x$ fixe, $t$ variable | $T$ (s) |
| À un instant donné | $t$ fixe, $x$ variable | $\\lambda$ (m) |
:::

:::methode Lire un graphique d’onde
1. **$y(t)$ en un point** : mesurer le temps entre deux maxima consécutifs → $T$ ; ensuite $f = 1/T$ et $\\lambda = vT$.
2. **$y(x)$ à un instant** : mesurer la distance entre deux maxima consécutifs → $\\lambda$ ; ensuite $f = v/\\lambda$.
3. Attention aux axes : temps en $\\mathrm{s}$ ou $\\mathrm{ms}$, distance en $\\mathrm{m}$ ou $\\mathrm{cm}$.
:::

:::exemple Onde sur une corde : $v = 50\\ \\mathrm{m \\cdot s^{-1}}$, $T = 0{,}02\\ \\mathrm{s}$
$$
\\lambda = vT = 50 \\times 0{,}02 = 1{,}0\\ \\mathrm{m} \\qquad f = \\frac{1}{T} = 50\\ \\mathrm{Hz}
$$

Le profil à un instant donné se répète toutes les $1{,}0\\ \\mathrm{m}$ ; en un point, la perturbation se répète toutes les $0{,}02\\ \\mathrm{s}$.
:::

:::piege Ne pas confondre $T$ et $\\lambda$ sur un graphique
Sur un graphe **en fonction du temps**, l’abscisse entre deux maxima est $T$ ; sur un graphe **en fonction de la position**, c’est $\\lambda$. Lire le titre de l’axe avant tout calcul : c’est l’erreur la plus fréquente à ce sujet.
:::

## Interférences mécaniques

:::definition Interférence
Lorsque deux ondes de **même nature** se rencontrent dans un milieu, le principe de superposition s’applique : le déplacement total est la **somme algébrique** des déplacements individuels. On observe des **interférences** : renforcement (constructives) ou affaiblissement (destructives).
:::

:::formule Superposition de deux ondes
$$
y_{\\text{totale}} = y_1 + y_2
$$

| Déphasage entre les ondes | Résultat |
| --- | --- |
| En phase ($\\Delta \\varphi = 0$) | **Renforcement** : $y = y_1 + y_2$ (maxima) |
| En opposition ($\\Delta \\varphi = 180\\degree$) | **Affaiblissement** : $y = y_1 - y_2$ (minima) |
| Ondes de même amplitude en opposition | **Annulation** totale ($y = 0$) |
:::

:::methode Déterminer renforcement ou affaiblissement
1. Calculer le **déphasage** $\\Delta \\varphi$ ou l’écart de marche $\\Delta r$ entre les deux ondes.
2. Si $\\Delta r = n\\lambda$ ($n$ entier) : ondes en phase → **renforcement**.
3. Si $\\Delta r = (n + \\frac{1}{2})\\lambda$ : opposition de phase → **affaiblissement** (annulation si amplitudes égales).
4. Vérifier que les deux ondes sont de même nature et de même fréquence (sinon pas d’interférence stable).
:::

:::exemple Interférence sur une corde
Deux ondes de même amplitude $A$ partant de chaque bout de la corde se rencontrent : là où elles sont en phase, l’amplitude totale vaut $2A$ ; là où elles sont en opposition, elle est nulle. Le nœud obtenu reste fixe : c’est le principe de la **corde vibrante** (guitare, diapason).
:::

:::remarque Interférences au quotidien
- **Corde de guitare** : les ondes réfléchies interfèrent, le stationnaire obtenu donne les harmoniques (nœuds et ventres fixes).
- **Surface d’eau** : deux points sources créent des stries de renforcement et d’affaiblissement observables au bord d’une fontaine.
- **Acoustique des salles** : des échos en phase renforcent la parole, en opposition la rendent incompréhensible — d’où les traitements acoustiques des amphithéâtres (Cheikh Anta Diop, UCAD).
:::

:::piege « Deux ondes qui se croisent se détruisent »
Faux : après la zone de superposition, **chaque onde continue son chemin** indépendamment (le principe de superposition ne les modifie pas durablement). Les interférences ne sont observables que dans la zone de recouvrement.
:::

## Ce qu’il faut retenir

- Signal = information transportée ; onde = transport d’énergie **sans transport de matière**.
- Célérité : $v = \\lambda f = \\lambda/T$ ($\\mathrm{m \\cdot s^{-1}}$) ; $\\lambda$ en m, $f$ en Hz, $T$ en s.
- Double périodicité : $T$ en un point (graphique en $t$), $\\lambda$ à un instant (graphique en $x$).
- Superposition : $y_{\\text{totale}} = y_1 + y_2$ ; en phase → renforcement, en opposition → affaiblissement.
- Renforcement si écart de marche $= n\\lambda$ ; affaiblissement si $= (n + \\tfrac{1}{2})\\lambda$.
- Après l’interférence, chaque onde continue sa trajectoire.
