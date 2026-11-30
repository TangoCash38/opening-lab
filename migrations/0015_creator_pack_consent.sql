-- Website cooling-off consent on creator learning pack sales, and an
-- append-only log of creator agreement acceptances.
-- Play sales leave the cooling-off columns empty. Bank details stay on Stripe.

alter table creator_sales add column if not exists cooling_off_version text;
alter table creator_sales add column if not exists cooling_off_wording text;
alter table creator_sales add column if not exists cooling_off_accepted_at timestamptz;
alter table creator_sales add column if not exists cooling_off_stripe_accepted boolean;

create table if not exists creator_agreement_acceptances (
  id text primary key,
  user_id text not null,
  pack_id text,
  version text not null,
  accepted_at timestamptz not null default now()
);

create index if not exists creator_agreement_acceptances_user_idx
  on creator_agreement_acceptances (user_id, accepted_at);
