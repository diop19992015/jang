---
titre: P3. Énergie potentielle. Énergie mécanique
accroche: Énergie potentielle de pesanteur et élastique · Conservation de l’énergie mécanique · Dégradation de l’énergie
series: S1, S2, S3, S4, S5
ordre: 14
duree: 60
demo: false
objectifs:
  - Énergie potentielle de pesanteur et élastique
  - Conservation de l’énergie mécanique
  - Dégradation de l’énergie
---

:::remarque À quoi ça sert au BAC ?
Ce chapitre est le cœur de la mécanique énergétique au BAC : calculer une énergie potentielle de pesanteur ($E_p = mgh$), d’une énergie élastique ($E_{pe} = \\frac{1}{2}kx^2$), puis appliquer le **principe de conservation de l’énergie mécanique** pour résoudre un problème de chute, de ressort ou de montagnes russes. L’essai expérimental « étudier la conservation de l’énergie mécanique » (chute libre, pendule, ressort) est au programme : c’est souvent le sujet complet, avec courbes et points de mesure.
:::

## Les deux formes d’énergie potentielle

:::definition Énergie potentielle
L’**énergie potentielle** est l’énergie qu’un système possède en raison de sa **position** ou de sa **configuration** (dans un champ, ou à cause d’une déformation). Elle se convertit en énergie cinétique quand le système se déplace.
:::

:::formule Énergie potentielle de pesanteur
$$
\boxed{E_p = m \cdot g \cdot h}
$$

| Grandeur | Symbole | Unité SI |
| --- | --- | --- |
| Masse | $m$ | $\\mathrm{kg}$ |
| Accélération de la pesanteur | $g$ | $\\mathrm{m \\cdot s^{-2}}$ ($\\approx 9{,}8\\ \\mathrm{m \\cdot s^{-2}}$) |
| Hauteur | $h$ | $\\mathrm{m}$ |
| Énergie potentielle | $E_p$ | $\\mathrm{J}$ (joule) |
:::

:::methode Choisir le niveau de référence pour $h$
1. On fixe arbitrairement un niveau $h = 0$ (souvent le sol ou le point le plus bas).
2. $h$ est **algébrique** : au-dessus du niveau, $h > 0$ ; en dessous, $h < 0$ (donc $E_p < 0$).
3. Seules les **différences** $\\Delta E_p$ ont un sens physique dans un calcul.
:::

:::formule Énergie potentielle élastique d’un ressort
$$
\boxed{E_{pe} = \frac{1}{2} k x^{2}}
$$

| Grandeur | Symbole | Unité SI |
| --- | --- | --- |
| Raideur du ressort | $k$ | $\\mathrm{N \\cdot m^{-1}}$ |
| Déformation (allongement ou compression) | $x$ | $\\mathrm{m}$ |
| Énergie potentielle élastique | $E_{pe}$ | $\\mathrm{J}$ |
:::

:::exemple Un ressort de raideur $k = 200\\ \\mathrm{N \\cdot m^{-1}}$ étiré de $x = 0{,}10\\ \\mathrm{m}$
$$
E_{pe} = \frac{1}{2} \times 200 \times (0{,}10)^{2} = 1{,}0\ \mathrm{J}
$$
:::

:::erreur Les erreurs qui coûtent des points
1. Oublier de convertir en unités SI : $h$ en cm → m, $k$ en $\\mathrm{N \\cdot cm^{-1}}$ → $\\mathrm{N \\cdot m^{-1}}$.
2. Prendre $x$ = longueur totale du ressort au lieu de la **déformation**.
3. Oublier que $E_p$ dépend du repère de hauteur : ne comparer que des $\\Delta E_p$.
:::

## Énergie cinétique et énergie mécanique

:::formule Énergie cinétique et énergie mécanique
$$
E_c = \frac{1}{2} m v^{2} \qquad E_m = E_c + E_p
$$

| Grandeur | Symbole | Unité SI |
| --- | --- | --- |
| Vitesse | $v$ | $\\mathrm{m \\cdot s^{-1}}$ |
| Énergie cinétique | $E_c$ | $\\mathrm{J}$ |
| Énergie mécanique | $E_m$ | $\\mathrm{J}$ |
:::

:::methode Calculer $E_m$ en un point
1. Choisir le niveau $h = 0$.
2. Mesurer la hauteur $h$ du point (coordonnée) et la vitesse $v$ en ce point.
3. Calculer $E_p = mgh$ puis $E_c = \\frac{1}{2}mv^2$.
4. $E_m = E_c + E_p$ (toujours en $\\mathrm{J}$, SI).
:::

