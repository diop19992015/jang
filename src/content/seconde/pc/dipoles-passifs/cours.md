---
titre: P5. Dipôles passifs
accroche: Caractéristiques d’un résistor et des diodes · Loi d’Ohm · Association de résistors
series: S1, S2, S3, S4, S5, STIDD
ordre: 15
duree: 60
demo: false
objectifs:
  - Caractéristiques d’un résistor et des diodes
  - Loi d’Ohm
  - Association de résistors
---

:::remarque À quoi ça sert au BAC ?
Le résistor et la loi d’Ohm sont le cœur de l’électricité au BAC S : calculer $U$, $I$ ou $R$, associer des résistors en série et en dérivation, lire une caractéristique. Le chapitre suivant (dipôles actifs) et la puissance s’appuient entièrement sur ces outils : maîtriser $U = R \cdot I$ et les associations, c’est sécuriser la moitié des points d’électricité.
:::

## Le résistor

:::definition Résistor
Un **résistor** (ou résistance) est un dipôle **passif** qui s’oppose à la circulation du courant. Sa grandeur caractéristique est la **résistance** $R$, mesurée en **ohms** ($\Omega$). Son symbole est un rectangle.
:::

:::remarque Dipôle passif
Un dipôle **passif** ne fournit pas d’énergie : il la **dissipate** (en chaleur, en lumière…). Un dipôle **actif** (pile, générateur) fournit au contraire de l’énergie au circuit. Le résistor est le dipôle passif type.
:::

:::formule Caractéristique d’un résistor
La caractéristique $U = f(I)$ d’un résistor est une **droite passant par l’origine** : la tension est proportionnelle à l’intensité. La pente de cette droite est la résistance $R$.
:::

:::exemple Codes de couleurs
Un résistor de code brun-noir-rouge vaut $1 \times 10 \times 10^2 = 1000\ \Omega = 1\ \mathrm{k\Omega}$, avec une tolérance d’or = $\pm 5\ \mathrm{\%}$.
:::

## La loi d’Ohm

:::formule Loi d’Ohm
$$
U = R \cdot I
$$

- $U$ : tension aux bornes du résistor, en volts ($\mathrm{V}$) ;
- $R$ : résistance, en ohms ($\Omega$) ;
- $I$ : intensité du courant, en ampères ($\mathrm{A}$).
:::

:::formule Formules déduites
$$
I = \frac{U}{R} \qquad \qquad R = \frac{U}{I}
$$

:::

:::exemple Appliquer la loi d’Ohm
Un résistor de $R = 50\ \Omega$ est traversé par $I = 0{,}2\ \mathrm{A}$ :

$$
U = R \cdot I = 50 \times 0{,}2 = 10\ \mathrm{V}
$$

Si on lui applique $U = 220\ \mathrm{V}$ : $I = U/R = 220/50 = 4{,}4\ \mathrm{A}$.
:::

:::methode Résoudre un problème en électricité
1. Écrire les **données** avec leurs unités (convertir $\mathrm{k\Omega} \to \Omega$, $\mathrm{mA} \to \mathrm{A}$).
2. Dessiner ou décrire le circuit, repérer série/dérivation.
3. Choisir la relation : loi d’Ohm ou loi des associations.
4. **Remplacer** les valeurs dans la formule, avec les unités.
5. Vérifier l’ordre de grandeur et écrire le résultat arrondi avec son unité.
:::

:::erreur Les erreurs qui coûtent des points
1. Oublier les conversions : $R = 2\ \mathrm{k\Omega} = 2000\ \Omega$ et $I = 3\ \mathrm{mA} = 0{,}003\ \mathrm{A}$.
2. Écrire $R = U \cdot I$ : c’est $R = U/I$.
3. Résultat sans unité : $U = 10$ est incomplet, il faut $U = 10\ \mathrm{V}$.
:::

:::piege L’unité ohm-kilo-ohm
$1\ \mathrm{k\Omega} = 1000\ \Omega$ et $1\ \mathrm{M\Omega} = 10^{6}\ \Omega$. Si un exercice donne $I = U/R$ avec $U = 6\ \mathrm{V}$ et $R = 3\ \mathrm{k\Omega}$, la bonne réponse est $I = 2\ \mathrm{mA}$, **pas** $2\ \mathrm{A}$.
:::

## Associations de résistors

### Association en série

:::formule Série
$$
R_{\text{éq}} = R_1 + R_2 + \ldots + R_n
$$

Le courant est le même partout et les tensions s’ajoutent : $U = U_1 + U_2$.
:::

:::exemple Deux résistors en série
$R_1 = 100\ \Omega$ et $R_2 = 220\ \Omega$ en série :

