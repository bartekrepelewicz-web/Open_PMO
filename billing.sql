create table public.billing_subscriptions (stripe_id text primary key, user_id uuid not null references auth.users on delete cascade, plan text not null check(plan in ('pro','business')), status text not null);
alter table public.billing_subscriptions enable row level security;
revoke all on public.billing_subscriptions from anon, authenticated;
grant select on public.billing_subscriptions to authenticated;
grant select, insert, update on public.billing_subscriptions to service_role;
create policy own_billing on public.billing_subscriptions for select to authenticated using (user_id=auth.uid());
