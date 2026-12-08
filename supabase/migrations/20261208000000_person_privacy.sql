-- VanshVriksh: per-person privacy (public / invite / private).
-- Replaces the boolean persons.is_public from the visibility migration.
-- Rule: everyone starts public — existing members are public, and new
-- members default to public. The old is_public distinction is dropped,
-- not carried over: anyone hidden with the old "Visible to public
-- viewers" checkbox becomes public again, and can be flipped back to
-- invite-only per person afterwards (card toggle or edit form).
-- Tiers:
--   'public'  -> visible to anyone who can view the tree
--   'invite'  -> members only; hidden from public viewers
--   'private' -> tree owner only; hidden from other members and public
--   viewers. Mirrors the tree visibility ladder (public / invite / private).
--
-- Apply AFTER 20261028000000_admin_and_visibility.sql (5th migration).
-- Safe to re-run: the column drop runs only while is_public still
-- exists, and every policy is dropped before it is recreated.
-- ORDER MATTERS: the old public policies reference is_public, so they
-- must be dropped BEFORE the column can be dropped (Postgres refuses
-- to drop a column other objects depend on, SQLSTATE 2BP01).
--
-- Enforcement notes:
-- - The member select policy hides private persons from non-owners, so
--   a member's tree simply never contains them (same mechanism public
--   viewers already had for non-public persons — the layout already
--   tolerates a referenced person being absent).
-- - Spouse links touching a private person are likewise hidden from
--   non-owners, so a visible card is never paired with someone who
--   isn't there.
-- - Who may CHANGE privacy is an app rule, not an RLS one: the
--   updatePersonPrivacy server action is owner-only, like tree
--   visibility. Editors keep editing details; they just can't flip
--   someone to private and lose sight of them (and the undo).

alter table public.persons
  add column if not exists privacy text not null default 'public'
  check (privacy in ('public', 'invite', 'private'));

-- Drop the old public policies FIRST: they reference is_public, and
-- the column cannot be dropped while they exist.
drop policy if exists persons_select_public on public.persons;
drop policy if exists spouses_select_public on public.spouses;

-- Everyone starts public: the column default covers all existing
-- rows, so there is no backfill from is_public — the old distinction
-- is dropped, not carried over. The column itself is then removed.
do $$
begin
  if exists (
    select 1 from information_schema.columns
    where table_schema = 'public'
      and table_name = 'persons'
      and column_name = 'is_public'
  ) then
    alter table public.persons drop column is_public;
  end if;
end $$;

-- Members: everyone sees public + invite persons; only the owner sees
-- private ones.
drop policy if exists persons_select_member on public.persons;
create policy persons_select_member on public.persons
  for select using (
    public.is_tree_member(tree_id)
    and (privacy <> 'private' or public.tree_role(tree_id) = 'owner')
  );

-- Public viewers (no membership): only public persons of a public tree.
create policy persons_select_public on public.persons
  for select using (
    privacy = 'public'
    and exists (
      select 1 from public.trees t
      where t.id = tree_id and t.visibility = 'public'
    )
  );

-- Members: a spouse link shows unless one side is private (owners see
-- everything).
drop policy if exists spouses_select_member on public.spouses;
create policy spouses_select_member on public.spouses
  for select using (
    public.is_tree_member(tree_id)
    and (
      public.tree_role(tree_id) = 'owner'
      or (
        not exists (
          select 1 from public.persons pa
          where pa.id = person_a and pa.privacy = 'private'
        )
        and not exists (
          select 1 from public.persons pb
          where pb.id = person_b and pb.privacy = 'private'
        )
      )
    )
  );

-- Public viewers: a spouse link shows only when both people are public.
create policy spouses_select_public on public.spouses
  for select using (
    exists (
      select 1 from public.trees t
      where t.id = spouses.tree_id and t.visibility = 'public'
    )
    and exists (
      select 1 from public.persons pa
      where pa.id = spouses.person_a and pa.privacy = 'public'
    )
    and exists (
      select 1 from public.persons pb
      where pb.id = spouses.person_b and pb.privacy = 'public'
    )
  );
