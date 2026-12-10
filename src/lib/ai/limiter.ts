/**
 * Utilitaires de période pour le quota IA.
 *
 * Le quota lui-même est en base (`consume_ai_quota`, voir src/lib/ai/quota.ts
 * et supabase/schema.sql) : l'ancien compteur en mémoire était remis à zéro
 * à chaque démarrage d'instance et contournable en effaçant le cookie.
 */

/** Jour UTC au format AAAA-MM-JJ. */
export function dayKey(date: Date): string {
  return date.toISOString().slice(0, 10);
}
