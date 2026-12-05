---
titre: Le rôle de l’investissement dans le développement
accroche: Multiplicateur d’investissement · Accélérateur
series: L, S1, S2, S3, S4, S5
ordre: 20
duree: 20
demo: false
statut: publie
objectifs:
  - Multiplicateur d’investissement
  - Accélérateur
partie: Chapitre 3 — L’investissement
source: https://samacours.com/programmes/premiere/economie
---

:::remarque À quoi ça sert au BAC ?
Ce chapitre donne les **deux mécanismes clés** de la macroéconomie de l’investissement : le **multiplicateur** (un investissement crée plus de richesse qu’il ne coûte) et l’**accélérateur** (la croissance déclenche un investissement en cascade). Le BAC les demande en **calcul** ($k = 1/(1-pmc)$) et en **analyse** (« Expliquez pourquoi l’investissement fait croître le PIB »). Ce sont des points méthodiques, faciles à décrocher.
:::

## Le multiplicateur d’investissement

:::definition Multiplicateur d’investissement
Le **multiplicateur d’investissement** mesure l’augmentation totale de revenu générée par une **unité d’investissement** initial : l’investissement initial déclenche des **cycles de dépenses** qui finissent par produire davantage que la dépense de départ.
:::

:::formule Formule du multiplicateur (Keynes)
$$
k = \frac{1}{1 - pmc} = \frac{1}{pms}
$$

$pmc$ : propension marginale à consommer ; $pms$ : propension marginale à épargner ($pmc + pms = 1$).
:::

:::formule Effet sur le revenu
$$
\Delta Y = k \times \Delta I
$$
:::

:::exemple Un chantier qui fait vivre un village
Le gouvernement investit **100 millions** dans une route rurale ($\Delta I = 100$). Avec une $pmc = 0{,}8$ :
$$
k = \frac{1}{1 - 0{,}8} = \frac{1}{0{,}2} = \mathbf{5}
$$
$$
\Delta Y = 5 \times 100 = \mathbf{500 \ millions}
$$
Les 100 millions payés aux ouvriers sont **consommés à 80 %** (80 M chez les commerçants de la région), qui à leur tour en réinvestissent 80 % (64 M), et ainsi de suite :
$$
100 + 80 + 64 + 51{,}2 + \dots = \frac{100}{1 - 0{,}8} = 500 \ \text{millions}
$$
Le PIB a donc cru de **500 millions** grâce à **100 millions** d’investissement : le multiplicateur est de **5**.
:::

:::remarque Pourquoi ça multiplie-t-il ?
1. L’investissement verse un revenu (salaires, fournisseurs).
2. Ce revenu est **en partie consommé** (pmc), ce qui crée du revenu chez d’autres.
3. Le cycle se **répète** : chaque dépense devient le revenu de quelqu’un.
4. L’épargne et les **importations** « sortent » une partie du circuit : d’où un $k$ fini.
:::

:::formule La série complète
$$
\Delta Y = \Delta I \times (1 + pmc + pmc^2 + pmc^3 + \dots) = \Delta I \times \frac{1}{1 - pmc}
$$
:::

:::erreur Attention
- Plus la **pmc est élevée**, plus le multiplicateur est **fort** (ménages modestes : $k$ grand).
- L’effet est **amorti** par l’**épargne**, les **importations** et la **fiscalité** : dans une économie **ouverte**, $k$ réel < $k$ théorique.
- Ne pas confondre : le multiplicateur vient de la **demande** (dépenses → revenu) ; l’accélérateur vient du **capital**.
:::

## L’accélérateur

:::definition Accélérateur
L’**accélérateur** traduit le fait que c’est la **croissance de la production** qui déclenche l’investissement : pour produire davantage, il faut plus de capital ; plus la production **accélère**, plus l’investissement est **important**.
:::

:::formule Principe de l’accélérateur
$$
I_t = v \times \Delta Y_t
$$

$v$ : **rapport capital-production** (coefficient d’accélération) ; $\Delta Y_t$ : variation de la production.
:::

:::formule Relations de base
$$
K = v \times Y \qquad ; \qquad I = \Delta K = v \times \Delta Y
$$

Si une entreprise veut produire **plus**, elle investit proportionnellement à ce **surcroît** — pas à son niveau de production.
:::

