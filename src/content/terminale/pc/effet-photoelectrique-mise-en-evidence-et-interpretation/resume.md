---
titre: "P13. Effet photoélectrique : mise en évidence et interprétation"
accroche: Seuil photoélectrique · Le photon, E = h·ν · Dualité onde-corpuscule
series: S1, S2, S3, S4, S5, STIDD
ordre: 23
duree: 40
demo: false
statut: publie
objectifs:
  - Seuil photoélectrique
  - Le photon, E = h·ν
  - Dualité onde-corpuscule
partie: Physique — Phénomènes corpusculaires
source: https://samacours.com/programmes/terminale/sciences
---

## L’essentiel du chapitre

:::formule Photon
$$
\boxed{E = h\,\nu = \frac{h\,c}{\lambda}}, \qquad h = 6{,}63 \times 10^{-34}\ \text{J·s}
$$

$1\ \text{eV} = 1{,}6 \times 10^{-19}$ J, $c = 3 \times 10^{8}$ m·s$^{-1}$.
:::

:::formule Seuil photoélectrique
$$
h\,\nu_0 = W
\qquad\Rightarrow\qquad
\nu_0 = \frac{W}{h}, \qquad
\lambda_0 = \frac{h\,c}{W}
$$

Pas d’émission si $\nu < \nu_0$ (ou $\lambda > \lambda_0$), **quelle que soit l’intensité**.
:::

:::formule Relation d’Einstein
$$
\boxed{E_c^{\max} = h\,\nu - W = h\left(\nu - \nu_0\right) = h\,c\left(\frac{1}{\lambda} - \frac{1}{\lambda_0}\right)}
$$
:::

:::formule Intensité vs fréquence
| Grandeur modifiée | Conséquence |
| --- | --- |
| Intensité ↑ (même $\nu$) | plus de photons → **courant de saturation** ↑, $E_c^{\max}$ inchangée |
| Fréquence ↑ | énergie par photon ↑ → **$E_c$** ↑ |
:::

## Méthode express

1. Vérifier le seuil : $\nu \geq \nu_0$ ou $\lambda \leq \lambda_0$ (sinon, aucun électron).
2. Convertir : $\lambda$ en m, $W$ en J (ou garder les eV de part et d’autre).
3. Calculer l’énergie du photon : $E = h\nu = hc/\lambda$.
4. Soustraire le travail d’extraction : $E_c^{\max} = E - W$.
5. Convertir en eV si demandé ($/1{,}6 \times 10^{-19}$).
6. Interpréter : $E_c > 0$ signifie émission possible ; intensité ↔ nombre d’électrons.

:::erreur Les erreurs qui coûtent des points
1. Croire qu’une lumière intense peut vaincre le seuil : **non**, seule la fréquence compte.
2. Oublier la conversion nm → m ($10^{-9}$) ou eV → J ($1{,}6 \times 10^{-19}$).
3. Écrire $E_c = h\nu$ sans soustraire $W$.
4. Confondre intensité lumineuse (nombre de photons) et énergie d’un photon ($h\nu$).
:::

## Vocabulaire

- **Effet photoélectrique** : émission d’électrons par une surface éclairée.
- **Photoélectron** : électron arraché par un photon.
- **Travail d’extraction $W_0$** (fonction de travail) : énergie minimale d’arrachement, en J ou eV.
- **Courant de saturation $I_s$** : courant maximal, quand tous les électrons émis sont collectés ($I_s = ne$).
- **Potentiel d’arrêt $U_0$** : tension de freinage qui annule le courant ($eU_0 = E_c^{\max}$).
- **Seuil $\nu_0$ / $\lambda_0$** : fréquence minimale (longueur d’onde maximale) d’émission.
- **Photon** : quantum d’énergie lumineuse, $E = h\nu$.
- **Constante de Planck $h$** : $6{,}63 \times 10^{-34}$ J·s.
- **Dualité onde-corpuscule** : la lumière (et la matière) présente les deux aspects.
- **Électron-volt (eV)** : $1{,}6 \times 10^{-19}$ J.
