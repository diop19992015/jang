---
titre: Sujet type BAC — Mesures électriques, oscilloscope et loi d’Ohm
difficulte: 3
type: bac
annee: 2023
indices:
  - Avant toute mesure : couper le générateur, ampèremètre en série (sens + → –), voltmètre en dérivation (+ sur +).
  - Sur la caractéristique : prends un point net, convertis les mA en A, puis R = U/I.
  - Oscilloscope : U = divisions × V/div (× 10 si sonde × 10), T = divisions × s/div, f = 1/T.
---

## Énoncé

**Contexte.** Un élève étudie un résistor $R$ branché en série avec un générateur de tension variable et un ampèremètre $A$ ; un voltmètre $V$ mesure la tension aux bornes du résistor.

**Partie A — Mesures et connectique** (3 points)

1. Dessiner (ou décrire précisément) le branchement de l’ampèremètre et du voltmètre dans le circuit. Justifier chacun. (1,5 pts)
2. L’élève estime l’intensité à environ $0{,}9\ \mathrm{A}$. L’ampèremètre dispose des calibres $500\ \mathrm{mA}$, $5\ \mathrm{A}$ et $20\ \mathrm{A}$. Quel calibre doit-il choisir ? Justifier. (1 pt)
3. Il mesure ensuite $I = 350\ \mathrm{mA}$. Convertir cette valeur en ampères. (0,5 pt)

**Partie B — Caractéristique et loi d’Ohm** (4 points)

4. On lui remet la caractéristique $U = f(I)$ du résistor, qui est une **droite passant par l’origine** passant par le point $(I = 0{,}6\ \mathrm{A}; U = 12\ \mathrm{V})$. Calculer la résistance $R$. (1,5 pts)
5. Quelle grandeur physique représente la **pente** de cette droite ? Vérifier numériquement avec un second point $(0{,}25\ \mathrm{A}; 5\ \mathrm{V})$. (1 pt)
6. On augmente le courant jusqu’à $I = 1{,}5\ \mathrm{A}$. Calculer la tension aux bornes du résistor. (1 pt)

**Partie C — Oscilloscope** (3 points)

7. L’élève observe au poste à oscilloscope (sonde réglée sur $\times 10$) une forme d’onde occupant **3 divisions verticales** (créte à crête), la déviation verticale étant réglée à $2\ \mathrm{V/div}$. Calculer la tension crête-créte $U_{CC}$ réelle. (1 pt)
8. La forme occupe **5 divisions horizontales** pour une période, base de temps à $10\ \mathrm{ms/div}$. Calculer la période $T$ puis la fréquence $f$. (1,5 pts)
9. À quel courant alternatif correspond cette fréquence ? (0,5 pt)

**Barème total : 10 points**

## Solution

**1. Branchement des appareils.**

- **Ampèremètre $A$ : en série.** Il est inséré **dans la boucle** entre le générateur et le résistor (ou après) : le courant doit le traverser tout entier pour être mesuré. La borne **+** reçoit le courant entrant (côté pôle + du générateur).
- **Voltmètre $V$ : en dérivation** aux bornes du résistor : ses bornes + et – sont reliées aux deux extrémités du résistor, **sans ouvrir** le circuit principal, la borne + côté pôle positif.

Justification : en série, l’ampèremètre « sent » tout le courant (impédance faible : sinon court-circuit s’il était en dérivation) ; en dérivation, le voltmètre compare les tensions aux bornes du dipôle sans prélever de courant notable (impédance très grande).

**2. Choix du calibre.**

$I = 0{,}9\ \mathrm{A} = 900\ \mathrm{mA} > 500\ \mathrm{mA}$ : le calibre $500\ \mathrm{mA}$ serait **dépassé** (aiguille en butée, risque de destruction). Le calibre **le plus proche mais supérieur** est donc le calibre $5\ \mathrm{A}$ (le $20\ \mathrm{A}$ protégerait aussi mais avec moins de précision).

**3. Conversion.**

$$
I = 350\ \mathrm{mA} = 350 \times 10^{-3}\ \mathrm{A} = 0{,}35\ \mathrm{A}
$$

**4. Résistance du résistor.**

Point lu sur la droite : $I = 0{,}6\ \mathrm{A}$, $U = 12\ \mathrm{V}$.

$$
R = \frac{U}{I} = \frac{12}{0{,}6} = 20\ \Omega
$$

La résistance du résistor est $R = 20\ \Omega$.

**5. Signification de la pente.**

La pente de la droite $U = f(I)$ représente la **résistance** $R$ (loi d’Ohm $U = R \cdot I$ : $R$ est le coefficient de proportionnalité).

Vérification avec le second point $(0{,}25\ \mathrm{A};\ 5\ \mathrm{V})$ :

$$
R = \frac{5}{0{,}25} = 20\ \Omega \quad \checkmark
$$

La même valeur de $R$ sur les deux points confirme que le résistor est **ohmique** ($R$ constant).

**6. Tension à $1{,}5\ \mathrm{A}$.**

$$
U = R \cdot I = 20 \times 1{,}5 = 30\ \mathrm{V}
$$

La tension aux bornes est $30\ \mathrm{V}$. (Cohérent : le point $(1{,}5\ \mathrm{A}; 30\ \mathrm{V})$ appartient bien à la droite de pente 20.)

**7. Tension crête-créte à l’oscilloscope.**

La sonde est en $\times 10$, déviation $2\ \mathrm{V/div}$, forme sur 3 divisions verticales :

$$
U_{CC} = 3 \times 2 \times 10 = 60\ \mathrm{V}
$$

La tension crête-créte réelle vaut $60\ \mathrm{V}$.

**8. Période et fréquence.**

$$
T = 5 \times 10\ \mathrm{ms} = 50\ \mathrm{ms} = 0{,}05\ \mathrm{s}
$$

$$
f = \frac{1}{T} = \frac{1}{0{,}05} = 20\ \mathrm{Hz}
$$

La période est $T = 50\ \mathrm{ms}$ et la fréquence $f = 20\ \mathrm{Hz}$.

**9. Courant correspondant.**

Cette fréquence correspondrait à un courant alternatif de $20\ \mathrm{Hz}$ : deux fois plus lent que le **secteur** (qui, lui, fonctionne à $50\ \mathrm{Hz}$ au Sénégal et dans la plupart des pays, avec $T = 20\ \mathrm{ms}$). Des sources de laboratoire peuvent produire $20\ \mathrm{Hz}$ ; un générateur de son audio produit $20\ \mathrm{Hz}$ à $20\ \mathrm{kHz}$ (audible).

:::methode Ce que le correcteur attend
- Connectique justifiée (« en série pour mesurer tout le courant », « en dérivation pour comparer les tensions ») et **calibre supérieur** à la valeur.
- Conversions **écrites** : mA → A, ms → s.
- La pente **identifiée** comme $R$ et vérifiée sur **les deux** points ($20\ \Omega$ partout).
- Oscilloscope : facteur $\times 10$ de la sonde **appliqué**, puis $f = 1/T$ avec $T$ en secondes.
:::

:::erreur Pièges classiques
1. Oublier le facteur $\times 10$ de la sonde : donner $U_{CC} = 6\ \mathrm{V}$ au lieu de $60\ \mathrm{V}$.
2. Calculer $f$ avec $T = 50$ « ms » non converti : $1/50 = 0{,}02\ \mathrm{Hz}$ (faux).
3. Choisir le calibre $500\ \mathrm{mA}$ pour $0{,}9\ \mathrm{A}$ (dépassement).
4. Inverser la pente ($I/U$) ou oublier mA → A dans $R = U/I$.
:::
