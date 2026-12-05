---
titre: Travail et puissance : exercices d’entraînement
difficulte: 1
type: entrainement
indices:
  - Écris toujours la formule avant de calculer : W = F d cos θ.
  - Pense aux unités : J = N·m, W = J/s, et les minutes doivent être converties en secondes.
  - Pour le travail du poids, vérifie le signe selon qu’on monte ou qu’on descend.
---

## Énoncé

On prend $g = 9{,}8\ \mathrm{m \cdot s^{-2}}$.

1. Définir le travail d’une force constante et donner son unité SI.
2. Un ouvrier tire une caisse avec une force de $120\ \mathrm{N}$ (horizontale) sur une distance de $8\ \mathrm{m}$. Calculer le travail de cette force.
3. Si la même force s’exerce à $60\degree$ du déplacement, que vaut le travail ?
4. Un cycliste monte une pente : le travail du poids est $-3000\ \mathrm{J}$. Que vaut le travail du poids quand il redescend la même pente ?
5. Une force de $50\ \mathrm{N}$ est perpendiculaire au déplacement de $3\ \mathrm{m}$ : calculer son travail et dire de quel type il s’agit.
6. Calculer le travail du poids lors de la montée d’un immeuble de $30\ \mathrm{m}$ pour un homme de $60\ \mathrm{kg}$.
7. Un moteur effectue $24\,000\ \mathrm{J}$ de travail en $6\ \mathrm{s}$. Calculer sa puissance moyenne.
8. Une machine élève un seau de $25\ \mathrm{kg}$ à $4\ \mathrm{m/s}$. Quelle est la puissance de la force motrice ? ($P = m g v$)

## Solution

**1. Définition.**

Le travail d’une force constante est le produit scalaire de la force par le déplacement : $W = F d \cos\theta$. Son unité SI est le **joule** ($\mathrm{J}$), avec $1\ \mathrm{J} = 1\ \mathrm{N \cdot m}$.

**2. Travail d’une force horizontale.**

Données : $F = 120\ \mathrm{N}$, $d = 8\ \mathrm{m}$, $\theta = 0\degree$.

$$
W = F \, d \, \cos 0\degree = 120 \times 8 \times 1 = 960\ \mathrm{J}
$$

Le travail est moteur : $W = +960\ \mathrm{J}$.

**3. Force à $60\degree$.**

$\cos 60\degree = 0{,}5$ :

$$
W = F \, d \, \cos 60\degree = 120 \times 8 \times 0{,}5 = 480\ \mathrm{J}
$$

Le travail négocié n’est plus que de $480\ \mathrm{J}$ : une force inclinée travaille moins qu’une force parallèle.

**4. Travail du poids à la descente.**

Le travail du poids ne dépend que des positions initiale et finale : en descendant, le déplacement vertical est l’opposé, donc le travail change de signe :

$$
W_{P,\text{descente}} = +3000\ \mathrm{J}
$$

Le travail devient moteur : le poids aide la descente.

**5. Force perpendiculaire.**

$$
W = F \, d \, \cos 90\degree = 50 \times 3 \times 0 = 0\ \mathrm{J}
$$

Le travail est **nul** : la force ne fournit ni n’enlève d’énergie au mobile.

**6. Montée d’un immeuble.**

Données : $m = 60\ \mathrm{kg}$, $\Delta z = +30\ \mathrm{m}$.

$$
W_{P} = - m g \Delta z = - 60 \times 9{,}8 \times 30 = -17\,640\ \mathrm{J} \approx -17{,}6\ \mathrm{kJ}
$$

Le travail du poids est résistant : $W_P \approx -17{,}6\ \mathrm{kJ}$. C’est l’énergie que l’homme doit fournir contre le poids (au moins).

**7. Puissance moyenne.**

Données : $W = 24\,000\ \mathrm{J}$, $\Delta t = 6\ \mathrm{s}$.

$$
\overline{P} = \frac{W}{\Delta t} = \frac{24\,000}{6} = 4000\ \mathrm{W} = 4\ \mathrm{kW}
$$

Le moteur développe une puissance moyenne de $4\ \mathrm{kW}$.

**8. Puissance pour élever un seau.**

La force motrice compense le poids : $F = m g = 25 \times 9{,}8 = 245\ \mathrm{N}$. Avec $v = 4\ \mathrm{m \cdot s^{-1}}$ :

$$
P = F \, v = 245 \times 4 = 980\ \mathrm{W}
$$

La puissance développée est $980\ \mathrm{W}$ (presque $1\ \mathrm{kW}$).

:::remarque Contrôle des résultats
- Un travail de quelques centaines de joules pour de petites manœuvres est plausible.
- Le travail du poids est négatif à la montée et positif à la descente : signes vérifiés.
- $P = W/t$ et $P = Fv$ donnent des watts : $[\mathrm{J/s}] = [\mathrm{N \cdot m/s}]$ ✓.
- Si la puissance obtenue était $0{,}004\ \mathrm{W}$, vérifier les conversions (minutes → secondes).
:::
