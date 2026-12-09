---
titre: Sujet type BAC — Interférences lumineuses et effet photoélectrique (d'après BAC 2025)
difficulte: 2
type: bac
annee: 2025
indices:
  - Compte le nombre de franges entre les deux ordres mesurés : ici 5 et −3, soit 8.
  - Utilise d'abord δ = ax/D = kλ pour les franges, puis λ = ad/(8D).
  - Pour le photoélectrique, travaille tout en eV : Eph = hc/λ puis W0 = Eph − Ecmax.
---

## Énoncé

**Sujet type BAC — Exercice (4 points).**

**Expérience 1 : fentes de Young**

On éclaire simultanément deux fentes séparées par $a = 0{,}5$ mm par un laser bleu de longueur d'onde $\lambda = 445$ nm. Un écran E est placé à $D = 2{,}5$ m du plan des fentes.

1. Décrire ce que l'on observe sur l'écran dans la zone commune aux deux faisceaux et donner le nom du phénomène physique. — **0,5 pt**
2. Justifier l'aspect de la lumière qui explique ce phénomène. — **0,25 pt**
3. On note $x_k$ l'abscisse du milieu de la frange brillante d'ordre $k$. Établir l'expression de $x_k$ en fonction de $\lambda$, $D$, $a$ et $k$. — **0,5 pt**
4. Calculer l'écart $i$ (interfrange) entre deux franges brillantes consécutives. — **0,5 pt**

**Expérience 2 : effet photoélectrique**

On éclaire la cathode d'une cellule photoélectrique recouverte de **lithium** ($W_0 = 2{,}39$ eV, tableau du BAC 2025) avec ce même laser bleu ($\lambda = 445$ nm).

5. Définir l'effet photoélectrique. — **0,25 pt**
6. Calculer l'énergie $E_{ph}$ du photon en eV, puis l'énergie cinétique maximale $E_{c\max}$ d'un électron émis. — **1 pt**
7. Calculer la vitesse maximale $V_{\max}$ d'un électron émis. — **0,5 pt**

*On donne : $h = 6{,}62\times10^{-34}$ J.s ; $c = 3\times10^8$ m/s ; $e = 1{,}6\times10^{-19}$ C ; $1\ \text{eV} = 1{,}6\times10^{-19}$ J ; $m_e = 9{,}1\times10^{-31}$ kg.*

## Solution

**1. Observations et nom du phénomène.**

On observe sur l'écran des **bandes claires et sombres alternées et équidistantes** (franges). C'est le phénomène d'**interférences lumineuses**.

**2. Aspect de la lumière.**

C'est l'**aspect ondulatoire** de la lumière qui explique ce phénomène : les ondes issues des deux fentes interfèrent (renforcement dans les franges brillantes, éteintement dans les franges sombres).

**3. Abscisse d'une frange brillante.**

La différence de marche vaut $\delta = \dfrac{ax}{D}$. Condition de frange brillante : $\delta = k\lambda$, donc :

$$
\boxed{x_k = \frac{k\lambda D}{a}} \qquad (k \in \mathbb{Z})
$$

**4. Interfrange.**

$$
i = x_{k+1} - x_k = \frac{\lambda D}{a} = \frac{445\times10^{-9} \times 2{,}5}{0{,}5\times10^{-3}}
$$

$$
\boxed{i = 2{,}23\times10^{-3}\ \text{m} = 2{,}23\ \text{mm}}
$$

**5. Définition de l'effet photoélectrique.**

L'effet photoélectrique est **l'émission d'électrons par un métal qui est convenablement éclairé** (définition du corrigé officiel BAC 2025).

**6. Énergie du photon et énergie cinétique maximale.**

$$
E_{ph} = \frac{hc}{\lambda} = \frac{6{,}62\times10^{-34} \times 3\times10^8}{445\times10^{-9}} = 4{,}46\times10^{-19}\ \text{J}
$$

Conversion en eV :

$$
E_{ph} = \frac{4{,}46\times10^{-19}}{1{,}6\times10^{-19}}
$$

$$
\boxed{E_{ph} \approx 2{,}79\ \text{eV}}
$$

Relation de l'effet photoélectrique : $E_{ph} = W_0 + E_{c\max}$ :

$$
E_{c\max} = E_{ph} - W_0 = 2{,}79 - 2{,}39
$$

$$
\boxed{E_{c\max} = 0{,}40\ \text{eV}}
$$

**7. Vitesse maximale de l'électron.**

$$
E_{c\max} = 0{,}40\ \text{eV} = 0{,}40 \times 1{,}6\times10^{-19} = 6{,}4\times10^{-20}\ \text{J}
$$

$$
V_{\max} = \sqrt{\frac{2E_{c\max}}{m_e}} = \sqrt{\frac{2 \times 6{,}4\times10^{-20}}{9{,}1\times10^{-31}}}
$$

$$
\boxed{V_{\max} \approx 3{,}75\times10^{5}\ \text{m/s}}
$$

*L'émission a bien lieu car $E_{ph} = 2{,}79$ eV $> W_0 = 2{,}39$ eV : le lithium est un métal photoémissif adapté à ce laser bleu (tableau du BAC 2025).*
