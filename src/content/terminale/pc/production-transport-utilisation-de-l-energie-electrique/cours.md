---
titre: P1. Production, transport, utilisation de l’énergie électrique
accroche: Alternateur et transformateur · Lignes haute tension et pertes en ligne · Installation domestique, facturation, dangers · Les centrales électriques
series: L2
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

:::remarque Objectif du chapitre
Suivre l’énergie électrique de la centrale à la prise : **production** par un alternateur ($e = NB\mathcal{S}\omega\sin\omega t$), **transport** en haute tension grâce aux **transformateurs** ($U_2/U_1 = N_2/N_1$) pour limiter les pertes par effet Joule, puis **utilisation** domestique : puissance, énergie facturée en kWh, dispositifs de sécurité. On compare enfin les différents types de centrales et leurs rendements.
:::

## Production : l’alternateur

:::definition Alternateur
Un **alternateur** transforme l’énergie mécanique en énergie électrique **alternative sinusoïdale** par **induction électromagnétique** : le flux magnétique à travers une bobine varie périodiquement, ce qui induit une tension alternative. Dans les alternateurs industriels, c’est un électroaimant (le **rotor**, entraîné par la turbine) qui tourne à l’intérieur de bobines fixes (le **stator**) ; en TP, on fait souvent tourner une bobine dans un champ fixe. Presque toutes les centrales (thermique, hydraulique, nucléaire, éolienne) utilisent un alternateur ; seules les centrales **photovoltaïques** produisent directement un courant continu, converti ensuite en alternatif par des onduleurs.
:::

:::formule Tension induite
Une bobine de $N$ spires, de surface $\mathcal{S}$, tournant à la vitesse angulaire constante $\omega$ dans un champ uniforme $B$, reçoit le flux $\Phi = NB\mathcal{S}\cos(\omega t)$ ; la fem induite vaut $e = -\dfrac{d\Phi}{dt}$, soit :

$$
\boxed{e(t) = N\,B\,\mathcal{S}\,\omega\,\sin(\omega t)}
$$

| Grandeur | Symbole | Unité SI |
| --- | --- | --- |
| Tension induite | $e$ | volt (V) |
| Champ magnétique | $B$ | tesla (T) |
| Surface de la bobine | $\mathcal{S}$ | m$^{2}$ |
| Pulsation | $\omega$ | rad·s$^{-1}$ |

Tension maximale : $E_m = NB\mathcal{S}\omega$ ; valeur efficace : $E = E_m/\sqrt{2}$.
:::

:::remarque Fréquence du réseau
Au Sénégal comme en Europe, le réseau alternatif fonctionne à **50 Hz**, soit $\omega = 2\pi f = 314$ rad·s$^{-1}$. Pour un rotor à $p$ paires de pôles tournant à $n$ tours par seconde, $f = p\,n$ : avec une paire de pôles, il faut 50 tr/s (3 000 tr/min) ; un alternateur hydraulique lent possède de nombreuses paires de pôles. Pour obtenir une tension plus grande, on augmente $N$, $B$ ou $\mathcal{S}$.
:::

:::erreur Les erreurs qui coûtent des points
1. Confondre valeur maximale ($E_m$) et valeur efficace ($E = E_m/\sqrt{2}$).
2. Oublier $\omega = 2\pi f$ quand la fréquence est donnée en Hz.
3. Dire que l’alternateur crée de l’énergie : il la **transforme** (mécanique → électrique).
:::

## Le transformateur

:::formule Rapport de transformation
Un transformateur comporte deux bobines (le **primaire**, $N_1$ spires, et le **secondaire**, $N_2$ spires) enroulées sur un même noyau de fer feuilleté. La tension alternative appliquée au primaire crée un flux magnétique variable, canalisé par le noyau, qui induit une tension alternative de même fréquence au secondaire :

$$
\boxed{\frac{U_2}{U_1} = \frac{N_2}{N_1} = m} \quad (m : \text{rapport de transformation})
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

Un transformateur réel a des pertes (effet Joule dans les enroulements, échauffement du noyau). Son rendement :
$$
\eta = \frac{P_2}{P_1} \times 100
\qquad (\eta \approx 95\ \text{à}\ 99\ \%)
$$
:::

