import { useEffect, useState, useCallback } from "react";
import { supabase } from "../lib/supabase.js";

const TABLE = "items";

/** 목록 조회 + refetch 노출. */
export function useItems() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchItems = useCallback(async () => {
    setLoading(true);
    setError(null);
    const { data, error } = await supabase
      .from(TABLE)
      .select("*")
      .order("created_at", { ascending: false });
    if (error) setError(error.message);
    else setData(data || []);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  return { data, loading, error, refetch: fetchItems };
}

/** 단건 조회. */
export function useItemDetail(id) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;
    let alive = true;
    (async () => {
      setLoading(true);
      setError(null);
      const { data, error } = await supabase.from(TABLE).select("*").eq("id", id).maybeSingle();
      if (!alive) return;
      if (error) setError(error.message);
      else setData(data);
      setLoading(false);
    })();
    return () => {
      alive = false;
    };
  }, [id]);

  return { data, loading, error };
}

/** 등록/수정/삭제 — 호출 헬퍼. */
export const itemsApi = {
  async create({ title, body }) {
    const { data, error } = await supabase.from(TABLE).insert({ title, body }).select().single();
    if (error) throw error;
    return data;
  },
  async update(id, { title, body }) {
    const { data, error } = await supabase
      .from(TABLE)
      .update({ title, body })
      .eq("id", id)
      .select()
      .single();
    if (error) throw error;
    return data;
  },
  async remove(id) {
    const { error } = await supabase.from(TABLE).delete().eq("id", id);
    if (error) throw error;
  },
};
