---
titre: P6. Dipôles actifs
accroche: Force électromotrice et résistance interne · Association de générateurs · Loi de Pouillet
series: S1, S2, S3, S4, S5, STIDD
ordre: 16
duree: 40
demo: false
objectifs:
  - Force électromotrice et résistance interne
  - Association de générateurs
  - Loi de Pouillet
---

:::remarque À quoi ça sert au BAC ?
Le générateur réel (f.e.m. + résistance interne) et la loi de Pouillet sont les grands classiques des sujets BAC S : calculer la tension aux bornes en charge, comparer court-circuit et repos, associer des piles, calculer une puissance. Ce chapitre fait le lien entre tension, intensité et puissance : il ouvre la moitié des exercices d’électricité.
:::

## Le générateur réel

:::definition Force électromotrice (f.e.m.)
La **force électromotrice** $\mathcal{E}$ d’un générateur est la tension à ses bornes lorsque **aucun courant ne circule** (circuit ouvert). Elle traduit l’énergie fournie par unité de charge. Son unité est le **volt** ($\mathrm{V}$).
:::

:::definition Résistance interne
Tout générateur réel possède une **résistance interne** $r$ (en $\Omega$) : c’est la résistance des matériaux qui le composent. Elle dissipe de l’énergie dès que le courant circule.
:::

:::formule Tension aux bornes d’un générateur réel
$$
U = \mathcal{E} - r \cdot I
$$

- $U$ : tension aux bornes en **charge**, en volts ($\mathrm{V}$) ;
- $\mathcal{E}$ : force électromotrice, en volts ($\mathrm{V}$) ;
- $r$ : résistance interne, en ohms ($\Omega$) ;
- $I$ : intensité débitée, en ampères ($\mathrm{A}$).
:::

:::exemple Deux cas particuliers
- **Circuit ouvert** ($I = 0\ \mathrm{A}$) : $U = \mathcal{E}$. Une pile de $1{,}5\ \mathrm{V}$ à vide lit bien $1{,}5\ \mathrm{V}$.
- **Court-circuit** ($U = 0\ \mathrm{V}$) : $I_{\text{cc}} = \mathcal{E}/r$. Avec $\mathcal{E} = 12\ \mathrm{V}$ et $r = 0{,}5\ \Omega$ : $I_{\text{cc}} = 24\ \mathrm{A}$ — un courant dangereux !
:::

:::methode Calculer U ou I d’un générateur réel
1. Écrire $U = \mathcal{E} - rI$ avec les données en $\mathrm{V}$, $\Omega$, $\mathrm{A}$.
2. Si l’on cherche $I$ : $I = \dfrac{\mathcal{E} - U}{r}$.
3. Vérifier : $U$ en charge est **toujours inférieur** à $\mathcal{E}$.
:::

:::erreur Les erreurs qui coûtent des points
1. Écrire $U = \mathcal{E} + rI$ : la chute interne **s’oppose** à la f.e.m., le signe est moins.
2. Confondre $\mathcal{E}$ (à vide) et $U$ (en charge).
3. Utiliser $\mathcal{E}$ au lieu de $U$ dans un calcul de puissance du circuit extérieur.
:::

:::piege La pile usée
Une pile « fatiguée » a une résistance interne **qui a augmenté** : en charge, la chute $rI$ devient grande, $U$ chute (les lampes faiblissent) alors que $\mathcal{E}$ reste voisine de sa valeur. Le multi-mètre en mode V donne $U$ ; seul un calcul à vide donnerait $\mathcal{E}$.
:::

## Association de générateurs

:::formule Générateurs en série
- Même sens (− + ⧺ − +) : $\mathcal{E} = \mathcal{E}_1 + \mathcal{E}_2$ et $r = r_1 + r_2$.
- Sens opposés (+ face à +) : $\mathcal{E} = |\mathcal{E}_1 - \mathcal{E}_2|$ et $r = r_1 + r_2$.
:::

:::formule Générateurs en dérivation
Même tension, courants qui s’ajoutent : utile pour **augmenter la capacité** (batteries en parallèle), tension inchangée.
:::