$$
R_{\text{éq}} = 100 + 220 = 320\ \Omega
$$

$R_{\text{éq}}$ est **toujours plus grande** que le plus grand des résistors.
:::

### Association en dérivation

:::formule Dérivation
$$
\frac{1}{R_{\text{éq}}} = \frac{1}{R_1} + \frac{1}{R_2}
$$

soit, pour deux résistors :

$$
R_{\text{éq}} = \frac{R_1 \cdot R_2}{R_1 + R_2}
$$

Les tensions sont égales et les courants s’ajoutent : $I = I_1 + I_2$.
:::

:::exemple Deux résistors en dérivation
$R_1 = 60\ \Omega$ et $R_2 = 30\ \Omega$ en dérivation :

$$
R_{\text{éq}} = \frac{60 \times 30}{60 + 30} = \frac{1800}{90} = 20\ \Omega
$$

$R_{\text{éq}}$ est **toujours plus petite** que la plus petite des résistors.
:::

:::formule Résumé des associations
| | Série | Dérivation |
| --- | --- | --- |
| Résistance équivalente | $R_{\text{éq}} = R_1 + R_2$ | $R_{\text{éq}} = \dfrac{R_1 R_2}{R_1 + R_2}$ |
| Courant | $I = I_1 = I_2$ | $I = I_1 + I_2$ |
| Tension | $U = U_1 + U_2$ | $U = U_1 = U_2$ |
| Comparaison | $R_{\text{éq}} >$ les deux | $R_{\text{éq}} <$ les deux |
:::

:::methode Calculer une association mixte
1. Découper le circuit : repérer les blocs **série** et **dérivation**.
2. Remplacer chaque bloc par son $R_{\text{éq}}$ (d’abord les dérivations).
3. Simplifier jusqu’à une seule résistance équivalente.
4. Appliquer $I_{\text{total}} = U/R_{\text{éq}}$, puis remonter aux tensions et courants partiels.
:::

## La diode

:::definition Diode
La **diode** est un dipôle à **deux bornes** qui ne laisse passer le courant que dans **un seul sens** : le sens de la **flèche** (anode → cathode), du + vers −. Le sens inverse est bloqué (sauf tension de claquage).
:::

:::formule Symbole et états de la diode
| État | Condition | Comportement |
| --- | --- | --- |
| **Polarisée directe** | borne + reliée à l’anode (sens de la flèche) | diode **conductrice** : $U \approx 0\ \mathrm{V}$ (modèle parfait) ou $U \approx 0{,}7\ \mathrm{V}$ (silicium) |
| **Polarisée inverse** | borne − sur l’anode | diode **bloquée** : $I = 0\ \mathrm{A}$ |
:::

:::exemple La diode comme clapet
Dans un circuit avec une pile $12\ \mathrm{V}$ et une lampe, la diode orientée dans le sens du courant laisse passer $I$ : la lampe s’allume. Retournée, elle bloque : $I = 0\ \mathrm{A}$, la lampe s’éteint. C’est le principe du **redresseur** (recharger un téléphone sur le courant alternatif).
:::

:::remarque Diode et LED
La **LED** (diode électroluminescente) est une diode qui **émet de la lumière** en polarisation directe. Elle s’utilise toujours avec une résistor de protection : $R = (U_{\text{pile}} - U_{\text{LED}})/I$ avec $I \approx 10\ \mathrm{mA}$ à $20\ \mathrm{mA}$.
:::

:::erreur Attention
Ne jamais brancher une LED directement sur une pile sans résistor : le courant devient trop grand et la LED grille en quelques secondes.
:::

## Ce qu’il faut retenir

- **Résistor** : dipôle passif de résistance $R$ ($\Omega$), symbole rectangle ; sa caractéristique est une droite.
- **Loi d’Ohm** : $U = R \cdot I$ (et $I = U/R$, $R = U/I$), avec conversions $\mathrm{k\Omega}/\mathrm{mA}$.
- **Série** : $R_{\text{éq}} = R_1 + R_2$, courant commun, tensions s’ajoutent.
- **Dérivation** : $R_{\text{éq}} = \dfrac{R_1 R_2}{R_1 + R_2}$, tension commune, courants s’ajoutent.
- $R_{\text{éq}}$ en série $>$ chaque $R_i$ ; en dérivation $<$ chaque $R_i$.
- **Diode** : passe le courant dans un seul sens (sens de la flèche) ; directe $\approx 0\ \mathrm{V}$ ($0{,}7\ \mathrm{V}$ en silicium), inverse bloquée.
- Toujours écrire les résultats avec leur **unité** et justifier chaque formule.
