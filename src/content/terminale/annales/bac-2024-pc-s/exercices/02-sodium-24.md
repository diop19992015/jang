---
titre: Sujet type BAC — Décroissance radioactive du sodium-24 (d'après BAC 2024)
difficulte: 2
type: bac
annee: 2024
indices:
  - Convertis d'abord la demi-vie en constante : λ = ln2 / t1/2, puis N0 = (m/M) × NA.
  - L'activité vaut A = λN : pense à convertir λ en s⁻¹ pour obtenir des becquerels.
  - Après n demi-vies, la masse restante vaut m0 / 2ⁿ.
---

## Énoncé

**Sujet type BAC — Exercice (4 points).**

Le laboratoire de radiochimie de l'Université Cheikh Anta Diop de Dakar utilise le sodium-24 ($\mathrm{^{24}_{11}Na}$), un émetteur $\beta^-$ de demi-vie $t_{1/2} = 15$ h, pour tracer la circulation des eaux du lac Guiers. L'échantillon délivré à l'instant $t_0 = 0$ contient $m_0 = 46{,}5$ mg de $\mathrm{^{24}Na}$ pur.

1. Écrire l'équation de désintégration $\beta^-$ du $\mathrm{^{24}_{11}Na}$ en identifiant le noyau-fils. — **0,75 pt**
2. Déterminer le nombre initial de noyaux $N_0$ de l'échantillon. — **1 pt**
3. Calculer l'activité initiale $A_0$ de l'échantillon, en becquerels. — **1 pt**
4. Calculer la masse de $\mathrm{^{24}Na}$ restante au bout de 45 h. — **0,75 pt**
5. Déterminer la durée nécessaire pour que l'activité tombe au millième de sa valeur initiale. — **0,5 pt**

*On donne : $M(\mathrm{Na}) = 24$ g/mol ; $N_A = 6{,}02 \times 10^{23}\ \text{mol}^{-1}$ ; $\ln 2 = 0{,}693$ ; $1\ \text{h} = 3600\ \text{s}$.*

## Solution

**1. Désintégration $\beta^-$.**

Lois de conservation : nombre de masse $24 = A_f + 0$ donc $A_f = 24$ ; nombre de charge $11 = Z_f - 1$ donc $Z_f = 12$ (magnésium).

$$
\mathrm{^{24}_{11}Na \;\longrightarrow\; ^{24}_{12}Mg + ^{\ \ 0}_{-1}e + \bar{\nu}}
$$

$$
\boxed{\text{Le noyau-fils est le magnésium-24 (}Z = 12\text{) : radioactivité } \beta^-}
$$

**2. Nombre initial de noyaux.**

$$
n_0 = \frac{m_0}{M} = \frac{46{,}5 \times 10^{-3}}{24} = 1{,}94 \times 10^{-3}\ \text{mol}
$$

$$
N_0 = n_0 \times N_A = 1{,}94 \times 10^{-3} \times 6{,}02 \times 10^{23}
$$

$$
\boxed{N_0 \approx 1{,}17 \times 10^{21}\ \text{noyaux}}
$$

**3. Activité initiale.**

Constante radioactive :

$$
\lambda = \frac{\ln 2}{t_{1/2}} = \frac{0{,}693}{15 \times 3600} = 1{,}28 \times 10^{-5}\ \text{s}^{-1}
$$

Activité :

$$
A_0 = \lambda N_0 = 1{,}28 \times 10^{-5} \times 1{,}17 \times 10^{21}
$$

$$
\boxed{A_0 \approx 1{,}50 \times 10^{16}\ \text{Bq}}
$$

**4. Masse restante après 45 h.**

$$
\frac{45\ \text{h}}{15\ \text{h}} = 3 \;\Longrightarrow\; 3\ \text{demi-vies}
$$

$$
m = \frac{m_0}{2^3} = \frac{46{,}5}{8}
$$

$$
\boxed{m \approx 5{,}81\ \text{mg}}
$$

**5. Durée pour un rapport de 1/1000.**

$$
\frac{N(t)}{N_0} = \frac{1}{1000} = e^{-\lambda t} \;\Longrightarrow\; \lambda t = \ln 1000 = 3\ln 10
$$

$$
t = \frac{\ln 1000}{\ln 2} \times t_{1/2} = \frac{6{,}91}{0{,}693} \times 15\ \text{h} = 10 \times 15\ \text{h}
$$

$$
\boxed{t = 150\ \text{h} = 6{,}25\ \text{jours}}
$$

*L'activité étant divisée par 1000, il a fallu $k = 10$ demi-vies — méthode identique à celle du corrigé officiel du cobalt 60 (question 5.3.4.5).*
