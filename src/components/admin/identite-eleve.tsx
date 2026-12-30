import type { Parcours } from "@/lib/account/parcours";
import type { Eleve } from "@/lib/admin/eleves";
import { fr } from "@/lib/i18n/fr";
import { NIVEAU_LABELS, SERIE_LABELS } from "@/lib/types";

const t = fr.admin.eleves;

export function nomClasse({ niveau, serie }: Parcours): string {
  return serie ? `${NIVEAU_LABELS[niveau]} · Série ${SERIE_LABELS[serie]}` : NIVEAU_LABELS[niveau];
}

const DATE = new Intl.DateTimeFormat("fr-FR", { dateStyle: "long", timeZone: "Africa/Dakar" });

export function nomEleve(eleve: Eleve): string {
  return eleve.nom || eleve.prenom || t.sansNom;
}

/** Ce qui distingue deux élèves du même nom. */
export function IdentiteEleve({ eleve }: { eleve: Eleve }) {
  const date = (iso: string | null) => (iso ? DATE.format(new Date(iso)) : t.aucun);
  const lignes = [
    [t.numero, eleve.numero],
    [t.email, eleve.email || t.aucun],
    [t.prenomApp, eleve.prenom || t.aucun],
    [t.connexion, eleve.connexion],
    [t.inscrit, date(eleve.inscritLe)],
    [t.vu, date(eleve.vuLe)],
    [t.premium, date(eleve.premiumJusquAu)],
  ];
  return (
    <dl className="mt-2 grid gap-x-4 gap-y-1.5 text-[0.8rem] sm:grid-cols-2">
      {lignes.map(([libelle, valeur]) => (
        <div key={libelle}>
          <dt className="text-[0.7rem] text-ink-muted">{libelle}</dt>
          <dd className={`break-all text-ink ${libelle === t.numero ? "font-mono tracking-wider" : ""}`}>
            {valeur}
          </dd>
        </div>
      ))}
    </dl>
  );
}