:::exemple Détermination de spires
$U_1 = 20\,000$ V, $U_2 = 400$ V, $N_1 = 50\,000$ spires :
$$
N_2 = N_1 \times \frac{U_2}{U_1} = 50\,000 \times \frac{400}{20\,000} = 1\,000\ \text{spires}
$$

Si $I_1 = 5$ A, alors $I_2 = I_1 \times U_1/U_2 = 5 \times 50 = 250$ A.
:::

:::piege « Le transformateur fonctionne en courant continu »
Non : il lui faut un flux **variable** pour induire une tension au secondaire ($e = -\mathrm{d}\Phi/\mathrm{d}t$). En courant continu, le flux est constant : aucune tension n’apparaît au secondaire, et le primaire, de faible résistance, est parcouru par un courant intense qui l’échauffe. C’est pourquoi les réseaux sont alternatifs ; les rares lignes à courant continu haute tension utilisent des convertisseurs électroniques (redresseurs et onduleurs) à chaque extrémité.
:::

## Transport : lignes haute tension et pertes

:::formule Pertes Joule dans une ligne
Toute ligne a une résistance $R_{\text{ligne}}$ : les pertes en chaleur valent

$$
\boxed{P_{\text{pertes}} = R_{\text{ligne}}\,I^{2}} \quad (\text{W})
$$

Pour transporter une puissance $P$ sous la tension $U$, l’intensité dans la ligne est $I = \dfrac{P}{U\cos\varphi}$, soit $I = P/U$ si $\cos\varphi = 1$ : plus la tension est grande, plus l’intensité est faible.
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
| Production | 6 à 25 kV | sortie d’alternateur |
| Transport | 90 à 400 kV (225 kV sur le réseau de l’OMVS) | sur longue distance |
| Distribution (moyenne tension) | 30 kV au Sénégal | desserte des villes et des industries |
| Basse tension | 400 V entre phases, 230 V entre phase et neutre | postes de quartier, usage domestique |

Les lignes haute tension sont **aériennes** (l’air isole les câbles) et portées par des pylônes : plus la tension est élevée, plus les câbles doivent être écartés les uns des autres et du sol.
:::

:::methode Chaîne de l’énergie électrique
1. **Production** : alternateur dans une centrale (énergie primaire → électrique).
2. **Transport** : transformateur élévateur, lignes haute tension (pertes minimisées).
3. **Répartition** : transformateurs abaisseurs en plusieurs étapes, jusqu’à 230 V.
4. **Utilisation** : appareils qui restituent l’énergie (chaleur, lumière, mouvement).

Le bilan : $E_{\text{primaire}} \times \eta_{\text{centrale}} \times \eta_{\text{transport}} \times \eta_{\text{appareil}} = E_{\text{utile}}$.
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
E = (150 \times 24 + 100 \times 5 + 4 \times 10 \times 6)\ \text{Wh/j} = 4\,340\ \text{Wh/j} \approx 4{,}3\ \text{kWh/j}
$$
Sur 30 jours : $130$ kWh. Avec un tarif supposé de 100 F CFA le kWh, la facture d’énergie s’élève à environ 13 000 F CFA (hors abonnement et taxes). En réalité, le compresseur d’un réfrigérateur ne fonctionne qu’une partie du temps : sa consommation est plus faible.
:::

:::formule Puissance souscrite et ampérage
L’abonnement d’un logement est défini par une intensité maximale $I_{\max}$ :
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
| **Section des câbles** | adaptée à l’intensité du circuit (sinon surchauffe et incendie) |
| **Fusible** | fond et ouvre le circuit en cas de surintensité |
:::

:::erreur Les erreurs qui coûtent des points
1. Oublier le 3,6 : $1\ \text{kWh} = 3{,}6$ MJ, et non $10^{6}$ J.
2. Calculer une facture en W au lieu de kWh.
3. Confondre disjoncteur (protège les **câbles**) et différentiel (protège les **personnes**).
4. Donner $P = UI$ dans un circuit avec moteur sans mentionner $\cos\varphi$.
5. Écrire le rapport de transformation à l’envers : $U_2/U_1 = N_2/N_1$ (le secondaire est au numérateur des deux côtés).
:::

