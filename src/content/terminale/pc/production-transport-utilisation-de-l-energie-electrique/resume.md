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

## L’essentiel du chapitre

:::formule Alternateur
$$
e(t) = N\,B\,\mathcal{S}\,\omega\,\sin(\omega t),
\qquad
E_m = NB\mathcal{S}\omega,
\qquad
E_{\text{eff}} = \frac{E_m}{\sqrt{2}}
$$

Réseau : $f = 50$ Hz, $\omega = 2\pi f = 314$ rad·s$^{-1}$.
:::

:::formule Transformateur
$$
\boxed{\frac{U_2}{U_1} = \frac{N_2}{N_1}},
\qquad
\frac{I_2}{I_1} = \frac{N_1}{N_2} \ (\text{idéal}),
\qquad
\eta = \frac{P_2}{P_1} \times 100
$$

Élever la tension ⇒ diminuer l’intensité. Fonctionne en **alternatif** seulement.
:::

:::formule Pertes en ligne
$$
P_{\text{pertes}} = R_{\text{ligne}}\,I^{2},
\qquad
I = \frac{P}{U\cos\varphi}
\Rightarrow
P_{\text{pertes}} = \frac{R\,P^{2}}{U^{2}\cos^{2}\varphi} \propto \frac{1}{U^{2}}
$$

Transport en **haute tension** pour minimiser les pertes.
:::

:::formule Installation domestique
$$
P = U\,I\,\cos\varphi,
\qquad
E = P \times t\ (1\ \text{kWh} = 3{,}6\ \text{MJ})
$$

$$
P_{\text{souscrite}} = U \times I_{\max}
\qquad (230\ \text{V},\ 50\ \text{Hz})
$$
:::

## Méthode express

1. Alternateur : identifier $N$, $B$, $\mathcal{S}$, $\omega$ (via $2\pi f$) → $E_m$, puis efficace $E_m/\sqrt{2}$.
2. Transformateur : $U_1/U_2 = N_1/N_2$ ; trouver les spires ou l’autre tension ; intensités en **sens inverse**.
3. Pertes : $I = P/U$, puis $P_{\text{pertes}} = RI^2$ ; comparer deux modes de transport.
4. Facture : convertir en kWh, $E = Pt$, multiplier par le tarif ; ajouter l’abonnement.
5. Sécurité : relier chaque dispositif à sa fonction (terre, disjoncteur, différentiel).
6. Centrales : calculer $\eta$ et situer la source dans la chaîne énergie primaire → utile ; distinguer renouvelable et fossile.

:::erreur Les erreurs qui coûtent des points
1. Confondre tension maximale et efficace ($/\sqrt{2}$).
2. Appliquer $U_1/U_2 = N_1/N_2$ avec les grandeurs interverties.
3. Oublier $1\ \text{kWh} = 3{,}6$ MJ ou facturer en W.
4. Penser que le transformateur marche en continu.
5. Dire que le différentiel protège les câbles (c’est le disjoncteur).
:::

## Vocabulaire

- **Alternateur** : machine produisant du courant alternatif à partir d’une énergie mécanique.
- **Transformateur** : appareil modifiant la tension alternative ($U_1/U_2 = N_1/N_2$).
- **Haute tension (HT)** : tension élevée pour transporter l’électricité sur longue distance.
- **Pertes Joule** : énergie perdue en chaleur dans les lignes, $RI^2$.
- **Puissance souscrite** : puissance maximale contractée, $U I_{\max}$.
- **kWh** : unité d’énergie facturée ($3{,}6$ MJ).
- **Sécurité** : terre, fusible, disjoncteur, interrupteur différentiel 30 mA.
- **Électrisation** : passage du courant dans le corps ; **électrocution** : électrisation mortelle.
- **Énergie renouvelable** : source qui ne s’épuise pas à l’échelle humaine (soleil, vent, eau).
- **Rendement $\eta$** : rapport entre énergie sortie et énergie entrée.
- **Mix électrique** : partage des sources de production (thermique, solaire, éolien…).
- **Délestage** : coupure programmée quand l’offre ne suit pas la demande.
