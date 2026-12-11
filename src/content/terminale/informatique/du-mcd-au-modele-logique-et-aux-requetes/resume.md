---
titre: Du MCD au modèle logique et aux requêtes
accroche: Règles de passage au modèle logique relationnel, clés primaires et étrangères, et premières requêtes SQL.
series: STEG
ordre: 2
duree: 50
coefficient: 2
demo: false
statut: publie
partie: Analyse informatique
source: https://officedubac.sn/wp-content/uploads/2025/10/Informatique-R-2025.pdf
objectifs:
  - Appliquer les règles de passage du MCD au MLD
  - Distinguer clé primaire et clé étrangère
  - Écrire des requêtes SQL simples de sélection
prerequis:
  - Le modèle conceptuel des données (MCD)
---

## L’essentiel du chapitre

- Entité → relation ; identifiant → **clé primaire** (soulignée).
- Association **hiérarchique** → **clé étrangère** (#) dans la relation côté 1,1.
- Association **n — n** → nouvelle relation, clé primaire **composée** des clés reliées + propriétés portées.
- **SQL** : `SELECT … FROM … WHERE … ORDER BY …` ; jointure par égalité clé étrangère = clé primaire ; `COUNT`, `GROUP BY`.
