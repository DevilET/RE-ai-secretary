alter table public.re_secretary_push_deliveries
 add column if not exists provider_status integer,
 add column if not exists provider_request_id text,
 add column if not exists clicked_at timestamptz;
alter table public.re_secretary_push_subscriptions
 add column if not exists test_provider_status integer,
 add column if not exists test_provider_request_id text,
 add column if not exists test_clicked_at timestamptz;
