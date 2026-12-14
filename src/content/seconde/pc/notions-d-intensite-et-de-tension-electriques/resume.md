---
titre: P3. Notions d’intensité et de tension électriques
accroche: Ampèremètre et voltmètre, choix du calibre · Oscilloscope · Caractéristique d’un résistor, loi d’Ohm
series: L
ordre: 3
duree: 60
demo: false
objectifs:
  - Ampèremètre et voltmètre, choix du calibre
  - Oscilloscope
  - Caractéristique d’un résistor, loi d’Ohm
---

## L’essentiel du chapitre

:::formule Intensité et tension
$$
I = \frac{Q}{\Delta t} \ (\mathrm{A}) \qquad U_{AB} = \frac{W_{AB}}{Q} \ (\mathrm{V})
$$

- $1\ \mathrm{mA} = 10^{-3}\ \mathrm{A}$ · $1\ \mathrm{kV} = 10^{3}\ \mathrm{V}$.
- Déduites : $Q = I \cdot \Delta t$ · $W = U \cdot Q$.
:::

:::formule Mesures : la règle d’or
| Appareil | Branchement | Borne + | Effet d’une erreur |
| --- | --- | --- | --- |
| **Ampèremètre** | **en série** (dans la boucle) | dans le sens du courant | court-circuit si en dérivation |
| **Voltmètre** | **en dérivation** (aux bornes du dipôle) | côté pôle + du générateur | en série, il bloque presque le courant (circuit quasi ouvert) |

**Calibre** : supérieur à la valeur estimée ; sinon partir du plus grand ; rapporter la lecture au calibre.
:::

:::formule Oscilloscope
$$
U = n_V \times (\mathrm{V/div}) \qquad T = n_t \times (\mathrm{s/div}) \qquad f = \frac{1}{T}
$$

- Sensibilité verticale : $\mathrm{V/div}$ · base de temps : $\mathrm{s/div}$ · sonde $\times 10$ : multiplier par 10.
- Secteur : $f = 50\ \mathrm{Hz} \Rightarrow T = 20\ \mathrm{ms}$.
:::

:::formule Loi d’Ohm et caractéristique
$$
U = R \cdot I \qquad \left( R = \frac{U}{I},\ I = \frac{U}{R} \right) \qquad 1\ \Omega = 1\ \mathrm{V/A}
$$

Caractéristique $U = f(I)$ d’un résistor : **droite passant par l’origine**, **pente = R** (composant ohmique).
:::

## Méthode express

1. **Mesure** : couper le générateur → ampèremètre **en série** (sens + → –) / voltmètre **en dérivation** (+ sur +) → calibre supérieur → refermer → lire.
2. **Oscilloscope** : repérer le zéro → compter les divisions → $U = n_V \times \mathrm{V/div}$ (× 10 si sonde) et $T = n_t \times \mathrm{s/div}$ → $f = 1/T$.
3. **Caractéristique** : vérifier « droite par l’origine » → prendre un point net → $R = U/I$ (A, pas mA) → prédire avec $U = R \cdot I$.
4. Convertir d’abord : $50\ \mathrm{mA} = 0{,}05\ \mathrm{A}$, $200\ \mathrm{mV} = 0{,}2\ \mathrm{V}$.
5. Vérifier : $R$ constant sur toute la droite ; résultat en $\Omega$, $U$ en V, $I$ en A.

:::erreur Les erreurs qui coûtent des points
1. Ampèremètre **en dérivation** (court-circuit) ou voltmètre **en série**.
2. Calibre **inférieur** à la valeur mesurée (dépassement).
3. Lecture brute sans la rapporter au calibre.
4. Oublier la conversion mA → A dans $R = U/I$.
5. Inverser la pente : $R = \Delta U/\Delta I$, et non $\Delta I/\Delta U$.
6. Confondre amplitude et crête-créte à l’oscilloscope.
:::

## Vocabulaire

- **Intensité** $I = Q/\Delta t$, en ampères ($\mathrm{A}$).
- **Tension** $U = W/Q$, en volts ($\mathrm{V}$).
- **Ampèremètre** : mesure $I$, en série, impédance très faible.
- **Voltmètre** : mesure $U$, en dérivation, impédance très grande.
- **Calibre** : plage maximale mesurable de l’appareil.
- **Oscilloscope** : $U(t)$ ; déviation $\mathrm{V/div}$, base de temps $\mathrm{s/div}$.
- **Période** $T$ / **fréquence** $f = 1/T$ (hertz, $\mathrm{Hz}$).
- **Résistor / résistance** $R = U/I$, en ohms ($\Omega$).
- **Loi d’Ohm** : $U = R \cdot I$.
- **Caractéristique** : courbe $U = f(I)$ ; ohmique = droite par l’origine.
