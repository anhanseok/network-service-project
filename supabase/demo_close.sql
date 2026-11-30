-- demo_open.sql 되돌리기: 다시 로그인한 관리자만
drop policy if exists "임시 공개 읽기" on bins;
drop policy if exists "임시 공개 읽기" on deposits;
drop policy if exists "임시 공개 읽기" on sensor_readings;
drop policy if exists "임시 공개 읽기" on collections;
drop policy if exists "임시 공개 수거 완료" on collections;
drop policy if exists "임시 공개 판정 수정" on deposits;
revoke update (corrected, corrected_at) on deposits from anon;
revoke insert on collections from anon;
drop policy if exists "임시 공개 사진 읽기" on storage.objects;