:::exemple Une usine de sucre
Une usine a un rapport capital-production $v = 3$ (3 francs de capital pour 1 franc de production annuelle).
- Sa production augmente de **50 millions** → elle doit ajouter $3 \times 50 = \mathbf{150 \ millions}$ de capital → investissement de 150 millions.
- Si la production **ne bouge plus**, l’investissement tombe à **zéro** (sauf remplacement) : c’est l’effet brutal de l’accélérateur.
:::

:::remarque L’asymétrie de l’accélérateur
$$
Y \uparrow \uparrow \Rightarrow I \uparrow \uparrow \qquad \text{mais} \qquad Y \text{ stable} \Rightarrow I \approx 0 \qquad Y \downarrow \Rightarrow I \ \text{très faible}
$$
L’accélérateur **amplifie les fluctuations** : la croissance entraîne un boom d’investissement, mais le simple **ralentissement** de la croissance suffit à faire **effondrer** l’investissement — même si la production ne baisse pas encore. C’est une cause majeure de **cycles économiques**.
:::

:::piege Le piège classique
- Le **multiplicateur** : $\Delta I \rightarrow \Delta Y$ (l’investissement crée du revenu) — sens **investissement → production**.
- L’**accélérateur** : $\Delta Y \rightarrow \Delta I$ (la croissance crée de l’investissement) — sens **production → investissement**.
Ils fonctionnent **en boucle** : c’est le modèle **multiplicateur-accélérateur** qui explique l’alternance expansion/récession.
:::

## L’investissement et le développement

:::formule Les effets de l’investissement
| Canal | Mécanisme | Exemple (Sénégal) |
| --- | --- | --- |
| **Capital productif** | machines + usines → production ↑ | nouveau terminal du port |
| **Productivité** | technologie, formation → rendement ↑ | digitalisation, R&D |
| **Emploi** | chantiers et unités → créations de postes | infrastructures PSE |
| **Infrastructures** | routes, énergie, eau → coûts ↓ pour tous | centrales solaires |
| **Multiplicateur** | revenus → consommation → re-production | salaires des chantiers |
| **Exportations** | capacité → devises ↑ | transformés locaux |
:::

:::remarque Investissement et dépendance
Un pays qui **n’investit pas** voit son capital s’user (investissement net ≤ 0) : production en baisse, chômage, importations accrues. À l’inverse, un investissement **productif et diversifié** (agriculture, industrie, énergie, formation) nourrit une croissance **durable** — c’est le cœur du **Plan Sénégal Émergent** : infrastructures, agriculture modernisée, transformation locale, capital humain.
:::

:::erreur Attention
L’investissement ne garantit pas à lui seul le développement : il faut un investissement **efficient** (EMC élevée), **diversifié** et **durable** (respect de l’environnement). Un pays peut beaucoup investir sans se développer si les projets sont mal choisis.
:::

## Le modèle multiplicateur-accélérateur

:::formule La boucle
$$
I \uparrow \xrightarrow{multiplicateur} Y \uparrow \xrightarrow{accélérateur} I \uparrow \uparrow \xrightarrow{} Y \uparrow \uparrow \dots
$$

L’investissement fait croître la production (multiplicateur), cette croissance exige plus de capital (accélérateur), ce qui déclenche un nouvel investissement… jusqu’à ce que l’**épargne** et les **importations** absorbent l’effet.
:::

:::methode Question type : « Montrez que l’investissement fait croître le PIB »
1. **Définir** l’investissement (création de capital).
2. Expliquer le **multiplicateur** avec la formule et un **exemple chiffré**.
3. Expliquer l’**accélérateur** : la croissance appelle plus de capital.
4. Citer les **canaux** : emploi, productivité, infrastructures, exportations.
5. Nuancer : tout dépend de l’**efficacité** (EMC) et du **financement** (épargne).
:::

## Ce qu’il faut retenir

- Multiplicateur : $k = 1/(1-pmc) = 1/pms$ et $\Delta Y = k \times \Delta I$.
- Une pmc **élevée** → un $k$ **fort** ; l’épargne et les importations **amortissent** l’effet.
- Accélérateur : $I = v \times \Delta Y$ : c’est la **variation** de production qui déclenche l’investissement.
- L’accélérateur **amplifie les cycles** : $Y$ stable → $I$ s’effondre.
- Sens : multiplicateur $I \rightarrow Y$ ; accélérateur $Y \rightarrow I$. Ensemble : boucle d’expansion (ou de récession).
- L’investissement = développement, à condition d’être **efficient, diversifié et durable**.
