## Générateur réel

:::formule Tension en charge
$$
U = \mathcal{E} - r \cdot I
$$

- $U$ : tension aux bornes en volts ($\mathrm{V}$)
- $\mathcal{E}$ : force électromotrice en volts ($\mathrm{V}$)
- $r$ : résistance interne en ohms ($\Omega$)
- $I$ : intensité en ampères ($\mathrm{A}$)
:::

:::formule Formules déduites
$$
\mathcal{E} = U + r \cdot I \qquad \qquad r = \frac{\mathcal{E} - U}{I} \qquad \qquad I = \frac{\mathcal{E} - U}{r}
$$

Exemple : $\mathcal{E} = 12\ \mathrm{V}$, $r = 0{,}5\ \Omega$, $I = 4\ \mathrm{A} \Rightarrow U = 12 - 0{,}5 \times 4 = 10\ \mathrm{V}$.
:::

:::formule Cas particuliers
| Cas | Condition | Résultat |
| --- | --- | --- |
| Circuit ouvert (à vide) | $I = 0\ \mathrm{A}$ | $U = \mathcal{E}$ |
| En charge | $I > 0\ \mathrm{A}$ | $U = \mathcal{E} - rI < \mathcal{E}$ |
| Court-circuit | $U = 0\ \mathrm{V}$ | $I_{\text{cc}} = \mathcal{E}/r$ |
| Générateur idéal | $r = 0\ \Omega$ | $U = \mathcal{E}$ toujours |
:::

:::remarque Mesurer $\mathcal{E}$ et $r$
En **circuit ouvert**, le voltmètre lit $\mathcal{E}$. En **charge** (avec un résistor $R$), il lit $U$ ; alors $I = U/R$ et $r = (\mathcal{E} - U)/I$. Deux mesures suffisent pour caractériser le générateur.
:::

## Association de générateurs

:::formule Série
$$
\mathcal{E} = \mathcal{E}_1 + \mathcal{E}_2 \quad (\text{même sens}) \qquad \mathcal{E} = |\mathcal{E}_1 - \mathcal{E}_2| \quad (\text{opposés})
$$

$$
r = r_1 + r_2 \quad (\text{toujours en série})
$$
:::

:::formule Dérivation
$$
\mathcal{E} = \mathcal{E}_1 = \mathcal{E}_2 \qquad I = I_1 + I_2
$$

Utile pour augmenter la **capacité** (autonomie) sans changer la tension.
:::

:::remarque Repères
- Deux piles $1{,}5\ \mathrm{V}$ en série coaxiale → $3\ \mathrm{V}$.
- Deux piles $9\ \mathrm{V}$ en série → $18\ \mathrm{V}$ ; en opposition → $0\ \mathrm{V}$.
- En opposition, les résistances internes s’ajoutent quand même : le circuit reste dissipatif.
:::

:::formule Loi de Pouillet
$$
I = \frac{\mathcal{E}}{R + r}
$$

Pour un générateur ($\mathcal{E}$, $r$) branché sur un conducteur ohmique $R$ : $U = \mathcal{E} - rI$ et $U = RI$, donc $RI = \mathcal{E} - rI$.
:::

## Puissance et énergie

:::formule Puissance
$$
P = U \cdot I
$$

- $P$ : puissance en watts ($\mathrm{W}$)
- $U$ : tension en volts ($\mathrm{V}$)
- $I$ : intensité en ampères ($\mathrm{A}$)
- $1\ \mathrm{W} = 1\ \mathrm{V \cdot A}$
:::

:::formule Autres expressions
$$
P = R \cdot I^2 \qquad \qquad P = \frac{U^2}{R}
$$

Exemple : $R = 50\ \Omega$, $I = 0{,}2\ \mathrm{A} \Rightarrow P = 50 \times 0{,}04 = 2\ \mathrm{W}$.
:::

:::formule Bilan du générateur
$$
\mathcal{E} \cdot I = U \cdot I + r \cdot I^2
$$

L’énergie fournie = énergie reçue par le récepteur + pertes en chaleur dans $r$.
:::

:::formule Énergie électrique
$$
W = P \cdot t
$$

| Unités | Conversion |
| --- | --- |
| $W$ en $\mathrm{J}$, $t$ en $\mathrm{s}$ | $1\ \mathrm{kWh} = 3{,}6 \times 10^{6}\ \mathrm{J}$ |
| $W$ en $\mathrm{kWh}$, $t$ en $\mathrm{h}$ | $1\ \mathrm{W} \times 1\ \mathrm{h} = 1\ \mathrm{Wh}$ |
:::

:::remarque Exemples du quotidien
- Fer à repasser $1100\ \mathrm{W}$ pendant $0{,}5\ \mathrm{h}$ : $W = 0{,}55\ \mathrm{kWh}$.
- Recharge de téléphone $5\ \mathrm{W}$ pendant $2\ \mathrm{h}$ : $W = 10\ \mathrm{Wh} = 0{,}01\ \mathrm{kWh}$.
- Consommation d’une lampe $10\ \mathrm{W}$ pendant $10\ \mathrm{h}$ : $0{,}1\ \mathrm{kWh}$ (facture en $\mathrm{kWh}$).
:::

## Tableau de contrôle

| Situation | Relation | Unités |
| --- | --- | --- |
| Générateur en charge | $U = \mathcal{E} - rI$ | $\mathrm{V}$ |
| Court-circuit | $I = \mathcal{E}/r$ | $\mathrm{A}$ |
| Récepteur | $P = UI$ | $\mathrm{W}$ |
| Résistor | $P = RI^2 = U^2/R$ | $\mathrm{W}$ |
| Énergie | $W = Pt$ | $\mathrm{J}$ |

:::remarque Contrôle d’unité
$[r \cdot I] = [\Omega \cdot \mathrm{A}] = [\mathrm{V}]$ ✓ — la chute interne est bien une tension. $[U \cdot I] = [\mathrm{V \cdot A}] = [\mathrm{W}]$ ✓. Si un résultat de puissance s’exprime en $\mathrm{V}$ ou l’énergie en $\mathrm{W}$, la formule est inversée ou le temps manque.
:::
