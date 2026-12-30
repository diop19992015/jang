-- Avis des élèves et réponses de l'administrateur (page /avis, /admin/avis).
-- À exécuter une fois dans Supabase ; peut être rejoué sans risque.
-- Lecture et écriture par le serveur seulement (service_role) : aucune règle
-- RLS n'ouvre la table aux navigateurs. Supprimer un compte supprime ses avis.
create table if not exists public.avis (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles (id) on delete cascade,
  type text not null check (type in ('ajout', 'amelioration', 'erreur', 'autre')),
  message text not null check (char_length(message) between 1 and 1000),
  -- Chapitre concerné (« /chapitre/… »), quand l'élève signale une erreur.
  page text check (char_length(page) <= 200),
  cree_le timestamptz not null default now(),
  reponse text check (char_length(reponse) between 1 and 1000),
  repondu_le timestamptz,
  lue_le timestamptz
);
create index if not exists avis_user_idx on public.avis (user_id, cree_le desc);
create index if not exists avis_cree_idx on public.avis (cree_le desc);
create index if not exists avis_sans_reponse_idx on public.avis (cree_le desc) where reponse is null;

alter table public.avis enable row level security;
revoke all on table public.avis from anon, authenticated;
grant select, insert, update on table public.avis to service_role;
