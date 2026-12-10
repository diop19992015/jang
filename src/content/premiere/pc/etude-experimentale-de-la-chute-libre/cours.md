---
titre: P1. Étude expérimentale de la chute libre
accroche: Lois de la chute libre · Équations horaires · Relation v² = 2gz
series: L2
ordre: 1
duree: 40
demo: false
objectifs:
  - Lois de la chute libre
  - Équations horaires
  - Relation v² = 2gz
---

:::remarque À quoi ça sert au BAC ?
La chute libre est le cas le plus simple du mouvement uniformément accéléré (MUA). Au BAC, on vous demande de relever des données d’expérience (hauteur, temps de chute), de vérifier une loi par un graphique ($h \propto t^2$ ou $v \propto t$), d’en déduire l’accélération de la pesanteur $g$, puis d’écrire les équations horaires et la relation $v^2 = 2gz$. Ce chapitre ouvre la porte aux questions de mécanique qui rapportent 3 à 4 points sûrs.
:::

## La chute libre : définition

:::definition Chute libre
Un mobile est en **chute libre** quand il est soumis au **seul champ de pesanteur**, avec une vitesse initiale nulle. Son mouvement est **rectiligne**, **uniformément accéléré** (MUA) : l’accélération est constante en norme et en direction.
:::

:::formule Accélération de la pesanteur
$$
\vec{a} = \vec{g}, \qquad g \simeq 9{,}8\ \mathrm{m \cdot s^{-2}} \simeq 10\ \mathrm{m \cdot s^{-2}}
$$

- $g$ : accélération de la pesanteur, en mètres par seconde carrée ($\mathrm{m \cdot s^{-2}}$) ;
- direction : **verticale**, vers le bas (sens de la chute) ;
- sur Terre, $g$ varie légèrement : $\approx 9{,}8$ à Dakar, un peu moins à l’équateur.
:::

:::remarque Chute libre et « chute simple »
En chute libre, on **néglige les frottements** (traînée de l’air). Un parachutiste en chute libre n’en est pas un : l’air exerce une force. Le cas idéal, c’est une pierre lâchée d’un toit : $v_0 = 0$ et $a = g$ constant.
:::

## Les lois expérimentales de la chute libre

Une expérience classique : on lâche un poids d’une hauteur $h$ et on mesure le temps de chute $t$ avec un chronomètre (ou un électroaimant qui libère le mobile). On obtient deux lois :

:::formule Les deux lois de la chute libre
$$
v = g \cdot t \qquad \text{(la vitesse est proportionnelle au temps)}
$$

$$
h = \frac{1}{2} g \cdot t^{2} \qquad \text{(la hauteur parcourue est proportionnelle au carré du temps)}
$$

| Grandeur | Symbole | Unité SI |
| --- | --- | --- |
| Vitesse | $v$ | $\mathrm{m \cdot s^{-1}}$ |
| Temps | $t$ | $\mathrm{s}$ |
| Hauteur parcourue | $h$ | $\mathrm{m}$ |
| Accélération | $g$ | $\mathrm{m \cdot s^{-2}}$ |
:::

:::methode Vérifier les lois par un graphique
1. Relever plusieurs couples $(t ; h)$ par l’expérience.
2. Tracer $h$ en fonction de $t^2$ : la courbe doit être une **droite passant par l’origine**.
3. La pente vaut $\dfrac{g}{2}$ : on en déduit $g = 2 \times \text{pente}$.
4. Tracer aussi $v$ en fonction de $t$ : droite de pente $g$.
:::

:::exemple Contrôle des ordres de grandeur
Un objet lâché sans vitesse initiale après $t = 1\ \mathrm{s}$ :

$$
v = g \cdot t = 9{,}8 \times 1 = 9{,}8\ \mathrm{m \cdot s^{-1}}
$$

$$
h = \frac{1}{2} g t^{2} = \frac{1}{2} \times 9{,}8 \times 1^{2} = 4{,}9\ \mathrm{m}
$$

Après $2\ \mathrm{s}$ : $v = 19{,}6\ \mathrm{m \cdot s^{-1}}$ mais $h = 19{,}6\ \mathrm{m}$ : la hauteur quadruple quand le temps double (loi en $t^2$).
:::

## Les équations horaires

Les équations horaires donnent la position et la vitesse en fonction du temps. Pour un MUA de vitesse initiale $v_0$ et d’accélération $a$ constantes :

:::formule Équations horaires générales
$$
v(t) = v_0 + a \cdot t
$$

$$
x(t) = x_0 + v_0 \cdot t + \frac{1}{2} a \cdot t^{2}
$$
:::

:::formule Équations horaires de la chute libre
Avec $v_0 = 0$, $a = g$, et $x_0 = 0$ au point de lâcher :

$$
\boxed{v = g \cdot t}
$$

