---
titre: Phénomènes électriques en rapport avec l’influx nerveux
accroche: Potentiel de repos · Potentiel d’action · Loi du tout ou rien et loi de recrutement
series: S2, S4, S5, S1, S3
ordre: 5
duree: 40
demo: false
objectifs:
  - Potentiel de repos
  - Potentiel d’action
  - Loi du tout ou rien et loi de recrutement
---

:::remarque Objectif du chapitre
C’est le cœur de l’étude de l’influx nerveux : il faut savoir lire un enregistrement du potentiel de repos et du potentiel d’action, expliquer le rôle des ions, des canaux et de la pompe $Na^+/K^+$, et distinguer la loi du tout ou rien (une fibre) de la loi de recrutement (un nerf). Un schéma annoté (seuil, dépolarisation, repolarisation) accompagné d’une phrase juste sur les ions est indispensable.
:::

## Enregistrer l’activité électrique d’une fibre

On utilise un **oscilloscope** (ou un ordinateur relié à une interface d’acquisition) : un **stimulateur** excite la fibre, deux **électrodes réceptrices** captent la différence de potentiel, qui s’affiche en fonction du temps.

- Si une électrode est **implantée dans la fibre** (microélectrode) et l’autre à la surface, on mesure le **potentiel de membrane** : c’est ainsi qu’on observe le potentiel de repos et le potentiel d’action.
- Si les deux électrodes sont **à la surface**, on ne voit rien au repos (les deux points sont au même potentiel) ; le passage de l’influx sous chaque électrode donne une déflexion **diphasique**.

Les premiers enregistrements ont été faits sur l’**axone géant de calmar** (près de $1$ mm de diamètre), où l’on peut enfoncer une électrode.

## Le potentiel de repos

:::definition Potentiel de repos
Le **potentiel de repos** est la différence de potentiel (d.d.p.) existant entre l’intérieur et l’extérieur d’un neurone au repos, mesurée entre une électrode intracellulaire et une électrode extérieure. Il est de l’ordre de $-70$ mV : l’intérieur est **négatif** par rapport à l’extérieur.
:::

### Origine du potentiel de repos

Trois phénomènes expliquent cette polarisation :

1. **La membrane est sélectivement perméable** : au repos, elle laisse surtout passer les $K^+$.
2. **La répartition inégale des ions** : les anions protéiques ($A^-$) sont piégés à l’intérieur, les $K^+$ sont plus concentrés à l’intérieur, les $Na^+$ plus concentrés à l’extérieur.
3. **La pompe sodium-potassium** ($Na^+/K^+$-ATPase) : en consommant de l’ATP, elle rejette $3$ $Na^+$ et fait entrer $2$ $K^+$, contre leurs gradients ; elle compense les fuites permanentes et maintient ainsi les différences de concentration.

:::formule Les ions au repos
$$
\text{intérieur} : K^+ \text{fort}, A^- \quad ; \quad \text{extérieur} : Na^+ \text{fort}, Cl^-
$$
$$
V_{\text{repos}} \approx -70 \ \mathrm{mV}
$$
:::

:::remarque Pourquoi négatif à l’intérieur ?
Les $K^+$, très concentrés à l’intérieur, sortent par des canaux de fuite toujours ouverts. Chaque $K^+$ qui sort emporte une charge positive, alors que les gros anions protéiques, eux, ne peuvent pas quitter la cellule : l’intérieur devient négatif. Cette négativité finit par retenir les $K^+$ : un équilibre s’établit vers $-70$ mV. Les quelques $Na^+$ qui entrent rendent ce potentiel un peu moins négatif que si seuls les $K^+$ bougeaient.
:::

## Le potentiel d’action

:::definition Potentiel d’action
Le **potentiel d’action (PA)** est une inversion brève (environ $1$ à $2$ ms) et transitoire du potentiel de membrane, qui se propage le long de l’axone : c’est l’**influx nerveux**. Il est dû à l’ouverture de **canaux voltage-dépendants**, qui s’ouvrent quand la membrane est suffisamment dépolarisée.
:::

### Les trois phases d’un potentiel d’action

| Phase | Variation de perméabilité | Conséquence | Potentiel |
| --- | --- | --- | --- |
| **Dépolarisation** | ouverture massive des canaux $Na^+$ voltage-dépendants | entrée de $Na^+$, l’intérieur devient positif | $-70$ mV $\to$ $+30$ mV |
| **Repolarisation** | fermeture (inactivation) des canaux $Na^+$, ouverture des canaux $K^+$ voltage-dépendants | sortie de $K^+$, retour du négatif | $+30$ mV $\to$ $-70$ mV |
| **Hyperpolarisation** | les canaux $K^+$ se ferment lentement | sortie de $K^+$ un peu excessive | vers $-80$ mV, puis retour à $-70$ mV |

