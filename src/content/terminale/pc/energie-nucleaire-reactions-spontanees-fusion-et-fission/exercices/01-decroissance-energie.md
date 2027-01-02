---
titre: Décroissance radioactive et énergie de masse
difficulte: 1
type: entrainement
indices:
  - Pour des demi-vies entières, utilise $N = N_0/2^n$.
  - Pour $E = \Delta m\,c^2$, convertis la masse en kilogrammes.
  - Rappelle-toi que $1\ \text{u} = 931{,}5$ MeV$/c^2$.
---

## Énoncé

On donne : $c = 3{,}00 \times 10^{8}$ m·s$^{-1}$, $1\ \text{u} = 1{,}66 \times 10^{-27}$ kg, $1\ \text{MeV} = 1{,}60 \times 10^{-13}$ J, $\ln 2 = 0{,}693$.

**Partie A — Décroissance**

Un échantillon contient $N_{0} = 4{,}8 \times 10^{18}$ noyaux d’un radioisotope de demi-vie $T_{1/2} = 8$ jours.

1. Calculer la constante de décroissance $\lambda$ (en jours$^{-1}$, puis en s$^{-1}$).
2. Calculer le nombre de noyaux restants après 24 jours.
3. Calculer l’activité initiale de l’échantillon, en becquerels.
4. Au bout de combien de temps ne reste-t-il que 3 % des noyaux initiaux ?

**Partie B — Énergie**

5. Une réaction nucléaire convertit une masse de $\Delta m = 0{,}010$ u en énergie. Calculer l’énergie libérée, en MeV puis en joules.

## Solution

**Partie A**

**1. Constante de décroissance.**

$$
\lambda = \frac{\ln 2}{T_{1/2}} = \frac{0{,}693}{8\ \text{j}} = 0{,}087\ \text{j}^{-1}
$$

En s$^{-1}$ : $\lambda = 0{,}087/(24 \times 3\,600) = 1{,}0 \times 10^{-6}$ s$^{-1}$.

**2. Nombre de noyaux après 24 jours.**

24 jours correspondent à $n = 24/8 = 3$ demi-vies :
$$
N = \frac{N_{0}}{2^{3}} = \frac{4{,}8 \times 10^{18}}{8} = 6{,}0 \times 10^{17}\ \text{noyaux}
$$

**3. Activité initiale.**

$$
A_{0} = \lambda\,N_{0} = 1{,}0 \times 10^{-6} \times 4{,}8 \times 10^{18} = 4{,}8 \times 10^{12}\ \text{Bq}
$$

L’échantillon subit $4{,}8 \times 10^{12}$ désintégrations par seconde : c’est une activité de l’ordre du térabecquerel ($10^{12}$ Bq).

**4. Temps pour 3 % des noyaux.**

$$
\frac{N}{N_{0}} = 0{,}03 = e^{-\lambda t}
\Rightarrow
t = \frac{-\ln 0{,}03}{\lambda} = \frac{3{,}51}{0{,}0866} \approx 40\ \text{jours}
$$

Vérification : 40 jours = 5 demi-vies, et $1/2^{5} = 0{,}031 \approx 3$ %. ✓

**Partie B**

**5. Énergie libérée.**

$$
E = \Delta m \times 931{,}5 = 0{,}010 \times 931{,}5 = 9{,}3\ \text{MeV}
$$

En joules :
$$
E = 9{,}3 \times 1{,}60 \times 10^{-13} = 1{,}5 \times 10^{-12}\ \text{J}
$$

:::remarque Contrôle
40 jours correspondent à 5 demi-vies, et $1/2^5 \approx 3$ % : le résultat est cohérent. L’activité de quelques $10^{12}$ Bq est celle d’une source médicale ou industrielle ; les sources scolaires sont bien plus faibles (de l’ordre de $10^{4}$ à $10^{5}$ Bq).
:::
