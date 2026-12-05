---
titre: Sujet type BAC — Alternateur, transport et installation domestique
difficulte: 3
type: bac
annee: 2023
indices:
  - Sépare les trois parties : production, transport, puis utilisation.
  - Pour l’alternateur, passe de la fréquence à la pulsation : $\omega = 2\pi f$.
  - Termine par les questions de sécurité avec les bons dispositifs.
---

## Énoncé

On donne : $\pi = 3{,}14$, $U = 230$ V, $f = 50$ Hz, $1\ \text{kWh} = 3{,}6 \times 10^{6}$ J.

**Partie A — Production (4 points)**

Une bobine rectangulaire de $N = 200$ spires, de surface $\mathcal{S} = 0{,}05$ m$^{2}$, tourne à la fréquence du réseau dans un champ magnétique uniforme $B = 0{,}02$ T.

1. Calculer la pulsation de rotation $\omega$. **(1 pt)**
2. Calculer la tension maximale $E_m$ induite dans la bobine. **(2 pts)**
3. Calculer la valeur efficace de cette tension. **(1 pt)**

**Partie B — Transport et transformateur (5 points)**

L’alternateur fournit une puissance $P = 100$ kW. Cette puissance doit être transportée sur une ligne de résistance $R_{\text{ligne}} = 20\ \Omega$.

4. Calculer l’intensité dans la ligne si le transport se fait à 5 000 V, puis les pertes Joule correspondantes. **(2 pts)**
5. Grâce à un transformateur élévateur, la tension est portée à 50 000 V. Calculer l’intensité et les pertes dans ce cas. **(1,5 pt)**
6. Un transformateur reçoit 50 000 V à son primaire et délivre 25 000 V à son secondaire qui compte 400 spires. Calculer le nombre de spires du primaire. **(1,5 pt)**

**Partie C — Utilisation et sécurité (3 points)**

7. Un foyer souscrit un abonnement de 10 A. Calculer la puissance maximale autorisée. **(1 pt)**
8. Citer deux dangers du courant électrique et les deux dispositifs de protection qui s’y opposent. **(1 pt)**
9. Une centrale thermique consomme 1 200 tonnes de combustible par jour pour produire 600 MWh. Calculer son rendement en pourcentage (on donnera : 1 t de combustible libère $4{,}2 \times 10^{10}$ J). **(1 pt)**

## Solution

**Partie A**

**1.** La pulsation est liée à la fréquence du réseau :
$$
\omega = 2\pi f = 2 \times 3{,}14 \times 50 = 314\ \text{rad·s}^{-1}
$$

**2.** Tension maximale :
$$
E_m = N\,B\,\mathcal{S}\,\omega = 200 \times 0{,}02 \times 0{,}05 \times 314
$$
$$
E_m = 200 \times 10^{-3} \times 314 = 62{,}8\ \text{V}
$$

**3.** Valeur efficace :
$$
E = \frac{E_m}{\sqrt{2}} = \frac{62{,}8}{1{,}414} = 44{,}4\ \text{V}
$$

**Partie B**

**4.** À 5 000 V :
$$
I = \frac{P}{U} = \frac{100\,000}{5\,000} = 20\ \text{A}
$$
$$
P_{\text{pertes}} = R\,I^{2} = 20 \times 20^{2} = 8\,000\ \text{W} = 8\ \text{kW}
$$

Les pertes représentent 8 % de la puissance transportée : c’est beaucoup.

**5.** À 50 000 V :
$$
I' = \frac{100\,000}{50\,000} = 2\ \text{A}
$$
$$
P'_{\text{pertes}} = 20 \times 2^{2} = 80\ \text{W}
$$

L’intensité est divisée par 10 et les pertes par **100** ($1/U^2$) : elles tombent de 8 kW à 80 W, soit seulement 0,08 % de la puissance transportée.

**6.** On veut $U_1 = 50\,000$ V et $U_2 = 25\,000$ V, avec $N_2 = 400$ spires :
$$
\frac{U_1}{U_2} = \frac{N_1}{N_2}
\Rightarrow
N_1 = N_2 \times \frac{U_1}{U_2} = 400 \times \frac{50\,000}{25\,000} = 800\ \text{spires}
$$

Ici $U_1/U_2 = 2$ : le transformateur est abaisseur (le primaire compte deux fois plus de spires que le secondaire).

**Partie C**

**7.**
$$
P_{\max} = U \times I = 230 \times 10 = 2\,300\ \text{W} = 2{,}3\ \text{kW}
$$

Au-delà de 2,3 kW consommés simultanément, le disjoncteur général déclenchera.

**8.** Dangers et protections associées :
- **Électrisation / électrocution** (contact avec une partie sous tension) → **prise de terre** et **interrupteur différentiel 30 mA**, qui coupe en cas de fuite de courant vers le corps humain ;
- **Surchauffe et incendie des câbles** (surcharge ou court-circuit) → **disjoncteur** ou fusible, dimensionné selon la section des conducteurs.

**9.** Énergie fournie par le combustible :
$$
E_{\text{primaire}} = 1\,200 \times 4{,}2 \times 10^{10} = 5{,}04 \times 10^{13}\ \text{J}
$$

Énergie électrique produite :
$$
E_{\text{élec}} = 600\ \text{MWh} = 600 \times 3{,}6 \times 10^{9} = 2{,}16 \times 10^{12}\ \text{J}
$$

Rendement :
$$
\eta = \frac{E_{\text{élec}}}{E_{\text{primaire}}}\times 100 = \frac{2{,}16 \times 10^{12}}{5{,}04 \times 10^{13}} \times 100 = 4{,}3\ \text{%}
$$

Ce rendement de 4,3 % est très faible : il traduit de lourdes pertes thermiques (la chaleur non convertie est rejetée). Les centrales modernes atteignent 35 à 45 % — cette question montre l’importance du rendement pour économiser le combustible.

:::methode Ce que le correcteur attend
- $\omega = 314$ rad·s$^{-1}$, $E_m = NB\\mathcal{S}\\omega$ avec le détail, efficace $/\\sqrt{2}$.
- Les deux cas de transport avec $I = P/U$ et $RI^2$, et le facteur 100 commenté.
- Le rapport $N_1/N_2 = U_1/U_2$ avec la conclusion sur le type de transformateur.
- $P_{\\max} = UI$ ; les deux dangers liés aux deux dispositifs (pas d’amalgame).
- Le rendement avec les conversions MWh → J et un commentaire sur l’ordre de grandeur.
:::