:::formule Phénomène essentiel
$$
Na^+ \text{ entre} \Rightarrow \text{dépolarisation} \quad ; \quad K^+ \text{ sort} \Rightarrow \text{repolarisation}
$$
Les quantités d’ions échangées pendant un PA sont infimes : les concentrations ne changent presque pas. La pompe $Na^+/K^+$, qui fonctionne **en permanence**, maintient les gradients et permet des milliers de PA successifs.
:::

:::exemple Décrire un enregistrement
Sur l’enregistrement : ligne plate à $-70$ mV (repos) ; si le stimulus dépolarise la membrane jusqu’au **seuil** (vers $-55$ mV), montée brutale à $+30$ mV (dépolarisation par le $Na^+$) ; redescente jusque sous $-70$ mV (repolarisation par le $K^+$) ; retour progressif à la ligne de base. Si le stimulus est trop faible (infraliminaire), on ne voit qu’une petite bosse locale qui s’efface, sans PA.
:::

## Loi du tout ou rien et loi de recrutement

:::formule Loi du tout ou rien
Pour **une fibre** isolée : une fois le **seuil atteint**, le potentiel d’action est toujours de **même amplitude** : il ne dépend ni de l’intensité du stimulus, ni de la distance parcourue. Sous le seuil : pas de PA.
:::

:::formule Loi de recrutement
Sur un **nerf** (ou un muscle) contenant de nombreuses fibres aux **seuils différents** : plus l’intensité est grande, plus **de fibres** (ou d’unités motrices) répondent, donc la réponse globale, appelée **potentiel global**, est plus forte — jusqu’à un plateau quand toutes répondent.
:::

:::erreur Attention
Ne confondez pas les deux lois :
- **tout ou rien** : pour **une fibre** donnée, amplitude constante ;
- **recrutement** : pour l’**ensemble** des fibres, réponse graduée.
C’est pourquoi, dans un muscle, la contraction augmente avec l’intensité alors que chaque fibre répond toujours au maximum.
:::

## Période réfractaire et codage du message

:::formule Période réfractaire
Juste après un PA, la fibre est **inexcitable** pendant environ $1$ ms (période réfractaire **absolue** : les canaux $Na^+$ sont inactivés), puis excitable seulement par un stimulus plus fort (période réfractaire **relative**). Conséquences : les PA restent séparés et ne peuvent pas dépasser une fréquence maximale (quelques centaines par seconde) ; l’influx ne repart pas en arrière.
:::

:::formule Codage en fréquence
L’amplitude des PA étant constante, l’intensité d’une stimulation est codée par la **fréquence** des PA : un stimulus plus intense (ou plus long) déclenche des PA plus rapprochés.
:::

## Propagation et vitesse de conduction

Le PA se propage de **proche en proche** : la zone dépolarisée crée des **courants locaux** qui dépolarisent la zone voisine jusqu’au seuil. L’amplitude ne s’atténue pas : l’influx est **régénéré** à chaque point. La zone qui vient d’être active est réfractaire, d’où une propagation dans un seul sens.

:::formule Deux modes de conduction
| Fibre | Conduction | Vitesse |
| --- | --- | --- |
| **Amyélinisée** | continue, de proche en proche | faible : $0{,}5$ à $2$ m/s |
| **Myélinisée** | **saltatoire** : le PA « saute » d’un **nœud de Ranvier** à l’autre, car la myéline est isolante | rapide : jusqu’à $100$ m/s et plus |
:::

La vitesse augmente avec le **diamètre** de la fibre et avec la présence de **myéline**. Dans la **sclérose en plaques**, la destruction de la myéline ralentit ou bloque la conduction.

## Ce qu’il faut retenir

- **Enregistrement** : oscilloscope, une électrode dans la fibre et une à l’extérieur.
- **Potentiel de repos** : $\approx -70$ mV, intérieur négatif, dû à la sortie des $K^+$ par les canaux de fuite, aux anions piégés et à la pompe $Na^+/K^+$ qui entretient les gradients.
- **Potentiel d’action** = influx nerveux : dépolarisation ($Na^+$ entre), repolarisation ($K^+$ sort), brève hyperpolarisation, retour au repos.
- **Seuil** : sans dépassement, pas de PA.
- **Tout ou rien** : amplitude constante au-delà du seuil (à l’échelle d’une fibre).
- **Recrutement** : la réponse globale augmente avec l’intensité (à l’échelle du muscle ou du nerf).
- **Période réfractaire** : les PA restent séparés ; l’intensité est codée par leur **fréquence**.
- Le PA se propage sans atténuation : de proche en proche sur une fibre amyélinisée, de façon **saltatoire** (plus rapide) sur une fibre myélinisée.
