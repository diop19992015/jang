---
titre: P8. Induction magnétique – Étude d’un dipôle (R, L)
accroche: Flux et loi de Lenz · Auto-induction · Établissement du courant dans un dipôle (R, L)
series: S1, S2, S3, S4, S5, STIDD
ordre: 18
duree: 60
demo: false
statut: publie
objectifs:
  - Flux et loi de Lenz
  - Auto-induction
  - Établissement du courant dans un dipôle (R, L)
partie: Physique — Électromagnétisme
source: https://samacours.com/programmes/terminale/sciences
---

## L’essentiel du chapitre

:::formule Flux et induction de Faraday
$$
\Phi = B\,S\cos\theta \ (\text{Wb}), \qquad
e = -N\,\frac{\mathrm{d}\Phi}{\mathrm{d}t} \ (\text{V})
$$

**Loi de Lenz** : le courant induit s’oppose à la variation de flux qui l’a provoqué.
:::

:::formule Auto-induction
$$
e = -L\,\frac{\mathrm{d}i}{\mathrm{d}t}, \qquad
u_L = r\,i + L\,\frac{\mathrm{d}i}{\mathrm{d}t}, \qquad
[L] = \text{henry (H)}, \qquad
W = \frac{1}{2}Li^{2} \ (\text{J})
$$
:::

:::formule Circuit R-L
$$
i(t) = \frac{\mathcal{E}}{R}\left(1 - e^{-t/\tau}\right), \qquad
\boxed{\tau = \frac{L}{R}} \ (\text{s})
$$

$$
i_{\infty} = \frac{\mathcal{E}}{R} \quad (t \geq 3\tau \text{ à } 5\tau)
$$

$t = \tau \Rightarrow i = 0{,}63\,i_{\infty}$.

Rupture : $i(t) = I_0\,e^{-t/\tau}$ ($i = 0{,}37\,I_0$ à $t = \tau$).
:::

## Méthode express

1. Calculer $\Phi = BS\cos\theta$ (attention : $\theta$ avec la **normale**).
2. Dériver le flux : $e = -N\,\mathrm{d}\Phi/\mathrm{d}t$, donner l’unité en volts.
3. Sens : flux avant → augmentation ou diminution → courant induit qui s’oppose (main droite).
4. Pour R-L : convertir $L$ en henry, calculer $\tau = L/R$, puis $i(t)$ et $i_\infty = \mathcal{E}/R$.
5. Si demandé : $W = \frac{1}{2}Li^2$ en joules.
6. Vérifier que $i(t) < i_\infty$ toujours.

:::erreur Les erreurs qui coûtent des points
1. Oublier le signe moins de la loi de Faraday.
2. Utiliser l’angle entre $\vec{B}$ et le plan de la surface au lieu de l’angle avec la **normale**.
3. Exprimer $L$ en mH sans conversion en henry.
4. Confondre établissement ($1 - e^{-t/\tau}$) et rupture ($e^{-t/\tau}$) du courant.
5. Donner $\tau = RC$ pour un circuit R-L (c’est $\tau = L/R$).
6. Dire que le flux induit est toujours opposé au flux inducteur : il s’oppose à sa **variation** (de même sens si le flux diminue).
:::

## Vocabulaire

- **Flux magnétique** $\Phi$ : nombre de lignes de champ traversant une surface, en Wb.
- **FEM induite** $\mathcal{E}$ : tension créée par la variation de flux, en V.
- **Loi de Lenz** : le courant induit s’oppose à la cause qui le produit.
- **Auto-induction** : induction d’une bobine sur elle-même.
- **Inductance $L$** : capacité d’une bobine à s’opposer aux variations de courant, en H.
- **Constante de temps $\tau = L/R$** : temps pour atteindre 63 % du régime permanent.
- **Régime transitoire** : phase d’établissement du courant.
- **Régime permanent** : état final où $i = \mathcal{E}/R$.
