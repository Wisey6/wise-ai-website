-- Public "Ask Wise AI" box on the homepage: an on/off switch, a monthly spend cap, and a log of every
-- question (scrubbed of emails and phone numbers; the visitor is a salted IP hash, never the address).
alter table public.settings
  add column site_ask_enabled boolean not null default true,
  add column site_ask_monthly_cap_usd numeric not null default 10 check (site_ask_monthly_cap_usd >= 0 and site_ask_monthly_cap_usd <= 500);

create table public.site_questions (
  id bigint generated always as identity primary key,
  at timestamptz not null default now(),
  ip_hash text not null,
  session_id text,
  question text not null,
  answer text,
  topic text,
  cta text,
  model text not null,
  input_tokens int not null default 0,
  output_tokens int not null default 0,
  cost_usd numeric not null default 0,
  ok boolean not null default true
);
create index site_questions_at_idx on public.site_questions (at desc);
create index site_questions_session_idx on public.site_questions (session_id) where session_id is not null;
create index site_questions_ip_at_idx on public.site_questions (ip_hash, at desc);

alter table public.site_questions enable row level security;
create policy operator_read on public.site_questions for select to authenticated using ((select public.is_operator()));
revoke all on public.site_questions from anon;
revoke insert, update, delete on public.site_questions from authenticated;
