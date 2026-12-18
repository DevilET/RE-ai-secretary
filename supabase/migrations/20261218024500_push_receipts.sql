alter table public.re_secretary_push_deliveries
 add column if not exists provider_accepted_at timestamptz,
 add column if not exists displayed_at timestamptz,
 add column if not exists receipt_hash text,
 add column if not exists recovery_claimed_at timestamptz,
 add column if not exists recovery_accepted_at timestamptz,
 add column if not exists recovery_failed boolean not null default false;
alter table public.re_secretary_push_subscriptions
 add column if not exists test_receipt_hash text,
 add column if not exists test_requested_at timestamptz,
 add column if not exists test_accepted_at timestamptz,
 add column if not exists test_displayed_at timestamptz;
