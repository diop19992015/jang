---
titre: P14. Réflexion de la lumière
accroche: Réflexion diffuse et spéculaire · Lois de la réflexion · Image dans un miroir plan
series: S1, S2, S3, S4, S5, STIDD
ordre: 24
duree: 50
demo: false
objectifs:
  - Réflexion diffuse et spéculaire
  - Lois de la réflexion
  - Image dans un miroir plan
---

:::remarque À quoi ça sert au BAC ?
La réflexion est un grand classique de l’optique au BAC S : appliquer les deux lois de la réflexion sur un tracé, distinguer réflexion diffuse et spéculaire, construire l’image d’un objet dans un miroir plan. Ces questions rapportent des points rapides et précèdent souvent l’étude de la réfraction : sans elles, impossible de traiter une chaîne complète d’optique géométrique.
:::

## La réflexion de la lumière

:::definition Réflexion
La **réflexion** est le phénomène par lequel un rayon lumineux qui frappe une surface est **renvoyé** dans le même milieu. Le rayon incident et le rayon réfléchi se trouvent dans le même milieu (air, par exemple).
:::

:::definition Vocabulaire du tracé
| Terme | Définition |
| --- | --- |
| **Rayon incident** | rayon qui arrive sur la surface |
| **Rayon réfléchi** | rayon qui quitte la surface après réflexion |
| **Point d’incidence** I | point où le rayon incident frappe la surface |
| **Normale** en I | droite perpendiculaire à la surface en I |
| **Angle d’incidence** $i$ | angle entre le rayon incident et la normale |
| **Angle de réflexion** $r$ | angle entre le rayon réfléchi et la normale |
:::

:::erreur Attention
Les angles se mesurent **toujours par rapport à la normale**, jamais par rapport à la surface. Un angle donné par rapport à la surface doit être complété à $90°$ : $i = 90° - i_{\text{surface}}$.
:::

## Les deux lois de la réflexion

:::formule Lois de la réflexion
1. Le rayon réfléchi est dans le **plan d’incidence** (plan formé par le rayon incident et la normale).
2. L’angle de réflexion est égal à l’angle d’incidence :

$$
r = i
$$

:::

:::methode Tracer un rayon réfléchi
1. Tracer la **normale** en I (perpendiculaire à la surface).
2. Reporter l’angle d’incidence $i$ de l’autre côté de la normale, avec le même module : le rayon réfléchi fait l’angle $r = i$ avec la normale.
3. Vérifier : rayon incident, normale et rayon réfléchi sont dans le **même plan**.
:::

:::exemple Détection de laser
Un rayon laser arrive sur un miroir à $i = 30°$ de la normale. Le rayon réfléchi part à $r = 30°$ de la normale, de l’autre côté. Si l’on éloigne le miroir de $10°$, le rayon réfléchi pivote de $10°$ aussi : tout écart sur l’incident se retrouve sur le réfléchi.
:::

:::piege Le piège de la normale
On lit souvent « le rayon arrive à 30° de la surface » : alors $i = 90° - 30° = 60°$, et $r = 60°$. Confondre la surface et la normale inverse les compléments : c’est l’erreur la plus fréquente.
:::

## Réflexion diffuse et spéculaire

:::formule Les deux types de réflexion
| Type | Surface | Rayons | Exemple |
| --- | --- | --- | --- |
| **Spéculaire** (régulière) | lisse (miroir, eau calme) | parallèles après réflexion | image nette dans un miroir |
| **Diffuse** (irrégulière) | rugueuse (mur, papier) | dans toutes les directions | on voit le mur sous tous les angles |
:::

:::remarque Pourquoi voit-on un mur partout ?
Un mur, même « lisse » à l’échelle macroscopique, présente des irréguliétés microscopiques : chaque point réfléchit dans une direction différente (réflexion diffuse) et renvoie de la lumière dans toutes les directions. C’est ce qui permet de voir un objet **indépendamment de la position de l’œil**.
:::

:::exemple Miroir et mur
Dans un miroir, seuls les rayons réfléchis dans la direction de l’œil forment l’image : elle n’est visible que sous certains angles (réflexion spéculaire). Sur un mur peint, la lumière part dans toutes les directions : le mur est visible de partout (réflexion diffuse).
:::

:::remarque Réflexion totale et miroir
Un miroir est un réflecteur **spéculaire** : le revêtement métallique (argent, aluminium) rend la surface parfaitement lisse à l’échelle des longueurs d’onde. Un miroir « usé » ou dépoli devient diffuse : l’image se brouille.
:::

## L’image dans un miroir plan

:::formule Propriétés de l’image dans un miroir plan
L’image d’un objet dans un miroir plan est :

1. **Virtuelle** : elle n’est pas formée par la convergence des rayons (on ne peut pas la projeter sur un écran) ;
2. **Droite** (même orientation que l’objet) ;
3. De **même taille** que l’objet (même hauteur) ;
4. À la **même distance derrière le miroir** que l’objet devant ($OI = OO'$) ;
5. Symétrique de l’objet par rapport au plan du miroir.
:::

:::methode Construire l’image d’un point
1. tracer le rayon incident qui part de l’objet A et frappe le miroir en I ;
2. réfléchir ce rayon avec $r = i$ (vers l’œil) ;
3. **prolonger le rayon réfléchi derrière le miroir** (trait discontinu) : l’intersection avec la normale en I donne l’image A′ ;
4. ou plus simple : tracer la perpendiculaire au miroir passant par A, et prendre A′ symétrique de A ($AI = IA′$).
:::

:::exemple Se voir dans un miroir
Un élève se trouve à $d_o = 1{,}5\ \mathrm{m}$ devant un miroir plan : son image est à $1{,}5\ \mathrm{m}$ **derrière** le miroir. La distance entre l’élève et son image vaut $3\ \mathrm{m}$. S’il s’approche à $1\ \mathrm{m}$, son image est à $1\ \mathrm{m}$ derrière : elle se rapproche aussi.
:::

:::erreur Les erreurs qui coûtent des points
1. Oublier de **prolonger derrière le miroir** (trait discontinu) : l’image n’est alors pas construite.
2. Dire que l’image est réelle : elle est **virtuelle** (derrière le miroir, les rayons ne s’y croisent pas vraiment).
3. Changer la taille de l’image : dans un miroir plan, elle est **toujours de même taille**.
4. Confondre distance objet–miroir et distance objet–image (elle est le double).
:::

:::piege Droite mais inversée ?
L’image dans un miroir plan est **droite** (elle ne bascule pas) mais elle paraît « inversée » de gauche à droite : c’est un effet de symétrie (notre image lève la main droite, nous lèverons la main gauche vue par l’image). Il faut écrire « image droite » et « symétrique », pas « image renversée » (celle de la chambre noire est renversée, pas celle du miroir).
:::

## Ce qu’il faut retenir

- **Réflexion** : le rayon est renvoyé dans le même milieu ; angles mesurés par rapport à la **normale**.
- **Deux lois** : rayons incident, normale et réfléchi dans le même plan ; $r = i$.
- **Spéculaire** : surface lisse, rayons parallèles, image nette (miroir) ; **diffuse** : surface rugueuse, lumière dans toutes les directions (mur).
- **Image dans un miroir plan** : virtuelle, droite, même taille, à égale distance derrière le miroir (symétrique).
- Construire l’image : rayon réfléchi + prolongement derrière le miroir, ou symétrie.
- Attention aux angles donnés par rapport à la **surface** : complément à $90°$.
