---
titre: Générateur réel, association de piles et puissance
difficulte: 1
type: entrainement
indices:
  - U = ℰ − rI : la chute interne se soustrait, elle ne s’ajoute pas.
  - À vide I = 0 donc U = ℰ ; en court-circuit U = 0 donc I = ℰ/r.
  - P = UI avec U en V, I en A → P en W ; W = Pt avec t en secondes.
---

## Énoncé

**Partie A. Force électromotrice et résistance interne**

1. Définir la force électromotrice $\mathcal{E}$ et la résistance interne $r$ d’un générateur.
2. Une pile a $\mathcal{E} = 9\ \mathrm{V}$. Quelle tension lit-on en circuit ouvert ?
3. Cette pile, avec $r = 0{,}3\ \Omega$, débite $I = 5\ \mathrm{A}$. Calculer la tension $U$ en charge.
4. Calculer la résistance interne d’un générateur qui fournit $\mathcal{E} = 6\ \mathrm{V}$ et livre $U = 5{,}4\ \mathrm{V}$ sous $I = 2\ \mathrm{A}$.
5. Calculer le courant de court-circuit de ce générateur.

**Partie B. Association de générateurs**

6. Deux piles de $1{,}5\ \mathrm{V}$ sont montées en série (même sens). Donner la f.e.m. équivalente. Que devient-elle si elles sont en opposition ?
7. Deux générateurs de $12\ \mathrm{V}$ en série même sens ont $r_1 = 0{,}2\ \Omega$ et $r_2 = 0{,}3\ \Omega$. Donner $\mathcal{E}$ et $r$ équivalentes.

**Partie C. Puissance et énergie**

8. Écrire la relation qui donne la puissance reçue par un récepteur et donner son unité.
9. Calculer la puissance d’une lampe de $U = 12\ \mathrm{V}$ traversée par $I = 0{,}5\ \mathrm{A}$.
10. Calculer l’énergie consommée par cette lampe pendant $t = 30\ \mathrm{min}$.
11. Un radiateur de $2000\ \mathrm{W}$ fonctionne $3\ \mathrm{h}$. Calculer l’énergie en $\mathrm{kWh}$.

## Solution

**1. Définitions.**

La **force électromotrice** $\mathcal{E}$ est la tension aux bornes du générateur lorsque aucun courant ne circule (circuit ouvert) : elle traduit l’énergie fournie par unité de charge, en volts ($\mathrm{V}$). La **résistance interne** $r$ est la résistance propre du générateur, en ohms ($\Omega$), qui dissipe de l’énergie dès que le courant circule.

**2. Tension à vide.**

En circuit ouvert, $I = 0\ \mathrm{A}$ donc $U = \mathcal{E} - r \times 0 = \mathcal{E}$ :

$$
U = \mathcal{E} = 9\ \mathrm{V}
$$

**3. Tension en charge.**

Données : $\mathcal{E} = 9\ \mathrm{V}$, $r = 0{,}3\ \Omega$, $I = 5\ \mathrm{A}$.

$$
U = \mathcal{E} - r \cdot I = 9 - 0{,}3 \times 5 = 9 - 1{,}5 = 7{,}5\ \mathrm{V}
$$

La tension en charge est $U = 7{,}5\ \mathrm{V}$ (inférieure à $\mathcal{E}$, comme prévu).

**4. Résistance interne.**

Données : $\mathcal{E} = 6\ \mathrm{V}$, $U = 5{,}4\ \mathrm{V}$, $I = 2\ \mathrm{A}$.

$$
r = \frac{\mathcal{E} - U}{I} = \frac{6 - 5{,}4}{2} = \frac{0{,}6}{2} = 0{,}3\ \Omega
$$

La résistance interne est $r = 0{,}3\ \Omega$.

**5. Courant de court-circuit.**

En court-circuit, $U = 0\ \mathrm{V}$ :

$$
I_{\text{cc}} = \frac{\mathcal{E}}{r} = \frac{6}{0{,}3} = 20\ \mathrm{A}
$$

Le courant de court-circuit vaut $20\ \mathrm{A}$ : c’est très élevé, ce qui justifie les règles de sécurité (ne jamais court-circuiter une pile).

**6. Deux piles de 1,5 V.**

Même sens en série : $\mathcal{E} = 1{,}5 + 1{,}5 = 3\ \mathrm{V}$.
En opposition : $\mathcal{E} = |1{,}5 - 1{,}5| = 0\ \mathrm{V}$ : les piles se neutralisent.

**7. Générateurs de 12 V.**

$$
\mathcal{E} = 12 + 12 = 24\ \mathrm{V} \qquad r = 0{,}2 + 0{,}3 = 0{,}5\ \Omega
$$

L’équivalent a $\mathcal{E} = 24\ \mathrm{V}$ et $r = 0{,}5\ \Omega$.

**8. Puissance reçue.**

$$
P = U \cdot I
$$

L’unité est le **watt** ($\mathrm{W}$), avec $1\ \mathrm{W} = 1\ \mathrm{V \cdot A}$.

**9. Puissance de la lampe.**

Données : $U = 12\ \mathrm{V}$, $I = 0{,}5\ \mathrm{A}$.

$$
P = U \cdot I = 12 \times 0{,}5 = 6\ \mathrm{W}
$$

La puissance de la lampe est $P = 6\ \mathrm{W}$.

**10. Énergie en 30 min.**

Données : $P = 6\ \mathrm{W}$, $t = 30\ \mathrm{min} = 1800\ \mathrm{s}$.

$$
W = P \cdot t = 6 \times 1800 = 10\ 800\ \mathrm{J} = 10{,}8\ \mathrm{kJ}
$$

L’énergie consommée est $W = 10\ 800\ \mathrm{J}$ (soit $0{,}003\ \mathrm{kWh}$).

**11. Radiateur en kWh.**

$$
W = P \cdot t = 2000\ \mathrm{W} \times 3\ \mathrm{h} = 6000\ \mathrm{Wh} = 6\ \mathrm{kWh}
$$

Le radiateur consomme $6\ \mathrm{kWh}$ — c’est la grandeur facturée par les compteurs.

:::remarque Contrôle des résultats
En charge, $U < \mathcal{E}$ toujours (7,5 < 9 ✓). $I_{\text{cc}}$ est plus grand que tout courant en charge (20 > 5 ✓). Les puissances ($6\ \mathrm{W}$, $2\ \mathrm{kW}$) sont d’ordre raisonnable : si tu trouves $6\ \mathrm{kW}$ pour une lampe, revérifie les conversions.
:::
