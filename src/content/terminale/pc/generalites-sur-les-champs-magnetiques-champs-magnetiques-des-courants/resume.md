---
titre: P5. Généralités sur les champs magnétiques – Champs magnétiques des courants
accroche: Vecteur champ magnétique · Champ d’un solénoïde · Champ magnétique terrestre
series: S1, S2, S3, S4, S5, STIDD
ordre: 15
duree: 60
demo: false
statut: publie
objectifs:
  - Vecteur champ magnétique
  - Champ d’un solénoïde
  - Champ magnétique terrestre
partie: Physique — Électromagnétisme
source: https://samacours.com/programmes/terminale/sciences
---

## L’essentiel du chapitre

:::formule Unité et repères
$$
[B] = \text{tesla (T)}, \qquad 1 \ \text{T} = 1 \ \frac{\text{N}}{\text{A·m}}, \qquad \mu_0 = 4\pi \times 10^{-7} \ \text{T·m·A}^{-1}
$$

| Situation | $B$ |
| --- | --- |
| Terre | $\approx 5 \times 10^{-5}$ T |
| Aimant courant | $\approx 5 \times 10^{-3}$ T |
| Laboratoire | 0,1 – 1 T |
:::

:::formule Force magnétique
$$
\vec{F} = q\,\vec{v} \wedge \vec{B}, \qquad F = q\,v\,B\,\sin\theta
$$

- $F = 0$ si $\vec{v} \parallel \vec{B}$ ou $v = 0$ ;
- $F = qvB$ si $\vec{v} \perp \vec{B}$ ;
- $\vec{F} \perp \vec{v}$ : **aucun travail**, seule la direction de $\vec{v}$ change.
:::

:::formule Champs créés par les courants
$$
\text{Fil droit : } B = \frac{\mu_0 I}{2\pi r}
\qquad
\text{Spire (centre) : } B = \frac{\mu_0 I}{2R}
\qquad
\text{Solénoïde : } B = \mu_0\,n\,I, \quad n = \frac{N}{L} \ (\text{m}^{-1})
$$
:::

:::formule Force sur un conducteur
$$
F = B\,I\,L\,\sin\theta
$$
Base des moteurs électriques et des haut-parleurs.
:::

## Méthode express

1. Flécher $\vec{B}$ : lignes du Nord au Sud à l’extérieur, règle de la main droite autour d’un fil.
2. Identifier si l’on doit **calculer une force** ($F = qvB\sin\theta$ ou $F = BIL$) ou **un champ créé** ($\mu_0 I/2\pi r$ ou $\mu_0 nI$).
3. Convertir $n = N/L$ en **spires par mètre** et $L$ en mètres.
4. Donner le sens avec la règle de la main droite (champ d’un courant) ou la règle des trois doigts de la main droite (force : pouce $q\vec{v}$, index $\vec{B}$, majeur $\vec{F}$).
5. Vérifier les unités et l’ordre de grandeur (T).

:::erreur Les erreurs qui coûtent des points
1. Oublier $\sin\theta$ : $F = BIL$ n’est vrai que si le fil est **perpendiculaire** au champ.
2. Exprimer $n$ en spires/cm au lieu de spires/m.
3. Oublier d’inverser le sens de la force pour une charge négative (électron).
4. Croire que le champ magnétique agit sur une charge au repos.
5. Oublier le sens de $\vec{B}$ dans un schéma.
:::

## Vocabulaire

- **Champ magnétique $\vec{B}$** : grandeur vectorielle mesurée en tesla.
- **Lignes de champ** : courbes tangentes à $\vec{B}$, Nord → Sud à l’extérieur.
- **Force de Lorentz** : force subie par une charge en mouvement dans un champ.
- **Solénoïde** : bobine cylindrique ; champ intérieur uniforme.
- **Perméabilité du vide $\mu_0$** : $4\pi \times 10^{-7}$ T·m·A$^{-1}$.
- **Magnétisme terrestre** : champ de la Terre, $\approx 5 \times 10^{-5}$ T.
- **Inclinaison magnétique** : angle entre $\vec{B}$ terrestre et l’horizontale.
- **Déclinaison magnétique** : angle entre le nord magnétique (boussole) et le nord géographique.
- **Face nord d’une bobine** : face par laquelle sortent les lignes de champ ; vu de face, le courant y tourne dans le sens inverse des aiguilles d’une montre.
- **Magnétomètre** : instrument de mesure de $\vec{B}$.
