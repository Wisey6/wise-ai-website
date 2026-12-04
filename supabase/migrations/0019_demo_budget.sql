-- Daily cap for the public website's live assistant demo.
-- The site calls demo_take() once per visitor message; it counts the message
-- and says whether today's cap still has room. No rows are readable from outside.
create table if not exists public.demo_usage (
  day date primary key,
  used integer not null default 0
);
alter table public.demo_usage enable row level security;

create or replace function public.demo_take(p_limit integer default 300)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_used integer;
begin
  insert into public.demo_usage (day, used)
  values ((now() at time zone 'Australia/Brisbane')::date, 1)
  on conflict (day) do update set used = public.demo_usage.used + 1
  returning used into v_used;
  return v_used <= least(greatest(coalesce(p_limit, 300), 1), 2000);
end;
$$;

revoke all on function public.demo_take(integer) from public;
grant execute on function public.demo_take(integer) to anon, authenticated, service_role;
