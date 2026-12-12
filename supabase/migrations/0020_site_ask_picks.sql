-- Which menu solutions the homepage assistant recommended for a question (ids from MENU in site-ask/rules.ts).
alter table public.site_questions add column if not exists picks text[] not null default '{}';
