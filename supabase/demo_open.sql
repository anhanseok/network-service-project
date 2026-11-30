-- 임시: 로그인 없이 관리자 화면을 쓰게 한다 (네트워크서비스 평가용, 2026-11-30)
-- 되돌리기: demo_close.sql
create policy "임시 공개 읽기" on bins            for select to anon using (true);
create policy "임시 공개 읽기" on deposits        for select to anon using (true);
create policy "임시 공개 읽기" on sensor_readings for select to anon using (true);
create policy "임시 공개 읽기" on collections     for select to anon using (true);
create policy "임시 공개 수거 완료" on collections for insert to anon with check (true);
create policy "임시 공개 판정 수정" on deposits    for update to anon using (true) with check (true);
grant select on bins, deposits, sensor_readings, collections to anon;
grant insert on collections to anon;
grant update (corrected, corrected_at) on deposits to anon;
create policy "임시 공개 사진 읽기" on storage.objects for select to anon using (bucket_id = 'photos');
