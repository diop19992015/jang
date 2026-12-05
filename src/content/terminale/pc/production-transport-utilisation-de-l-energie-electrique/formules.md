## Production

:::formule Tension induite dans un alternateur
$$
\boxed{e(t) = N\,B\,\mathcal{S}\,\omega\,\sin(\omega t)} \quad (\text{V})
$$

$$
E_m = N\,B\,\mathcal{S}\,\omega \quad (\text{V}),
\qquad
E = \frac{E_m}{\sqrt{2}} \quad (\text{valeur efficace})
$$

| Grandeur | Unité SI |
| --- | --- |
| $B$ (champ) | tesla (T) |
| $\\mathcal{S}$ (surface de la bobine) | m$^{2}$ |
| $\\omega$ | rad·s$^{-1}$ |
| $N$ | nombre de spires |
:::

:::formule Fréquence du réseau
$$
f = 50\ \text{Hz} \Rightarrow \omega = 2\pi f = 314\ \text{rad·s}^{-1}
$$

La fréquence de la tension est imposée par la vitesse de rotation de la turbine ($f = n \\times p/60$ où $p$ est le nombre de paires de pôles).
:::

## Transformateur

:::formule Rapport de transformation
$$
\boxed{\frac{U_1}{U_2} = \frac{N_1}{N_2}}
$$

| Type | Condition | Usage |
| --- | --- | --- |
| Abaisseur | $N_2 < N_1$ | sortie de centrale → répartition |
| Élévateur | $N_2 > N_1$ | transport en HT |
:::

:::formule Intensités et rendement
$$
U_1 I_1 = U_2 I_2 \ (\text{idéal})
\qquad
\boxed{\frac{I_1}{I_2} = \frac{N_2}{N_1}}
$$

$$
\eta = \frac{P_{\text{sortie}}}{P_{\text{entrée}}}
= \frac{U_2\,I_2}{U_1\,I_1}\times 100
\qquad (\eta \approx 95 \text{ à } 98\ \text{%})
$$

Pertes : $P_{\text{pertes}} = P_{\text{entrée}} - P_{\text{sortie}}$ (chaleur dans le noyau et les spires).
:::

:::remarque Exemple numérique
$U_1 = 15\,000$ V, $U_2 = 230$ V, $N_1 = 30\,000$ spires, $I_1 = 20$ A :
$$
N_2 = 30\,000 \times \frac{230}{15\,000} = 460\ \text{spires}
$$
$$
I_2 = 20 \times \frac{15\,000}{230} = 1\,304\ \text{A} \ (\text{idéal})
$$
:::

## Transport

:::formule Puissance transportée et pertes
$$
I = \frac{P}{U} \ (\text{monophasé : } I = \frac{P}{U\cos\varphi})
$$

$$
\boxed{P_{\text{pertes}} = R_{\text{ligne}}\,I^{2}
= R_{\text{ligne}}\,\frac{P^{2}}{U^{2}}}
$$

| Grandeur | Unité |
| --- | --- |
| $P$ | W |
| $R_{\\text{ligne}}$ | $\\Omega$ |
| $P_{\\text{pertes}}$ | W |
:::

:::formule Étapes du réseau
| Étape | Tension | Remarque |
| --- | --- | --- |
| Sortie d’alternateur | 15 – 25 kV | transformateur élévateur |
| Transport | 225 – 400 kV | pertes minimales |
| Répartition | 20 – 90 kV | postes de transformation |
| Livraison | 400 V (triphasé) | ville et industrie |
| Prises | 230 V, 50 Hz | domestique |

Multiplier la tension par 10 divise les pertes par 100.
:::

## Utilisation

:::formule Puissance consommée
$$
\boxed{P = U\,I\,\cos\varphi} \quad (\text{W})
$$

$\\cos\\varphi = 1$ pour un appareil purement résistif (radiateur, lampe) ; $\\cos\\varphi < 1$ pour les moteurs.
:::

:::formule Énergie et facturation
$$
\boxed{E = P \times t}
\qquad
1\ \text{kWh} = 1\,000\ \text{W} \times 1\ \text{h} = 3{,}6 \times 10^{6}\ \text{J}
$$

Facture = énergie (kWh) × tarif + abonnement (fonction de $P_{\\text{souscrite}}$).

Exemple : 4 lampes LED de 10 W, 6 h/jour pendant 30 jours :
$$
E = 4 \times 0{,}01 \times 6 \times 30 = 7{,}2\ \text{kWh}
$$
:::

:::formule Puissance souscrite
$$
P_{\text{souscrite}} = U \times I_{\max}
$$

Exemple : abonnement 15 A à 230 V → $P = 3{,}45$ kW. Le disjoncteur général coupe si cette intensité est dépassée.
:::

## Sécurité

:::formule Dispositifs de protection
| Dispositif | Protège | Valeur/type |
| --- | --- | --- |
| Prise de terre | personnes et matériel | $R_{\\text{terre}}$ faible |
| Disjoncteur | **câbles** (surcharge, court-circuit) | calibre selon section |
| Interrupteur différentiel | **personnes** | sensibilité 30 mA |
| Fusible | appareil | $I_{\\text{nominal}}$ |

Courant dangereux : $\\gtrsim 30$ mA (fibrillation cardiaque possible).
:::

:::remarque Gestes de secours
1. **Isoler** : couper l’alimentation sans toucher la victime (objet isolant).
2. Alerter les secours (SAMU, pompiers).
3. Si nécessaire : réanimation (massage cardiaque) avant l’arrivée des secours.
Jamais toucher une victime encore en contact avec le courant.
:::

## Centrales

:::formule Rendement
$$
\boxed{\eta = \frac{E_{\text{électrique}}}{E_{\text{primaire}}}\times 100}
$$

| Type | Rendement typique |
| --- | --- |
| Thermique (vapeur) | 35 – 45 % |
| Cycle combiné gaz | 50 – 60 % |
| Hydraulique | 80 – 90 % |
| Éolien / solaire | pas de combustion (facteur de charge) |
:::

:::formule Énergie électrique utile sur l’année
$$
E = P_{\text{installée}} \times t \times \text{facteur de charge}
$$

Exemple : une centrale de 100 MW fonctionnant 4 000 h/année à pleine charge produit
$$
E = 100 \times 4\,000 = 400\,000\ \text{MWh} = 4 \times 10^{8}\ \text{kWh}
$$
:::

:::remarque Mix électrique du Sénégal
Production dominante **thermique** (gaz, fioul lourd), complétée par le **parc éolien de Taïba Ndiaye** (région de Thiès) et des centrales solaires (dont Kounoune et le scale solaire de Bokhol). L’ensoleillement (5 à 6 kWh/m²/jour) et les alizés en font des atouts majeurs pour atteindre l’électrification totale du pays et sécuriser l’approvisionnement sans dépendre uniquement des importations de combustible.
:::
