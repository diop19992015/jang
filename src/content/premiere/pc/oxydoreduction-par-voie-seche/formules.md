## Les nombres d’oxydation

:::formule Règles de calcul (dans l’ordre)
| # | Règle | Application |
| --- | --- | --- |
| 1 | Élément libre | NO = $0$ : $\mathrm{Fe^0}$, $\mathrm{O_2^0}$, $\mathrm{S_8^0}$ |
| 2 | Ion monoatomique | NO = charge : $\mathrm{Cl^-} = -1$, $\mathrm{Na^+} = +1$, $\mathrm{Fe^{2+}} = +2$ |
| 3 | Oxygène en combinaison | NO = $-2$ (peroxydes : $-1$, comme $\mathrm{H_2O_2}$) |
| 4 | Hydrogène en combinaison | NO = $+1$ (hydrométalliques : $-1$, comme $\mathrm{NaH}$) |
| 5 | Fluor en combinaison | NO = $-1$ |
| 6 | Règle résiduelle | **SOMR = charge du composé** |
:::

:::formule Calculs types posés
| Composé | Poser $x$ | Résultat |
| --- | --- | --- |
| $\mathrm{MnO_4^-}$ | $x + 4(-2) = -1$ | Mn $= +7$ |
| $\mathrm{Cr_2O_7^{2-}}$ | $2x + 7(-2) = -2$ | Cr $= +6$ |
| $\mathrm{SO_4^{2-}}$ | $x + 4(-2) = -2$ | S $= +6$ |
| $\mathrm{NH_4^+}$ | $x + 4(+1) = +1$ | N $= -3$ |
| $\mathrm{Fe_2O_3}$ | $2x + 3(-2) = 0$ | Fe $= +3$ |
| $\mathrm{KMnO_4}$ | K $= +1$, O $= -2$ → SOMR 0 | Mn $= +7$ |
| $\mathrm{H_2O_2}$ | $2(+1) + 2x = 0$ | O $= -1$ |
| $\mathrm{C_2H_4}$ | $2x + 4(+1) = 0$ | C $= -2$ |
:::

:::formule Variation du NO = sens du redox
$$
\mathrm{NO} \uparrow \Rightarrow \text{oxydation} \ (\text{perte de } e^-) \qquad \mathrm{NO} \downarrow \Rightarrow \text{réduction} \ (\text{gain de } e^-)
$$

Exemple : $\mathrm{Mn}$ de $+7$ ($\mathrm{MnO_4^-}$) à $+2$ ($\mathrm{Mn^{2+}}$) : **diminution** → réduction (le permanganate est l’oxydant).
:::

:::remarque NO et valence : deux notions différentes
La **valence** est le nombre de liaisons (toujours positive : Fe a valence 2 dans $\mathrm{FeCl_2}$), le **NO** porte un **signe** et suit les règles (Fe $= +2$ dans $\mathrm{FeCl_2}$, mais $= -2$ dans $\mathrm{Fe(CO)_5}$). Pour les métaux en composé ionique, NO = charge de l’ion ; pour le reste, seuls les NO permettent de suivre le redox.
:::

## Métallurgie

:::formule Les trois voies d’extraction
| Voie | Équation-type | Métal | Condition |
| --- | --- | --- | --- |
| Carbone (coke) | $\mathrm{Fe_2O_3 + 3\,CO \rightarrow 2\,Fe + 3\,CO_2}$ | fer, zinc | métal **moins réducteur** que C |
| Hydrogène | $\mathrm{CuO + H_2 \rightarrow Cu + H_2O}$ | cuivre | idem |
| Aluminothermie | $\mathrm{Fe_2O_3 + 2\,Al \rightarrow 2\,Fe + Al_2O_3}$ | Fe, Cr, Ti, Mn | $\mathrm{Al}$ meilleur réducteur, réaction **exothermique** |
| Électrolyse | $\mathrm{2\,Al_2O_3 \rightarrow 4\,Al + 3\,O_2}$ | Al, Na, Mg, Ca | métal **plus réducteur** que le carbone |
:::

:::formule Chaîne complète de l’extraction
$$
\text{Minerai} \rightarrow \text{concentration} \rightarrow \text{réduction} \rightarrow \text{affinage} \rightarrow \text{métal pur}
$$

Ex. du fer : minerai $\rightarrow$ agglomération $\rightarrow$ haut fourneau (réduction au coke) $\rightarrow$ convertisseur (affinage) $\rightarrow$ fonte puis **acier**.
:::

:::remarque Justifier par la réactivité
Le réducteur doit être **meilleur réducteur** que le métal à extraire (cf. $\mathcal{E}^{\circ}$). Le carbone réduit le fer ($\mathcal{E}^{\circ}(\mathrm{Fe^{2+}/Fe}) = -0{,}44\ \mathrm{V}$) mais **pas** l’aluminium ($-1{,}66\ \mathrm{V}$) : il faut alors un réducteur plus fort ($\mathrm{Al}$) ou le **courant** (électrolyse). C’est cette seule logique qui commande le choix — et non le prix ou la modernité.
:::

## Corrosion et protection

:::formule Redox de la rouille
$$
\mathrm{2\,Fe + O_2 + 2\,H_2O \rightarrow 2\,Fe(OH)_2 \xrightarrow{\text{oxydation}} \text{rouille } (\mathrm{Fe_2O_3 \cdot n\,H_2O})}
$$

- Réducteur : $\mathrm{Fe}$ (il passe de 0 à $+3$).
- Oxydants : $\mathrm{O_2}$ (NO $= 0 \rightarrow -2$) et, en milieu acide, $\mathrm{H^+}$.
- **Conditions** : oxygène **et** eau ; le **sel** et les **acides** accélèrent.
:::

:::formule Les protections et leur justification
| Protection | Nature du procédé | Pourquoi ça marche |
| --- | --- | --- |
| Peinture, vernis, graisse | barrière physique | coupe l’accès à $\mathrm{O_2}$ et $\mathrm{H_2O}$ |
| Galvanisation (Zn) | couche sacrificielle | si rayée : le Zn (meilleur réducteur) s’oxyde encore à la place du Fe |
| Anode sacrificielle ($\mathrm{Zn}$, $\mathrm{Mg}$) | protection cathodique | le métal réactif devient l’**anode** et se corrode |
| Inox (Fe-Cr-Ni), laiton | alliage | couche **passive** protectrice |
| Chromage, argenture | dépôt électrolytique | couche de métal noble, inerte |
:::

:::remarque Toute protection est un redox empêché ou détourné
- **Empêcher** : couper $\mathrm{O_2}$ et $\mathrm{H_2O}$ (barrière).
- **Détourner** : laisser un métal **plus réducteur** s’oxyder à la place (anode sacrificielle) : la corroyure devient **voulue**.
- **Changer l’alliage** : rendre la surface **inerte** (passivation de l’aluminium : $\mathrm{Al_2O_3}$ mince et collante).
:::

:::remarque Application au Sénégal
Air marin salé, humidité et chaleur : véhicules, charpentes, clôtures, coques de pirogues, armatures des bâtiments se corrodent vite. Réponses : peinture et zingage des tôles, anodes sacrificielles sur les ouvrages portuaires, alliages résistants, entretien — chaque mesure visant à **supprimer un des facteurs du redox de la rouille**.
:::
