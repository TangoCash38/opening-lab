-- One purchase confirmation email per website creator learning pack sale.
-- A Stripe retry finds the timestamp already set and does not send again.
-- Play sales leave the column empty.

alter table creator_sales
  add column if not exists confirmation_emailed_at timestamptz;
