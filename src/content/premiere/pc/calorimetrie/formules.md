## Chaleur sensible et chaleur latente

:::formule Formules principales
$$
Q = m c \Delta T \qquad \text{(variation de température)}
$$

$$
Q = m L \qquad \text{(changement d'état)}
$$

| Grandeur | Symbole | Unité SI |
| --- | --- | --- |
| Chaleur | $Q$ | $\mathrm{J}$ |
| Masse | $m$ | $\mathrm{kg}$ |
| Capacité massique | $c$ | $\mathrm{J \cdot kg^{-1} \cdot K^{-1}}$ |
| Chaleur latente | $L$ | $\mathrm{J \cdot kg^{-1}}$ |
| Variation de température | $\Delta T$ | $\mathrm{K}$ ou ${}^{\circ}\mathrm{C}$ |
:::

:::formule Capacités massiques $c$ ($\mathrm{J \cdot kg^{-1} \cdot K^{-1}}$)
| Substance | $c$ |
| --- | --- |
| Eau | $4180 \ (\approx 4200)$ |
| Verre | $840$ |
| Aluminium | $900$ |
| Fer | $450$ |
| Cuivre | $385$ |
| Bois | $\approx 1700$ |
:::

:::formule Chaleurs latentes de l’eau
| Transition | $L$ ($\mathrm{J \cdot kg^{-1}}$) |
| --- | --- |
| Vaporisation à $100\ {}^{\circ}\mathrm{C}$ ($L_v$) | $2{,}26 \times 10^{6}$ |
| Fusion à $0\ {}^{\circ}\mathrm{C}$ ($L_f$) | $3{,}34 \times 10^{5}$ |
| Solidification (libère $L_f$) | $3{,}34 \times 10^{5}$ |
| Condensation (libère $L_v$) | $2{,}26 \times 10^{6}$ |
:::

:::remarque Échelles de température
$$
\theta ({}^{\circ}\mathrm{C}) = T (\mathrm{K}) - 273{,}15
$$

Différence : $\Delta T$ en $\mathrm{K}$ = $\Delta T$ en ${}^{\circ}\mathrm{C}$ (utilisable tel quel). Conversion d’énergie : $1\ \mathrm{cal} = 4{,}18\ \mathrm{J}$, $1\ \mathrm{kWh} = 3{,}6 \times 10^{6}\ \mathrm{J}$.
:::

## Calorimétrie

:::formule Équation de mélange / chauffage
$$
\sum Q_i = 0 \quad \text{(système isolé)}
$$

Exemple solide chaud dans l’eau du calorimètre :

$$
m_s c_s (T_f - T_{s,i}) + m_w c_w (T_f - T_{w,i}) = 0
$$

Avec le calorimètre : ajouter un terme $m_c c_c (T_f - T_{w,i})$.
:::

:::formule Méthode en 5 points
1. Lister $m$, $c$, $T_i$ de chaque corps.
2. Écrire $Q_{\text{cédé}} + Q_{\text{reçu}} = 0$.
3. Remplacer chaque $Q$ par $mc(T_f - T_i)$ (SI).
4. Résoudre l’inconnue ($T_f$, $m$ ou $c$).
5. Contrôler : $T_f$ entre $T_{w,i}$ et $T_{s,i}$ ; signes : chaud → négatif.
:::

:::remarque Chauffe total d’un corps (plusieurs étapes)
$$
Q_{\text{total}} = mc(T_1 - T_0) + mL_f + mc(T_2 - T_1) + mL_v + mc(T_3 - T_2)
$$

Chaque palier (fusion, vaporisation) se fait à $T$ constante : on ajoute $mL$, jamais $mc\Delta T$ dessus.
:::

## Contrôles et conversions

:::formule Ordres de grandeur utiles
| Situation | $Q$ |
| --- | --- |
| Chauffer $1\ \mathrm{kg}$ d’eau de $1\ {}^{\circ}\mathrm{C}$ | $4{,}2 \times 10^{3}\ \mathrm{J}$ |
| Chauffer $1\ \mathrm{kg}$ d’eau de 20 à $80\ {}^{\circ}\mathrm{C}$ | $2{,}5 \times 10^{5}\ \mathrm{J}$ |
| Faire bouillir $1\ \mathrm{kg}$ d’eau à $100\ {}^{\circ}\mathrm{C}$ | $2{,}26 \times 10^{6}\ \mathrm{J}$ |
| Faire fondre $1\ \mathrm{kg}$ de glace à $0\ {}^{\circ}\mathrm{C}$ | $3{,}34 \times 10^{5}\ \mathrm{J}$ |
:::

:::remarque Contrôle rapide
- $Q = mc\Delta T$ : si $\Delta T = 0$ (palier), $Q_{\text{sensible}} = 0$ → toute l’énergie va dans $mL$.
- $m$ toujours en $\mathrm{kg}$ : $500\ \mathrm{g} = 0{,}5\ \mathrm{kg}$.
- Un corps qui refroidit a $Q < 0$ : bien poser $T_f - T_i < 0$.
- Résultat physique : $T_f$ ne peut jamais être inférieure à la plus petite $T_i$ ni supérieure à la plus grande (sans apport extérieur).
- Puissance : $P = Q/t$ (en $\mathrm{W}$) : chauffer $5{,}0 \times 10^5\ \mathrm{J}$ en $10\ \mathrm{min} = 600\ \mathrm{s}$ requiert $P \approx 833\ \mathrm{W}$.
:::
