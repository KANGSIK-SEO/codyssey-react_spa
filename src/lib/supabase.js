import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!url || !key) {
  // 빌드/배포 환경에서 환경변수 누락 시 즉시 알림
  console.error("[supabase] VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY 누락");
}

export const supabase = createClient(url, key);
