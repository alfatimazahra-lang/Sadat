import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = import.meta.env.PUBLIC_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.PUBLIC_SUPABASE_ANON_KEY;

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Type-safe helpers
export type Person = {
  id: number;
  person_code: string;
  full_name: string;
  full_name_ur?: string;
  full_name_ar?: string;
  branch_id: number;
  father_id?: number;
  mother_id?: number;
  global_generation?: number;
  sadat_generation?: number;
  gender?: string;
  life_status?: string;
  verification_status?: string;
  image_url?: string;
  birth_year?: number;
  birth_date?: string;
  birth_date_hijri?: string;
  lineage_en?: string;
  lineage_ur?: string;
  lineage_ar?: string;
};

export type Branch = {
  id: number;
  branch_code: string;
  branch_name: string;
  ancestor_name: string;
  description?: string;
  status: string;
};

export async function getPerson(id: number): Promise<Person | null> {
  const { data, error } = await supabase
    .from('people')
    .select('*')
    .eq('id', id)
    .single();
  if (error) return null;
  return data;
}

export async function getBranch(id: number): Promise<Branch | null> {
  const { data, error } = await supabase
    .from('branches')
    .select('*')
    .eq('id', id)
    .single();
  if (error) return null;
  return data;
}

export async function searchPeople(query: string, limit = 20) {
  const { data, error } = await supabase
    .from('people')
    .select('id, person_code, full_name, sadat_generation, branch_id, life_status, verification_status, image_url')
    .or(`full_name.ilike.%${query}%,person_code.ilike.%${query}%`)
    .limit(limit);
  if (error) return [];
  return data || [];
}