:::exemple Deux piles de 9 V
- En série **coaxiales** : $\mathcal{E} = 18\ \mathrm{V}$.
- En **opposition** : $\mathcal{E} = 0\ \mathrm{V}$ (les piles se neutralisent), mais $r = r_1 + r_2$ persiste.
:::

:::formule Loi de Pouillet
$$
I = \frac{\mathcal{E}}{R + r}
$$

Pour un générateur ($\mathcal{E}$, $r$) branché sur un conducteur ohmique $R$ : $U = \mathcal{E} - rI$ et $U = RI$, donc $RI = \mathcal{E} - rI$.
:::

## Puissance et énergie

:::formule Puissance délivrée par un générateur
$$
P = \mathcal{E} \cdot I
$$

:::

:::formule Puissance consommée par un récepteur
$$
P = U \cdot I
$$

- $P$ : puissance en watts ($\mathrm{W}$) ;
- $U$ : tension en volts ($\mathrm{V}$) ;
- $I$ : intensité en ampères ($\mathrm{A}$) ;
- $1\ \mathrm{W} = 1\ \mathrm{V \cdot A}$.
:::

:::formule Avec la loi d’Ohm : formules déduites
$$
P = R \cdot I^2 \qquad \qquad P = \frac{U^2}{R}
$$

:::

:::formule Énergie électrique
$$
W = P \cdot t
$$

- $W$ : énergie en joules ($\mathrm{J}$) ;
- $P$ : puissance en watts ($\mathrm{W}$) ;
- $t$ : durée en secondes ($\mathrm{s}$) ;
- $1\ \mathrm{kWh} = 3{,}6 \times 10^{6}\ \mathrm{J}$ (unité des compteurs).
:::

:::exemple Calculer puissance et énergie
- Fer à repasser : $P = 220 \times 5 = 1100\ \mathrm{W} = 1{,}1\ \mathrm{kW}$.
- Lampadaire solaire de $40\ \mathrm{W}$ allumé $6\ \mathrm{h}$ : $W = 40 \times 21600 = 864\ 000\ \mathrm{J} \approx 0{,}24\ \mathrm{kWh}$.

Bilan des puissances du générateur : $\mathcal{E}I = UI + rI^2$ — l’énergie fournie se répartit entre le récepteur ($UI$) et la dissipation interne ($rI^2$).
:::

:::remarque L’énergie solaire au Sénégal
Un panneau de $250\ \mathrm{W}$ installé à Dakar produit environ $1{,}5\ \mathrm{kWh}$ par jour (ensoleillement ~6 h équivalent). Une batterie de $12\ \mathrm{V}$, $100\ \mathrm{Ah}$ stocke $W = UIt = 12 \times 100 \times 3600 = 4{,}32\ \mathrm{MJ} \approx 1{,}2\ \mathrm{kWh}$ : assez pour une télévision LED quelques heures.
:::

:::erreur Les erreurs qui coûtent des points
1. Confondre $P = \mathcal{E}I$ (délivré par le générateur) et $P = UI$ (reçu par le récepteur) : la différence est $rI^2$.
2. Oublier de convertir le temps en secondes dans $W = Pt$ (ou utiliser $\mathrm{kWh}$ en gardant $t$ en heures).
3. Écrire $P = UI$ sans unité : c’est $P$ en watts ($\mathrm{W}$).
:::

## Ce qu’il faut retenir

- Générateur réel : $U = \mathcal{E} - rI$ ; à vide $U = \mathcal{E}$, en charge $U < \mathcal{E}$, court-circuit $I_{\text{cc}} = \mathcal{E}/r$.
- $\mathcal{E}$ en volts, $r$ en ohms : les mêmes unités que $U$ et $R$.
- Générateurs en série (même sens) : f.e.m. et résistances internes s’ajoutent ; en opposition, les f.e.m. se soustraient.
- **Loi de Pouillet** : $I = \dfrac{\mathcal{E}}{R + r}$ pour un générateur branché sur une résistance.
- **Puissances** : $P = UI$ pour un récepteur, $P = \mathcal{E}I$ pour le générateur, $P = RI^2 = U^2/R$ par déduction.
- Énergie : $W = Pt$ (en $\mathrm{J}$), $1\ \mathrm{kWh} = 3{,}6 \times 10^{6}\ \mathrm{J}$.
- Toujours vérifier les ordres de grandeur et écrire les unités.
