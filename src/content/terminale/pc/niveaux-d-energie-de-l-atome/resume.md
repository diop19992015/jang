---
titre: P14. Niveaux d’énergie de l’atome
accroche: Quantification de l’énergie · Spectres d’émission et d’absorption · Atome d’hydrogène
series: S1, S2, S3, S4, S5, STIDD
ordre: 24
duree: 40
demo: false
statut: publie
objectifs:
  - Quantification de l’énergie
  - Spectres d’émission et d’absorption
  - Atome d’hydrogène
partie: Physique — Phénomènes corpusculaires
source: https://samacours.com/programmes/terminale/sciences
---

## L’essentiel du chapitre

:::formule Transition et photon
$$
\boxed{h\,\nu = E_p - E_q = \frac{h\,c}{\lambda}}
\qquad
\lambda\ (\text{nm}) = \frac{1240}{\Delta E\ (\text{eV})}
$$

- **Émission** : $E_p > E_q$, l’atome redescend, photon émis.
- **Absorption** : l’atome monte du niveau $E_q$ au niveau $E_p > E_q$, photon absorbé.
:::

:::formule Niveaux de l’hydrogène
$$
\boxed{E_n = -\frac{13{,}6}{n^{2}}\ \text{eV}}
$$

| $n$ | 1 | 2 | 3 | 4 | $\infty$ |
| --- | --- | --- | --- | --- | --- |
| $E_n$ (eV) | $-13{,}6$ | $-3{,}4$ | $-1{,}51$ | $-0{,}85$ | 0 |

Ionisation depuis le fondamental : fournir 13,6 eV.

Formule de Rydberg : $\dfrac{1}{\lambda} = R_H\left(\dfrac{1}{q^{2}} - \dfrac{1}{p^{2}}\right)$, $R_H \approx 1{,}10 \times 10^{7}$ m$^{-1}$.
:::

:::formule Séries de l’hydrogène
| Séries | Destination | Domaine | Exemple |
| --- | --- | --- | --- |
| Lyman | $n = 1$ | UV | 2→1 : 122 nm |
| Balmer | $n = 2$ | visible | 3→2 : 656 nm |
| Paschen | $n = 3$ | IR | 4→3 : 1 875 nm |
:::

## Méthode express

1. Identifier la transition : $p \to q$ ($p > q$ pour une émission).
2. Calculer $E_p$ et $E_q$ avec $E_n = -13{,}6/n^2$ (hydrogène).
3. $\Delta E = E_p - E_q$ (toujours positif), en eV.
4. $\lambda = 1240/\Delta E$ (nm) ou $\nu = \Delta E/h$ (Hz).
5. Situer le domaine : UV $< 400$ nm, visible 400-700 nm, IR $> 700$ nm.
6. Interpréter : raie d’émission = atome qui redescend ; raie d’absorption = atome qui monte.

:::erreur Les erreurs qui coûtent des points
1. Prendre $E_q - E_p$ (négatif) pour une émission : $\Delta E$ doit être positif.
2. Utiliser $E = 1240/\lambda$ avec $\lambda$ en m : c’est en **nm**.
3. Confondre émission et absorption dans le sens de la transition.
4. Oublier le signe moins de $E_n = -13{,}6/n^2$ (les niveaux sont négatifs).
5. Croire qu’un photon peut céder une partie de son énergie à l’atome : il est absorbé en totalité ou pas du tout (un électron, lui, peut céder une partie de son énergie).
:::

## Vocabulaire

- **Niveau d’énergie** : valeur discrète d’énergie d’un atome ($E_n$).
- **État fondamental** : niveau le plus bas, le plus stable ($n = 1$).
- **État excité** : niveau supérieur au fondamental, transitoire.
- **Saut quantique** : transition entre deux niveaux, accompagnée d’un photon.
- **Spectre d’émission** : raies claires sur fond noir.
- **Spectre d’absorption** : raies sombres sur spectre continu.
- **Séries de Lyman, Balmer, Paschen** : familles de transitions de l’hydrogène.
- **Ionisation** : arrachement de l’électron ($E = 0$, $n = \infty$).
- **Empreinte spectrale** : ensemble des raies propres à un élément.
