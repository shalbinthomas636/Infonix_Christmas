-- Winter Whispers: one-time database setup (Supabase > SQL Editor > New query > paste > Run)

-- 1) Table that holds all text data: uploads records, captions, descriptions, quiz
create table if not exists public.ww_docs (
  collection text not null,
  id         text not null,
  data       jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  primary key (collection, id)
);
create index if not exists ww_docs_collection_idx on public.ww_docs (collection);

alter table public.ww_docs enable row level security;

drop policy if exists "ww read"   on public.ww_docs;
drop policy if exists "ww insert" on public.ww_docs;
drop policy if exists "ww update" on public.ww_docs;
drop policy if exists "ww delete" on public.ww_docs;
create policy "ww read"   on public.ww_docs for select to anon using (true);
create policy "ww insert" on public.ww_docs for insert to anon with check (true);
create policy "ww update" on public.ww_docs for update to anon using (true) with check (true);
create policy "ww delete" on public.ww_docs for delete to anon using (true);

-- 2) Public storage bucket for photos and videos (50 MB per file)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('ww-media', 'ww-media', true, 52428800,
        array['image/jpeg','image/png','image/webp','image/gif','video/mp4','video/webm','video/quicktime'])
on conflict (id) do update
  set public = true, file_size_limit = 52428800,
      allowed_mime_types = array['image/jpeg','image/png','image/webp','image/gif','video/mp4','video/webm','video/quicktime'];

drop policy if exists "ww media read"   on storage.objects;
drop policy if exists "ww media upload" on storage.objects;
drop policy if exists "ww media delete" on storage.objects;
create policy "ww media read"   on storage.objects for select to anon using (bucket_id = 'ww-media');
create policy "ww media upload" on storage.objects for insert to anon with check (bucket_id = 'ww-media');
create policy "ww media delete" on storage.objects for delete to anon using (bucket_id = 'ww-media');
