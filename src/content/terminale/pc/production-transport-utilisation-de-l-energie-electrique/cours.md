---
titre: P1. Production, transport, utilisation de l’énergie électrique
accroche: Alternateur et transformateur · Lignes haute tension et pertes en ligne · Installation domestique, facturation, dangers · Les centrales électriques
series: L
ordre: 1
duree: 50
demo: false
statut: publie
objectifs:
  - Alternateur et transformateur
  - Lignes haute tension et pertes en ligne
  - Installation domestique, facturation, dangers
  - Les centrales électriques
partie: Physique — Énergie
source: https://samacours.com/programmes/terminale/sciences
---

:::remarque À quoi ça sert au BAC ?
Ce premier chapitre de la série **L** relie la physique à la vie courante : le courant qui sort de votre prise. Le BAC y pose des calculs sur l’**alternateur** ($e = NB\mathcal{S}\omega\sin\omega t$), le **transformateur** ($U_1/U_2 = N_1/N_2$), les **pertes en ligne** ($P = RI^2$) et la **facture d’électricité** (kWh). Les questions de rédaction portent sur les dangers de l’électricité et sur les centrales : elles se préparent avec les bons mots (rendement, énergie primaire, délestage).

## Production : l’alternateur

:::definition Alternateur
Un **alternateur** transforme l’énergie mécanique en énergie électrique **sinusoïdale** : une bobine tournée dans un champ magnétique induit une tension alternative. C’est le principe de toutes les centrales électriques (thermique, hydraulique, éolienne : c’est la turbine qui tourne).
:::

:::formule Tension induite
Une bobine de $N$ spires, de surface $\\mathcal{S}$, tournant à la pulsation $\\omega$ dans un champ $B$ :

$$
\boxed{e(t) = N\,B\,\mathcal{S}\,\omega\,\sin(\omega t)}
$$

| Grandeur | Symbole | Unité SI |
| --- | --- | --- |
| Tension induite | $e$ | volt (V) |
| Champ magnétique | $B$ | tesla (T) |
| Surface de la bobine | $\\mathcal{S}$ | m$^{2}$ |
| Pulsation | $\\omega$ | rad·s$^{-1}$ |

Tension maximale : $E_m = NB\\mathcal{S}\\omega$ ; valeur efficace : $E = E_m/\\sqrt{2}$.
:::

:::remarque Fréquence du réseau
En France et au Sénégal, le réseau alternatif fonctionne à **50 Hz** : la turbine tourne à la même cadence que la tension ($f = 50$ Hz, soit $\omega = 2\\pi f = 314$ rad·s$^{-1}$). Si l’on veut une tension plus grande, on augmente $N$, $B$, $\\mathcal{S}$ ou la vitesse de rotation.
:::

:::erreur Les erreurs qui coûtent des points
1. Confondre valeur maximale ($E_m$) et valeur efficace ($E = E_m/\\sqrt{2}$).
2. Oublier $\\omega = 2\\pi f$ quand la fréquence est donnée en Hz.
3. Dire que l’alternateur crée de l’énergie : il la **transforme** (mécanique → électrique).
:::

## Le transformateur

:::formule Rapport de transformation
Un transformateur comporte deux bobines enroulées sur un même noyau de fer. Il modifie la tension alternative :

$$
\boxed{\frac{U_1}{U_2} = \frac{N_1}{N_2}}
$$

- $U_2 < U_1$ : transformateur **abaisseur** ($N_2 < N_1$).
- $U_2 > U_1$ : transformateur **élévateur** ($N_2 > N_1$).
:::

:::formule Intensités et rendement
Dans un transformateur idéal, la puissance est conservée ($U_1I_1 = U_2I_2$) :

$$
\frac{I_1}{I_2} = \frac{N_2}{N_1}
$$

**Élever la tension, c’est diminuer l’intensité** (et inversement).

Avec rendement $\\eta$ :
$$
\eta = \frac{U_2\,I_2}{U_1\,I_1} \times 100
\qquad (\eta \approx 95\ \text{à}\ 98\ \%)
$$
:::

:::exemple Détermination de spires
$U_1 = 20\,000$ V, $U_2 = 400$ V, $N_1 = 50\,000$ spires :
$$
N_2 = N_1 \times \frac{U_2}{U_1} = 50\,000 \times \frac{400}{20\,000} = 1\,000\ \text{spires}
$$

