-- Relatorio do aluno (geral ou individual) e inscricoes para notificacao no navegador.
create table if not exists public.student_reports (
  id uuid primary key default gen_random_uuid(),
  enrollment_id uuid references public.student_enrollments(id) on delete cascade, -- vazio = para todos
  title text not null check (char_length(title) between 1 and 120),
  body text not null check (char_length(body) between 1 and 3000),
  active boolean not null default true,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);
create index if not exists student_reports_feed_idx on public.student_reports(active, enrollment_id, created_at desc);

create table if not exists public.push_subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  endpoint text not null unique,
  p256dh text not null,
  auth text not null,
  created_at timestamptz not null default now()
);
create index if not exists push_subscriptions_user_idx on public.push_subscriptions(user_id);

alter table public.student_reports enable row level security;
alter table public.push_subscriptions enable row level security;
revoke all on public.student_reports, public.push_subscriptions from anon, authenticated;
grant select, insert, update, delete on public.student_reports, public.push_subscriptions to service_role;

-- Primeiro relatorio (vale para todos). {nome} vira o primeiro nome do aluno na tela.
insert into public.student_reports (title, body)
select 'Relatório de reconhecimento · Graduação 2026',
E'Parabéns, {nome}! 🥋\n\nA Graduação 2026 do Projeto Mão Com Mão celebrou uma conquista que também é sua: a sua evolução no tatame.\n\nEste relatório reconhece o seu desempenho, o seu esforço e a sua dedicação. Cada treino, cada recomeço e cada vez que você escolheu estar presente contaram. Você está evoluindo, e nós estamos vendo.\n\nO jiu-jitsu ensina respeito, disciplina, paciência e coragem. Leve isso para casa, para a escola e para a vida.\n\nÀ família, o nosso muito obrigado: o apoio de vocês faz parte dessa vitória.\n\nContinue firme. Estamos juntos, mão com mão. Oss!\n\nMestres do Projeto Mão Com Mão'
where not exists (select 1 from public.student_reports);
