---
titre: Transmission de l’influx nerveux
accroche: Jonctions entre neurones · Transmission synaptique · Facteurs qui influencent la transmission
series: S1, S3
ordre: 37
duree: 30
demo: false
objectifs:
  - Jonctions entre neurones
  - Transmission synaptique
  - Facteurs qui influencent la transmission
---

:::remarque Objectif du chapitre
Ce chapitre aborde la transmission synaptique sous l’angle **quantitatif et expérimental** : interpréter des enregistrements de potentiels postsynaptiques, calculer une latence, localiser l’action d’une substance à partir d’un protocole. Chaque conclusion doit s’appuyer sur une mesure comparée à un témoin.
:::

## Les jonctions entre neurones

Le système nerveux est un réseau : les neurones se transmettent l’information grâce à des **synapses**. Deux grandes catégories de jonctions existent.

:::formule Les deux types de jonctions
| Type | Mécanisme | Exemple | Rapidité |
| --- | --- | --- | --- |
| **Synapse chimique** | neurotransmetteur dans une fente | synapses du cerveau, plaque neuromusculaire | latence $0{,}5$–$2$ ms |
| **Synapse électrique** | canaux reliant directement les deux cellules (gap junction) | myocarde, certains noyaux | quasi instantanée |
:::

:::definition Synapse chimique
Jonction dans laquelle l’influx du neurone **présynaptique** déclenche la libération d’un **neurotransmetteur** qui diffuse dans la **fente synaptique** et agit sur les **récepteurs** de la cellule **postsynaptique**.
:::

:::remarque Pourquoi une fente ?
L’espace permet une étape **chimique** : c’est ce qui rend possible l’intégration (addition d’excitations et d’inhibitions), la modulation par les hormones ou les drogues, et la plasticité synaptique (base de l’apprentissage). Le prix à payer est une latence et une consommation d’énergie.
:::

## La transmission synaptique

### Détail moléculaire

:::methode Les cinq étapes, avec les mesures associées
1. **Arrivée de l’influx** dans le bouton terminal → enregistrement d’un PA présynaptique (mesure A).
2. **Ouverture des canaux $Ca^{2+}$** voltage-dépendants → entrée de calcium (mise en évidence par du $^{45}$Ca radioactif ou des marqueurs fluorescents).
3. **Exocytose** des vésicules → libération du neurotransmetteur dans la fente (dosage dans la fente).
4. **Fixation** sur des **récepteurs-canaux** de la membrane postsynaptique → ouverture de canaux ioniques : entrée de $Na^+$ (dépolarisation, **PPSE**) ou entrée de $Cl^-$ (hyperpolarisation, **PPSI**) → potentiel postsynaptique (mesure B), graduel.
5. **Arrêt** → dégradation par une enzyme (l’acétylcholinestérase coupe l’ACh en choline et acétate, la choline étant recaptée) ou recapture du neurotransmetteur (mesure de la durée de la réponse).
:::

:::formule Potentiel postsynaptique
L’amplitude du potentiel postsynaptique augmente avec la **quantité de neurotransmetteur** libérée et le nombre de **récepteurs** occupés ; elle est donc **graduelle**, contrairement au PA.
- **PPSE** : dépolarisation, rapproche du seuil.
- **PPSI** : hyperpolarisation, éloigne du seuil.
- Plus la fréquence des PA présynaptiques est élevée, plus il y a de neurotransmetteur libéré et plus la sommation est importante : le **codage en fréquence** du PA devient un **codage en concentration** de neurotransmetteur.
:::

:::remarque Le neurone intégrateur
Un neurone reçoit des milliers de synapses, excitatrices et inhibitrices. Il fait la **somme algébrique** des PPSE et des PPSI, au niveau du **cône d’émergence** de l’axone (sommation spatiale et temporelle). Si le seuil y est atteint, un PA naît et part sur l’axone ; sinon, rien n’est transmis.
:::

:::exemple Lire une courbe de latence
Stimulation à $t = 0$ ; PA présynaptique à $0{,}5$ ms ; réponse postsynaptique à $2{,}5$ ms. La **latence synaptique** vaut $2{,}5 - 0{,}5 = 2$ ms. Si on ajoute une seconde synapse en série, la latence augmente d’environ $2$ ms de plus : chaque synapse coûte son temps.
:::

## Les facteurs qui influencent la transmission

:::formule Tableau d’analyse — facteurs et mesures
| Facteur | Comment le mesurer ? | Effet attendu |
| --- | --- | --- |
| Concentration en neurotransmetteur | dosage dans la fente | diminution → réponse diminuée |
| Nombre de récepteurs | fixation d’un radioligand | diminution (myasthénie) → réponse affaiblie |
| Antagoniste (curare) | application + mesure du V post | réponse supprimée malgré PA intact |
| Inhibition de l’enzyme | dosage de l’ACh + durée de réponse | ACh accumulée, réponse prolongée |
| Fréquence de stimulation | variation de $0{,}5$ à $100$ Hz | sommation, amplitude accrue |
| Température / pH / O₂ | milieu contrôlé | perturbation du métabolisme synaptique |
:::

:::methode Analyser un protocole de pharmacologie synaptique
1. Identifier ce qui est mesuré (PA, potentiel postsynaptique, concentration, contraction).
2. Repérer ce qui est modifié (molécule ajoutée, fréquence, température).
3. Comparer à la condition **témoin** (sans molécule).
4. Localiser l’action : entrée de $Ca^{2+}$ ? libération ? récepteur ? enzyme ?
5. Conclure en une phrase : « Le traitement X agit au niveau de …, d’où … ».
:::

:::erreur Les erreurs qui coûtent des points
1. Conclure à un blocage de la conduction alors que le PA présynaptique est toujours présent : le blocage est **synaptique**.
2. Oublier la condition témoin dans l’interprétation.
3. Confondre potentiel d’action (tout ou rien) et potentiel postsynaptique (graduel).
4. Donner l’effet sans le site d’action (« le curare inhibe l’enzyme » est faux : il bloque le récepteur).
5. Négliger l’unité des latences (ms) dans les calculs.
:::

## Ce qu’il faut retenir

- Deux types de jonctions : **chimique** (un peu plus lente, permet l’intégration) et **électrique** (très rapide, synchronisation).
- La transmission chimique suit cinq étapes : influx → $Ca^{2+}$ → exocytose → fixation → réponse, puis arrêt du signal.
- Le potentiel postsynaptique est **graduel** : son amplitude dépend de la quantité de neurotransmetteur et des récepteurs occupés ; le neurone postsynaptique fait la somme des PPSE et des PPSI au cône d’émergence.
- La latence synaptique ($0{,}5$–$2$ ms) s’additionne à chaque passage : base des différences de rapidité entre réflexes et réponses conscientes.
- Toute conclusion expérimentale se fait **par comparaison au témoin** et en localisant le site d’action.
