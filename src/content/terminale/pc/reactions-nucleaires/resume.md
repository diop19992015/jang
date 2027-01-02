---
titre: P15. Réactions nucléaires
accroche: Énergie de liaison, équivalence masse-énergie · Radioactivité et loi de décroissance · Fission et fusion · Protection contre les rayonnements
series: S1, S2, S3, S4, S5, STIDD
ordre: 25
duree: 80
demo: false
statut: publie
objectifs:
  - Énergie de liaison, équivalence masse-énergie
  - Radioactivité et loi de décroissance
  - Fission et fusion
  - Protection contre les rayonnements
partie: Physique — Phénomènes corpusculaires
source: https://samacours.com/programmes/terminale/sciences
---

## L’essentiel du chapitre

:::formule Masse et énergie
$$
\boxed{E = \Delta m\,c^{2}}
\qquad
1\ \text{u} = 931{,}5\ \text{MeV}/c^{2}
\qquad
1\ \text{MeV} = 1{,}60 \times 10^{-13}\ \text{J}
$$

1 u de masse convertie → 931,5 MeV d’énergie.
:::

:::formule Énergie de liaison
$$
E_b = \left[Z\,m_p + N\,m_n - m_{\text{noyau}}\right]c^{2},
\qquad
\varepsilon = \frac{E_b}{A} \ (\text{MeV par nucléon})
$$

$\varepsilon$ max ≈ 8,8 MeV autour de $A \approx 60$ : les noyaux les plus stables.
:::

:::formule Décroissance radioactive
$$
\boxed{N(t) = N_{0}\,e^{-\lambda t}},
\qquad
A(t) = \lambda N(t)
$$

$$
\boxed{T_{1/2} = \frac{\ln 2}{\lambda} = \frac{0{,}693}{\lambda}}
\qquad
N = \frac{N_{0}}{2^{n}} \ (n \text{ demi-vies})
$$

Datation : $t = \dfrac{1}{\lambda}\ln\dfrac{A_0}{A}$.
:::

:::formule Désintégrations (conservation de $A$ et $Z$)
- $\alpha$ : ${}^{A}_{Z}\text{X} \rightarrow {}^{A-4}_{Z-2}\text{Y} + {}^{4}_{2}\text{He}$
- $\beta^-$ : ${}^{A}_{Z}\text{X} \rightarrow {}^{A}_{Z+1}\text{Y} + {}^{\;0}_{-1}\text{e} + \bar{\nu}$
- $\beta^+$ : ${}^{A}_{Z}\text{X} \rightarrow {}^{A}_{Z-1}\text{Y} + {}^{0}_{1}\text{e} + \nu$
- $\gamma$ : ${}^{A}_{Z}\text{Y}^{*} \rightarrow {}^{A}_{Z}\text{Y} + \gamma$
:::

:::formule Réactions nucléaires
$$
\text{Fission : } {}^{235}\text{U} + n \rightarrow \text{fragments} + 2\text{-}3\,n + \approx 200\ \text{MeV}
$$

$$
\text{Fusion : } {}^{2}\text{H} + {}^{3}\text{H} \rightarrow {}^{4}\text{He} + n + 17{,}6\ \text{MeV}
$$
:::

## Méthode express

1. Pour $E = \Delta m c^2$ : convertir $\Delta m$ en kg, ou utiliser 931,5 MeV par u.
2. Pour $E_b$ : additionner les masses des nucléons, soustraire la masse du noyau, multiplier par $c^2$.
3. Pour la décroissance : identifier $\lambda$ ou $T_{1/2}$, unifier les temps, appliquer $N = N_0e^{-\lambda t}$.
4. Si le temps est un multiple entier de demi-vies : $N = N_0/2^n$ (rapide et fiable).
5. Protéger : temps ↓, distance ↑ (loi $1/d^{2}$), écran adapté au type de rayonnement.
6. Interpréter : fission = noyaux lourds qui se divisent ; fusion = noyaux légers qui s’assemblent.

:::erreur Les erreurs qui coûtent des points
1. Oublier les conversions u → kg, MeV → J.
2. Utiliser une décroissance linéaire au lieu de $e^{-\lambda t}$.
3. Écrire $T_{1/2} = \lambda/\ln 2$ (sens inversé).
4. Confondre $\alpha$, $\beta$ et $\gamma$ dans le choix de l’écran.
5. Donner une activité en Bq sans rappeler que Bq = s$^{-1}$.
:::

## Vocabulaire

- **Nucléon** : proton ou neutron ($A = Z + N$).
- **Isotopes** : noyaux de même $Z$ et de $A$ différents.
- **Défaut de masse $\Delta m$** : différence entre la masse des nucléons séparés et celle du noyau.
- **Énergie de liaison $E_b$** : énergie à fournir pour séparer le noyau en ses nucléons.
- **Radioactivité** : désintégration spontanée d’un noyau instable.
- **Demi-vie $T_{1/2}$** : temps pour que la moitié des noyaux se désintègre.
- **Activité $A$** : nombre de désintégrations par seconde, en Bq.
- **Fission** : division d’un noyau lourd.
- **Fusion** : assemblage de noyaux légers.
- **Réaction en chaîne** : enchaînement entretenu par les neutrons émis.
- **Radioprotection** : temps, distance, écran ; doses en Gy et Sv.