:::exemple Bille lancée depuis $h = 2{,}0\\ \\mathrm{m}$ ($m = 0{,}2\\ \\mathrm{kg}$, $g = 10\\ \\mathrm{m \\cdot s^{-2}}$)
Au niveau du sol ($h = 0$) :
$$
E_m = mgh = 0{,}2 \times 10 \times 2{,}0 = 4{,}0\ \mathrm{J}
$$
C’est $E_c$ au sol (car $E_p = 0$) : $\\frac{1}{2}mv^2 = 4{,}0\\ \\mathrm{J} \\Rightarrow v = \\sqrt{2 \\times 4{,}0 / 0{,}2} = \\sqrt{40} \\approx 6{,}3\\ \\mathrm{m \\cdot s^{-1}}$.
:::

## La conservation de l’énergie mécanique

:::definition Principe de conservation de l’énergie mécanique
Si les **forces non conservative** sont négligeables (frottements, résistance de l’air), l’énergie mécanique est **constante** au cours du mouvement :

$$
\boxed{E_m = E_c + E_p = \text{constante}}
$$

et donc : $E_{m,1} = E_{m,2}$ entre deux points du trajet.
:::

:::methode Résoudre un problème par conservation de l’énergie
1. Choisir deux points A (départ) et B (arrivée).
2. Écrire $E_{m,A} = E_{m,B}$ : $E_{c,A} + E_{p,A} = E_{c,B} + E_{p,B}$.
3. Remplacer chaque terme ($mgh$, $\\frac{1}{2}mv^2$, $\\frac{1}{2}kx^2$) et l’unité SI.
4. Inconnue unique → résoudre (souvent $v_B$ ou $h_B$).
5. Vérifier : la somme reste constante, l’énergie ne peut pas être « créée ».
:::

:::exemple Chute libre sans frottement
Un objet lancé vers le haut avec $v_0$ atteint une hauteur maximale $h_{max}$ où $v = 0$ :

$$
\frac{1}{2} m v_0^{2} = m g h_{max} \quad \Rightarrow \quad h_{max} = \frac{v_0^{2}}{2g}
$$

La masse se simplifie : la hauteur atteinte ne dépend **pas** de la masse (résultat de Galilée).
:::

:::exemple Ressort et bloc (énergie mécanique totale)
Un bloc collé à un ressort (raideur $k$) comprimé de $x_0$ puis relâché (sans frottement) :

$$
\frac{1}{2} k x_0^{2} = \frac{1}{2} m v^{2} \quad \Rightarrow \quad v = x_0 \sqrt{\frac{k}{m}}
$$

L’énergie élastique se convertit intégralement en énergie cinétique à l’instant où le ressort reprend sa longueur naturelle.
:::

:::piege « L’énergie mécanique diminue quand ça monte »
Non : dans un mouvement sans frottement, $E_m$ est **constante** : quand la bille monte, $E_p$ augmente **au détriment** de $E_c$ (elle ralentit), mais la somme reste égale. C’est $E_p$ et $E_c$ qui se compensent, pas $E_m$.
:::

## La dégradation de l’énergie

:::definition Dégradation de l’énergie
En présence de **frottements** (forces non conservative), l’énergie mécanique **diminue** : elle se transforme en énergie **interne** (thermique) des corps, qui n’est plus récupérable pour le mouvement.
:::

:::formule Bilan énergétique avec frottements
$$
E_{m,1} = E_{m,2} + W_{\text{frottements}}
$$

$W_{\\text{frottements}}$ (en $\\mathrm{J}$) est l’énergie dissipée : elle augmente la température des surfaces en contact.
:::

:::remarque Rendement et pertes
- **Rendement** : $\\eta = \\frac{E_{\\text{utile}}}{E_{\\text{fournie}}} \\times 100\\ \\mathrm{\\%}$, toujours $< 100\\ \\mathrm{\\%}$.
- Un escalier, une montagnes russes, une voiture : les frottements transforment une partie de $E_m$ en chaleur.
- L’énergie totale (y compris l’énergie interne) est conservée : c’est l’**énergie mécanique** qui se dégrade.
:::

:::remarque Contexte sénégalais
Les **panneaux solaires** convertissent l’énergie lumineuse en énergie électrique ; les pertes par effet Joule et par résistance des câbles illustrent la dégradation : au Sénégal, les réseaux solaires des villages (forages, éclairage) dimensionnent leurs batteries justement pour limiter ces pertes.
:::

## Ce qu’il faut retenir

- $E_p = mgh$ ($\\mathrm{J}$), $h$ repéré par rapport à un niveau choisi ; $E_{pe} = \\frac{1}{2}kx^2$.
- $E_c = \\frac{1}{2}mv^2$ ; $E_m = E_c + E_p$.
- Sans force non conservative : **$E_m$ = constante** → $E_{m,A} = E_{m,B}$.
- Avec frottements : $E_m$ diminue, l’énergie devient **interne** (chaleur) ; $\\eta < 100\\ \\mathrm{\\%}$.
- Toujours : unités SI, deux points du trajet, équation d’énergie équilibrée.