Si $I_1 = 5$ A, alors $I_2 = I_1 \\times U_1/U_2 = 5 \\times 50 = 250$ A.
:::

:::piege « Le transformateur fonctionne en courant continu »
Non : il exige un courant **variable** pour induire une tension dans le secondaire ($\\mathcal{E} = -L\\,\\mathrm{d}i/\\mathrm{d}t$). Sur le courant continu, le transformateur ne fait rien — d’où l’usage du continueur de courant dans les lignes à courant continu haute tension.
:::

## Transport : lignes haute tension et pertes

:::formule Pertes Joule dans une ligne
Toute ligne a une résistance $R_{\\text{ligne}}$ : les pertes en chaleur valent

$$
\boxed{P_{\text{pertes}} = R_{\text{ligne}}\,I^{2}} \quad (\text{W})
$$

Pour transporter une puissance $P$, l’intensité dans la ligne est $I = P/U$ (en monophasé $I = P/(U\\cos\\varphi)$) : plus la tension est grande, plus l’intensité est faible.
:::

:::formule Pourquoi le transport en haute tension ?
$$
P = U\,I \Rightarrow I = \frac{P}{U}
\Rightarrow
P_{\text{pertes}} = R_{\text{ligne}}\,\frac{P^{2}}{U^{2}}
$$

Les pertes sont **en $1/U^{2}$** : en multipliant la tension par 10, on divise les pertes par 100.

| Réseau | Tension | Rôle |
| --- | --- | --- |
| Production | 15 à 25 kV | sortie d’alternateur |
| Transport | 225 kV et plus | sur longue distance |
| Répartition | 20 à 90 kV | desserte des villes |
| Livraison | 400 V triphasé | postes de transformation |
| Prises | 230 V | usage domestique |
:::

:::methode Chaîne de l’énergie électrique
1. **Production** : alternateur dans une centrale (énergie primaire → électrique).
2. **Transport** : transformateur élévateur, lignes haute tension (pertes minimisées).
3. **Répartition** : transformateurs abaisseurs en plusieurs étapes, jusqu’à 230 V.
4. **Utilisation** : appareils qui restituent l’énergie (chaleur, lumière, mouvement).

Le bilan : $E_{\text{primaire}} \\times \\eta_{\\text{centrale}} \\times \\eta_{\\text{transport}} \\times \\eta_{\\text{appareil}} = E_{\text{utile}}$.
:::

:::remarque Rendement du réseau
Le transport et la distribution consomment quelques pourcents de l’énergie produite (pertes Joule + pertes dans les transformateurs). Chaque pourcent gagné représente des milliers de tonnes de combustible économisées sur l’année.
:::

## Installation domestique, facturation et dangers

:::formule Puissance et facture
Puissance consommée :
$$
\boxed{P = U\,I\,\cos\varphi} \quad (\text{W})
$$

Énergie facturée (compteur en kWh) :
$$
\boxed{E = P \times t} \qquad (1\ \text{kWh} = 3{,}6 \times 10^{6}\ \text{J})
$$

La facture = **énergie consommée (kWh) × tarif** + abonnement (lié à la puissance souscrite).
:::

:::exemple Calcul de facture
Un foyer possède : réfrigérateur (150 W × 24 h/j), téléviseur (100 W × 5 h/j), 4 lampes LED (10 W × 6 h/j chacune).
$$
E = (150 \times 24 + 100 \times 5 + 4 \times 10 \times 6)\ \text{Wh/j} = 4{,}4\ \text{kWh/j}
$$
Sur 30 jours : $132$ kWh. À 100 F le kWh, la facture d’énergie s’élève à 13 200 F CFA (hors abonnement).
:::

:::formule Puissance souscrite et ampérage
L’abonnement d’un logement est défini par une intensité maximale $I_{\\max}$ :
$$
P_{\text{souscrite}} = U \times I_{\max}
$$

Un abonnement de 15 A à 230 V autorise $P = 3{,}45$ kW : dépasser cette valeur provoque le **déclenchement du disjoncteur général** (surtout le soir, quand tout fonctionne).
:::

