const SUPABASE_URL = "https://qtalgtzvzprwacmsvmkt.supabase.co";
const SUPABASE_KEY = "sb_publishable_INmpJw3BCUGILqYNSJerXg_Nfq_4Zh6";

export type Session = { access_token: string; refresh_token?: string; user: { id: string; email?: string } };
const SESSION_KEY = "vilanova-prospecting-session";

export function getSession(): Session | null {
  try { return JSON.parse(sessionStorage.getItem(SESSION_KEY) || "null"); } catch { return null; }
}
function saveSession(session: Session | null) {
  if (session) sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
  else sessionStorage.removeItem(SESSION_KEY);
}
async function request(path: string, options: RequestInit = {}, token?: string) {
  const response = await fetch(`${SUPABASE_URL}${path}`, {
    ...options,
    headers: {
      apikey: SUPABASE_KEY,
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.msg || data.message || data.error_description || data.error || "No se pudo completar la operación.");
  return data;
}
export async function signIn(email: string, password: string) {
  const data = await request("/auth/v1/token?grant_type=password", { method: "POST", body: JSON.stringify({ email, password }) });
  const session = { access_token: data.access_token, refresh_token: data.refresh_token, user: data.user };
  saveSession(session); return session;
}
export async function signUp(email: string, password: string) {
  return request("/auth/v1/signup", { method: "POST", body: JSON.stringify({ email, password, options: { emailRedirectTo: "https://leandrocuellar.online/panel-prospeccion" } }) });
}
export function signOut() { saveSession(null); }
export type Prospect = {
  id: string; full_name: string; job_title?: string; company?: string; country?: string;
  email?: string; linkedin_url?: string; website?: string; status: string; priority: string;
  notes?: string; next_follow_up?: string; created_at: string;
};
export async function listProspects(token: string): Promise<Prospect[]> {
  return request("/rest/v1/prospects?select=*&order=created_at.desc", {}, token);
}
export async function saveProspect(token: string, ownerId: string, prospect: Partial<Prospect>) {
  const payload = { ...prospect, owner_id: ownerId };
  if (prospect.id) return request(`/rest/v1/prospects?id=eq.${prospect.id}`, { method: "PATCH", headers: { Prefer: "return=representation" }, body: JSON.stringify(payload) }, token);
  return request("/rest/v1/prospects", { method: "POST", headers: { Prefer: "return=representation" }, body: JSON.stringify(payload) }, token);
}
export async function deleteProspect(token: string, id: string) {
  return request(`/rest/v1/prospects?id=eq.${id}`, { method: "DELETE" }, token);
}