$$
\boxed{h = \frac{1}{2} g \cdot t^{2}}
$$

- $h$ : hauteur **parcourue** depuis le lâcher (pas la hauteur restante !) ;
- pour un mobile lancé vers le bas avec $v_0 \neq 0$ : $v = v_0 + g t$ et $h = v_0 t + \frac{1}{2} g t^2$.
:::

:::erreur Les erreurs qui coûtent des points
1. Confondre la hauteur **parcourue** $h$ et la hauteur **restante** $H - h$ : si le mobile part du sol vers le haut, attention au signe de $g$.
2. Oublier le facteur $\frac{1}{2}$ dans $h = \frac{1}{2} g t^2$.
3. Écrire $v = g t^2$ : la vitesse est en $t$, la hauteur en $t^2$.
:::

## La relation $v^2 = 2gz$

:::formule Relation sans temps
$$
\boxed{v^{2} = 2 g z}
$$

- $v$ : vitesse du mobile en $\mathrm{m \cdot s^{-1}}$ ;
- $g$ : accélération de la pesanteur en $\mathrm{m \cdot s^{-2}}$ ;
- $z$ : hauteur **parcourue** en $\mathrm{m}$ ;
- $v = \sqrt{2gz}$ (le sens de la chute impose $v > 0$).
:::

:::methode Choisir la bonne relation
1. Si la question parle du **temps** $t$ : utiliser $v = gt$ et $h = \frac{1}{2}gt^2$.
2. Si le **temps est inconnu ou inutile** : utiliser directement $v^2 = 2gz$.
3. Vérifier les unités : $[\mathrm{m \cdot s^{-2}} \times \mathrm{m}] = [\mathrm{m^2 \cdot s^{-2}}] = [v^2]$. ✓
:::

:::exemple Utiliser $v^2 = 2gz$
Un objet tombe de $h = 20\ \mathrm{m}$ (hauteur d’un bâtiment de Dakar) :

$$
v = \sqrt{2 g h} = \sqrt{2 \times 9{,}8 \times 20} = \sqrt{392} \approx 19{,}8\ \mathrm{m \cdot s^{-1}}
$$

Avec $g \simeq 10\ \mathrm{m \cdot s^{-2}}$ : $v = \sqrt{400} = 20\ \mathrm{m \cdot s^{-1}}$. Le temps correspondant : $t = v/g = 20/10 = 2\ \mathrm{s}$.
:::

:::piege Attention à la hauteur restante
Si on demande « à quelle vitesse l’objet arrive-t-il au sol en tombant de $20\ \mathrm{m}$ ? », $z = 20\ \mathrm{m}$ est bien la hauteur parcourue. Si le mobile part du sol vers le haut avec $v_0$ et qu’on demande sa vitesse à $10\ \mathrm{m}$ de hauteur, la relation devient $v^2 = v_0^2 - 2gz$ (l’accélération est **contre** le mouvement).
:::

## Mesurer $g$ en expérience

:::methode Protocole de mesure de $g$
1. Lâcher un mobile d’une hauteur $h$ mesurée au mètre ruban (incertitude $\pm 1\ \mathrm{mm}$).
2. Mesurer le temps de chute $t$ (chronomètre ou capteur de chute, incertitude dépend de l’appareil).
3. Calculer $g = \dfrac{2h}{t^{2}}$ pour chaque relevé.
4. Prendre la **moyenne** des valeurs et conclure : $g \approx 9{,}8\ \mathrm{m \cdot s^{-2}}$ (ou $10\ \mathrm{m \cdot s^{-2}}$ en ordre de grandeur).
:::

:::remarque Mesure plus fine
On peut aussi tracer $h$ en fonction de $t^2$ : la courbe est une droite d’origine zéro dont la pente $p$ donne $g = 2p$. Cette méthode atténue les erreurs de mesure car elle utilise **tous** les relevés.
:::

## Ce qu’il faut retenir

- La chute libre est un **MUA** : $\vec{a} = \vec{g}$, verticale vers le bas, $g \approx 9{,}8\ \mathrm{m \cdot s^{-2}} \approx 10\ \mathrm{m \cdot s^{-2}}$.
- Lois : $v = g t$ (vitesse en $t$) et $h = \frac{1}{2} g t^2$ (hauteur en $t^2$).
- Équations horaires avec $v_0 \neq 0$ : $v = v_0 + gt$, $h = v_0 t + \frac{1}{2} g t^2$.
- Relation sans temps : $v^2 = 2gz$, d’où $v = \sqrt{2gz}$.
- Expérience : $g = 2h/t^2$ ; vérification par la droite $h = f(t^2)$ de pente $g/2$.
- Les unités : $v$ en $\mathrm{m \cdot s^{-1}}$, $h$ en $\mathrm{m}$, $t$ en $\mathrm{s}$, $g$ en $\mathrm{m \cdot s^{-2}}$.
