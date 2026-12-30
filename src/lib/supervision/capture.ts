import { paydunyaKeys, paymentProviderId } from "@/lib/billing/provider";
import { getStore } from "@/lib/server/store";
import {
  instantaneVide,
  type EvenementFil,
  type Instantane,
  type SerieJour,
} from "@/lib/supervision/donnees";
import { evaluer, type Alerte, type Service } from "@/lib/supervision/etat";
import { FENETRE_PRESENCE_S, seuilsDepuisEnv } from "@/lib/suivi/indicateurs";

/** Tout ce que l'espace administrateur reçoit à chaque tick du flux. */
export interface Capture {
  horodatage: string;
  instantane: Instantane;
  services: Service[];
  alertes: Alerte[];
  fil: EvenementFil[];
}

function configures(env: NodeJS.ProcessEnv = process.env) {
  const ia = (env.AI_PROVIDER ?? "").toLowerCase() === "gemini";
  return {
    geminiConfigure: ia && Boolean(env.GEMINI_API_KEY?.trim()),
    deepseekConfigure:
      ia &&
      (env.AI_PROVIDER_TEXTE ?? "").toLowerCase() === "deepseek" &&
      Boolean(env.DEEPSEEK_API_KEY?.trim()),
  };
}

/**
 * Latences récentes de la base (ce processus). Une mesure isolée varie
 * beaucoup avec le réseau (pics ×2) : l'état « lent » se juge sur la médiane
 * des dernières captures, pas sur un pic.
 */
const LATENCES_GARDEES = 5;
const latencesRecentes: number[] = [];

export function latenceLissee(mesure: number): number {
  latencesRecentes.push(mesure);
  if (latencesRecentes.length > LATENCES_GARDEES) latencesRecentes.shift();
  const triees = [...latencesRecentes].sort((a, b) => a - b);
  return triees[Math.floor(triees.length / 2)];
}

export async function capturer(limiteFil = 25): Promise<Capture> {
  const store = getStore();
  const debut = Date.now();
  // Les deux lectures partent ensemble : un seul aller-retour réseau d'attente.
  const [lecture, fil] = await Promise.all([
    store
      .supervisionInstantane(FENETRE_PRESENCE_S)
      .then((valeur) => ({ ok: true as const, valeur, ms: Date.now() - debut }))
      .catch(() => ({ ok: false as const })),
    store.supervisionFil(limiteFil).catch((): EvenementFil[] => []),
  ]);
  const ok = lecture.ok;
  const instantane: Instantane = lecture.ok ? lecture.valeur : instantaneVide();
  const latenceMs = lecture.ok ? latenceLissee(lecture.ms) : null;

  const { services, alertes } = evaluer(instantane, {
    base: { ok, latenceMs, memoire: store.kind === "memory" },
    ...configures(),
    paiement: paymentProviderId(),
    paiementTest: paymentProviderId() === "paydunya" && paydunyaKeys()?.mode !== "live",
    geminiParMinute: seuilsDepuisEnv().geminiParMinute,
  });

  return { horodatage: new Date().toISOString(), instantane, services, alertes, fil };
}

export async function capturerSeries(jours = 30): Promise<SerieJour[]> {
  return getStore()
    .supervisionSeries(jours)
    .catch(() => []);
}
