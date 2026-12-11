---
titre: C10. Électrolyse, bilan quantitatif
accroche: Réactions aux électrodes · Bilan quantitatif · Applications industrielles
series: S1, S2, S3, S4, S5, STIDD
ordre: 32
duree: 60
demo: false
statut: publie
objectifs:
  - Réactions aux électrodes
  - Bilan quantitatif
  - Applications industrielles
partie: Électrochimie
source: https://samacours.com/programmes/premiere/sciences
---

## L’essentiel du chapitre

:::formule Pile vs électrolyse
| | Pile | Électrolyse |
| --- | --- | --- |
| Sens | chimique → électricité | électricité → chimique |
| Réaction | spontanée ($\mathcal{E} > 0$) | imposée, **non spontanée** |
| Anode | **−** (oxydation) | **+** (oxydation) |
| Cathode | **+** (réduction) | **−** (réduction) |
:::

:::formule Les réactions aux électrodes
**Cathode (−), réduction** — le plus facilement réductible :

$$
\mathrm{Ag^+ > Cu^{2+} > H^+ > Zn^{2+} > Al^{3+}}
$$

**Anode (+), oxydation** — l’anion le plus facilement oxydable, sinon $\mathrm{OH^-}$/$\mathrm{H_2O}$ ; jamais $\mathrm{SO_4^{2-}}$ ni $\mathrm{NO_3^-}$.
:::

:::formule Bilan quantitatif
$$
Q = I \times t \quad [\mathrm{C} = \mathrm{A\cdot s}] \qquad n = \frac{Q}{z\,F} \qquad m = n \times M \quad [\mathrm{g}]
$$

avec $F = 96\,500\ \mathrm{C\cdot mol^{-1}}$ et $z$ = nombre d’électrons de la demi-équation.

Sous forme unique : $m = \dfrac{M \times I \times t}{z \times F}$.
:::

:::formule Exemple chiffré
$\mathrm{CuSO_4}$, $I = 2{,}0\ \mathrm{A}$, $t = 10\ \mathrm{min} = 600\ \mathrm{s}$, $z = 2$, $M(\mathrm{Cu}) = 64$ :

$$
Q = 1\,200\ \mathrm{C} \Rightarrow n = \frac{1\,200}{2 \times 96\,500} = 6{,}2 \times 10^{-3}\ \mathrm{mol} \Rightarrow m = 0{,}40\ \mathrm{g}
$$
:::

## Méthode express

1. Dire **quelle réaction a lieu à chaque électrode** (anode = oxydation, cathode = réduction).
2. Cathode : comparer les **formes oxydantes** ($\mathrm{Ag^+ > Cu^{2+} > H^+ > Zn^{2+}}$) ; anode : $\mathrm{Cl^-}$ s’il est concentré, sinon $\mathrm{H_2O}$ ($\mathrm{O_2}$).
3. Écrire les demi-équations **avec les $e^-$** et vérifier le bilan électronique.
4. Convertir les unités : **min → s**, mL → L.
5. Calculer $Q = I \times t$, puis $n = Q/(zF)$, puis $m = n \times M$ (toujours avec l’unité).

:::erreur Les erreurs qui coûtent des points
1. Inverser les polarités : en électrolyse, **anode = +** et cathode = −.
2. Oublier les **secondes** : $t = 10\ \mathrm{min}$ devient 600 s.
3. Mauvais $z$ ($z = 2$ pour $\mathrm{Cu^{2+}}$, $z = 1$ pour $\mathrm{Ag^+}$).
4. Oublier $F = 96\,500\ \mathrm{C\cdot mol^{-1}}$ ou donner la réponse sans unité.
5. Prétendre que l’électrolyse produit de l’énergie : elle en **consomme**.
:::

## Vocabulaire

- **Électrolyse** : décomposition imposée par un courant continu.
- **Anode / cathode** : électrode d’oxydation (+) / de réduction (−) en électrolyse.
- **Générateur** : source de courant continu qui impose le sens du flux.
- **$Q$** : quantité d’électricité, en coulombs (C) = A·s.
- **$I$** : intensité du courant, en ampères (A).
- **$t$** : durée, en secondes (s).
- **$z$** : nombre d’électrons échangés par formule.
- **$F$** : constante de Faraday, 96 500 C·mol⁻¹.
- **Lois de Faraday** : masse déposée ∝ charge.
- **Chlore-soude** : électrolyse du $\mathrm{NaCl}$ aqueux → $\mathrm{Cl_2}$, $\mathrm{H_2}$, $\mathrm{NaOH}$.
- **Hall-Héroult** : électrolyse de $\mathrm{Al_2O_3}$ fondu → aluminium.
- **Raffinage électrolytique** : purification du cuivre par dépôt.
- **Anode sacrificielle** : métal qui se corrode à la place d’un autre (protection cathodique).