:::formule Sécurités obligatoires
| Dispositif | Rôle |
| --- | --- |
| **Prise de terre** | évacue le courant si une masse devient sous tension |
| **Disjoncteur divisionnaire** | coupe en cas de surcharge ou de court-circuit |
| **Interrupteur différentiel (30 mA)** | protège les **personnes** contre l’électrisation |
| **Section des câbles** | proportionnelle à l’intensité (sinon surchauffe et incendie) |
:::

:::erreur Les erreurs qui coûtent des points
1. Oublier le 3,6 : $1\ \text{kWh} = 3{,}6$ MJ, et non $10^{6}$ J.
2. Calculer une facture en W au lieu de kWh.
3. Confondre disjoncteur (protège les **câbles**) et différentiel (protège les **personnes**).
4. Donner $P = UI$ dans un circuit avec moteur sans mentionner $\\cos\\varphi$.
:::

:::remarque Danger du courant électrique
Le courant alternatif devient dangereux à partir de quelques dizaines de milliampères : $\\approx 30$ mA peuvent provoquer une **fibrillation cardiaque**. Les gestes de premier secours : **couper le courant** avant de toucher la victime, puis appeler les secours. L’eau et les surfaces humides diminuent la résistance du corps et aggravent le danger.
:::

## Les centrales électriques

:::formule Principes de production
| Type d’énergie | Centrale | Principe |
| --- | --- | --- |
| Thermique (fioul, gaz) | combustion → vapeur → turbine | énergie chimique |
| Hydraulique | chute d’eau → turbine | énergie potentielle |
| Éolienne | vent → hélice | énergie cinétique du vent |
| Solaire photovoltaïque | effet photoélectrique | énergie solaire |
| Nucléaire | fission → vapeur | énergie nucléaire |
:::

:::formule Rendement d’une centrale
$$
\boxed{\eta = \frac{E_{\text{électrique}}}{E_{\text{primaire}}}\times 100}
$$

Thermique classique : $\\eta \\approx 35$ à 45 % ; hydraulique : $\\eta \\approx 85$ % ; éolien et solaire : pas de « combustion », mais un facteur de charge à considérer.
:::

:::remarque Au Sénégal
La production est assurée essentiellement par des **centrales thermiques** (gaz et fioul lourd), complétées par le **parc éolien de Taïba Ndiaye** et plusieurs centrales solaires (Kounoune, scale solaire). L’ensoleillement exceptionnel du pays (jusqu’à 6 kWh/m²/jour) fait du solaire la voie de croissance naturelle, tandis que le parc éolien de la région de Thiès capte les alizés côtiers. Les programmes **Sénégal 2035** et l’électrification rurale visent à étendre l’accès à l’électricité à l’ensemble des villages ; les pannes de **délestage** (coupures programmées aux heures de pointe) traduisent un déficit entre l’offre et la demande.
:::

:::remarque Choisir sa source d’énergie
Critères : disponibilité, coût, rendement, impact environnemental, sécurité. Le Sénégal mise sur le **mix** (thermique pour la souplesse, solaire et éolien pour l’économie et le climat) : ni source unique, ni importation intégrale du combustible.
:::

## Ce qu’il faut retenir

- Alternateur : $e = NB\\mathcal{S}\\omega\\sin\\omega t$ ; valeur efficace $E_m/\\sqrt{2}$ ; réseau à 50 Hz.
- Transformateur : $U_1/U_2 = N_1/N_2$, $I_1/I_2 = N_2/N_1$ ; alterne uniquement.
- Pertes en ligne : $P_{\\text{pertes}} = RI^2$ avec $I = P/U$ → pertes en $1/U^2$ : on transporte en **haute tension**.
- Chaîne : production → transformateur élévateur → lignes HT → transformateurs abaisseurs → 230 V.
- Facture : $E = Pt$ en kWh ($1$ kWh $= 3{,}6$ MJ) ; abonnement lié à $P_{\\text{souscrite}} = UI_{\\max}$.
- Sécurité : terre, disjoncteur (câbles), différentiel 30 mA (personnes) ; $30$ mA peut être mortel.
- Centrales : rendement $\\eta = E_{\\text{électrique}}/E_{\\text{primaire}}$ ; au Sénégal : thermique + éolien (Taïba) + solaire, mix en développement.