:::remarque Danger du courant électrique
Le passage du courant dans le corps (**électrisation**) provoque brûlures, contractions musculaires qui empêchent de lâcher le conducteur, arrêt respiratoire ; l’**électrocution** est une électrisation mortelle. Le courant alternatif devient dangereux à partir de quelques dizaines de milliampères : au-delà de $\approx 30$ mA, il peut provoquer une **fibrillation cardiaque**. Premiers gestes : **couper le courant** avant de toucher la victime, puis alerter les secours. L’eau et les surfaces humides diminuent la résistance du corps et aggravent le danger.
:::

## Les centrales électriques

:::formule Principes de production
| Type d’énergie | Centrale | Principe |
| --- | --- | --- |
| Thermique (fioul, gaz, charbon) | combustion → vapeur ou gaz chauds → turbine → alternateur | énergie chimique |
| Hydraulique | chute d’eau → turbine → alternateur | énergie potentielle de pesanteur |
| Éolienne | vent → pales → alternateur | énergie cinétique du vent |
| Solaire photovoltaïque | effet photovoltaïque dans des cellules au silicium (courant continu) | énergie lumineuse |
| Nucléaire | fission → vapeur → turbine → alternateur | énergie nucléaire |

Les énergies **renouvelables** (hydraulique, éolien, solaire, biomasse) ne s’épuisent pas à l’échelle humaine ; les combustibles fossiles, si, et leur combustion rejette du dioxyde de carbone.
:::

:::formule Rendement d’une centrale
$$
\boxed{\eta = \frac{E_{\text{électrique}}}{E_{\text{primaire}}}\times 100}
$$

Thermique classique : $\eta \approx 35$ à 45 % (l’essentiel de l’énergie perdue est rejeté sous forme de chaleur) ; hydraulique : $\eta \approx 85$ % ; panneaux photovoltaïques : 15 à 22 %. Pour l’éolien et le solaire, la source est gratuite, mais la production dépend du vent et de l’ensoleillement (facteur de charge).
:::

:::remarque Au Sénégal
La production reste dominée par les **centrales thermiques** (fioul lourd, charbon à Sendou, et de plus en plus gaz naturel), complétées par le **parc éolien de Taïba Ndiaye** (environ 159 MW, région de Thiès), par plusieurs **centrales solaires** (Santhiou Mékhé, Bokhol, Malicounda, Kahone, Kaël…) et par l’**hydroélectricité** des barrages de l’OMVS sur le fleuve Sénégal (Manantali, Félou), partagée avec le Mali et la Mauritanie. L’ensoleillement élevé (5 à 6 kWh/m² par jour) fait du solaire une voie de croissance naturelle. Les programmes d’électrification rurale visent à étendre l’accès à l’électricité à tous les villages ; les **délestages** (coupures programmées) traduisent un déficit entre l’offre et la demande.
:::

:::remarque Choisir sa source d’énergie
Critères : disponibilité, coût, rendement, impact environnemental, sécurité d’approvisionnement. On cherche un **mix** équilibré : centrales thermiques pilotables pour suivre la demande, solaire et éolien pour réduire les importations de combustible et les émissions de dioxyde de carbone.
:::

## Ce qu’il faut retenir

- Alternateur : induction électromagnétique ; $e = NB\mathcal{S}\omega\sin\omega t$ ; valeur efficace $E_m/\sqrt{2}$ ; réseau à 50 Hz.
- Transformateur : $U_2/U_1 = N_2/N_1$, $I_2/I_1 = N_1/N_2$ (idéal) ; fonctionne en alternatif uniquement.
- Pertes en ligne : $P_{\text{pertes}} = RI^2$ avec $I = P/U$ → pertes en $1/U^2$ : on transporte en **haute tension**.
- Chaîne : production → transformateur élévateur → lignes HT → transformateurs abaisseurs → 230 V.
- Facture : $E = Pt$ en kWh ($1$ kWh $= 3{,}6$ MJ) ; abonnement lié à $P_{\text{souscrite}} = UI_{\max}$.
- Sécurité : terre, disjoncteur (câbles), différentiel 30 mA (personnes) ; $30$ mA peut être mortel.
- Centrales : rendement $\eta = E_{\text{électrique}}/E_{\text{primaire}}$ ; au Sénégal : thermique dominant + éolien (Taïba Ndiaye) + solaire + hydraulique de l’OMVS.
