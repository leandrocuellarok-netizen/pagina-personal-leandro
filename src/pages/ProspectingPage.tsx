import { FormEvent, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, BriefcaseBusiness, CalendarClock, ExternalLink, LogOut, Plus, Search, Users, X, Save, Trash2, Linkedin } from "lucide-react";
import { getSession, signIn, signOut, signUp, listProspects, saveProspect, deleteProspect, type Prospect, type Session } from "@/lib/prospect-api";

const statuses = [
  ["new","Nuevo"],["researched","Investigado"],["contacted","Contactado"],["replied","Respondió"],
  ["meeting","Reunión"],["proposal","Propuesta"],["client","Cliente"],["closed","Cerrado"]
];
const blank = { full_name:"", job_title:"", company:"", country:"", email:"", linkedin_url:"", website:"", status:"new", priority:"normal", notes:"", next_follow_up:"" };
const fieldClass = "w-full rounded-sm border border-[#d8b978]/35 bg-[#160d12] px-3 py-2.5 text-sm text-[#f5eadc] outline-none focus:border-[#d8b978]";
const labelClass = "mb-1.5 block text-[10px] uppercase tracking-[.16em] text-[#d8b978]";
const btnClass = "inline-flex items-center justify-center gap-2 border border-[#d8b978]/60 px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[.14em] text-[#f5eadc] transition hover:bg-[#d8b978] hover:text-[#24121a]";

export default function ProspectingPage() {
  const [session,setSession] = useState<Session|null>(()=>getSession());
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [mode,setMode] = useState<"login"|"signup">("login");
  const [message,setMessage] = useState("");
  const [error,setError] = useState("");
  const [items,setItems] = useState<Prospect[]>([]);
  const [loading,setLoading] = useState(false);
  const [query,setQuery] = useState("");
  const [statusFilter,setStatusFilter] = useState("all");
  const [editing,setEditing] = useState<Partial<Prospect>|null>(null);\n  const [linkedinMessage,setLinkedinMessage] = useState("");\n  useEffect(()=>{ const result=new URLSearchParams(window.location.search).get("linkedin"); if(result==="connected") setLinkedinMessage("LinkedIn conectado correctamente."); else if(result) setLinkedinMessage("No se pudo conectar LinkedIn ("+result+"). Revisá las credenciales y permisos de la aplicación."); },[]);

  async function load(current: Session) {
    setLoading(true); setError("");
    try { setItems(await listProspects(current.access_token)); }
    catch(e) { setError(e instanceof Error ? e.message : "Error al cargar los prospectos."); }
    finally { setLoading(false); }
  }
  useEffect(()=>{ if(session) void load(session); },[session?.access_token]);
  async function handleAuth(e: FormEvent) {
    e.preventDefault(); setError(""); setMessage(""); setLoading(true);
    try {
      if(mode==="login") setSession(await signIn(email,password));
      else {
        const result:any = await signUp(email,password);
        if(result.access_token) { const s={access_token:result.access_token,refresh_token:result.refresh_token,user:result.user}; sessionStorage.setItem("vilanova-prospecting-session",JSON.stringify(s)); setSession(s); }
        else setMessage("Cuenta creada. Revisá tu correo para confirmar la dirección y luego iniciá sesión.");
      }
    } catch(e) { setError(e instanceof Error ? e.message : "No se pudo autenticar."); }
    finally { setLoading(false); }
  }
  async function handleSave(e: FormEvent) {
    e.preventDefault(); if(!session || !editing) return;
    setLoading(true); setError("");
    try { await saveProspect(session.access_token,session.user.id,editing); setEditing(null); await load(session); }
    catch(e) { setError(e instanceof Error ? e.message : "No se pudo guardar."); }
    finally { setLoading(false); }
  }
  async function connectLinkedIn() {\n    if(!session) return; setError(""); setLoading(true);\n    try { const response=await fetch("https://qtalgtzvzprwacmsvmkt.supabase.co/functions/v1/linkedin-oauth",{method:"POST",headers:{"Content-Type":"application/json","apikey":"sb_publishable_INmpJw3BCUGILqYNSJerXg_Nfq_4Zh6","Authorization":"Bearer "+session.access_token},body:JSON.stringify({action:"start"})}); const data=await response.json(); if(!response.ok) throw new Error(data.error||"No se pudo iniciar LinkedIn OAuth."); window.location.href=data.auth_url; }\n    catch(e) { setError(e instanceof Error?e.message:"No se pudo conectar LinkedIn."); setLoading(false); }\n  }\n  async function handleDelete(id:string) {
    if(!session || !window.confirm("¿Eliminar este prospecto?")) return;
    try { await deleteProspect(session.access_token,id); await load(session); }
    catch(e) { setError(e instanceof Error ? e.message : "No se pudo eliminar."); }
  }
  const filtered = useMemo(()=>items.filter(p=>{
    const q=query.toLowerCase();
    return (statusFilter==="all" || p.status===statusFilter) && [p.full_name,p.company,p.job_title,p.country,p.email].some(v=>(v||"").toLowerCase().includes(q));
  }),[items,query,statusFilter]);
  const counts = {total:items.length,active:items.filter(p=>!["closed","client"].includes(p.status)).length,meetings:items.filter(p=>p.status==="meeting").length,clients:items.filter(p=>p.status==="client").length};
  if(!session) return <main className="min-h-screen bg-[#1b1015] px-5 py-12 text-[#f5eadc]">
    <div className="mx-auto max-w-md">
      <Link to="/" className="mb-10 inline-flex items-center gap-2 text-xs text-[#d8b978]"><ArrowLeft size={14}/> Volver al sitio</Link>
      <p className="text-[10px] uppercase tracking-[.3em] text-[#d8b978]">Vilanova Group · Private workspace</p>
      <h1 className="mt-3 font-serif text-4xl">International Prospecting</h1>
      <p className="mt-3 text-sm leading-6 text-[#f5eadc]/65">Panel privado para organizar empresas, contactos, oportunidades y seguimientos comerciales.</p>
      <form onSubmit={handleAuth} className="mt-8 space-y-4 border border-[#d8b978]/30 bg-[#25151d] p-6">
        <div><label className={labelClass}>Correo electrónico</label><input className={fieldClass} type="email" required value={email} onChange={e=>setEmail(e.target.value)} autoComplete="email"/></div>
        <div><label className={labelClass}>Contraseña</label><input className={fieldClass} type="password" required minLength={8} value={password} onChange={e=>setPassword(e.target.value)} autoComplete={mode==="login"?"current-password":"new-password"}/></div>
        {error && <p role="alert" className="text-sm text-red-300">{error}</p>}
        {message && <p className="text-sm text-emerald-300">{message}</p>}
        <button className={btnClass+" w-full"} disabled={loading}>{loading?"Procesando...":mode==="login"?"Ingresar":"Crear cuenta"}</button>
        <button type="button" onClick={()=>{setMode(mode==="login"?"signup":"login");setError("");setMessage("");}} className="w-full text-xs text-[#d8b978] underline">{mode==="login"?"Crear la primera cuenta":"Ya tengo cuenta"}</button>
      </form>
      <p className="mt-4 text-[11px] leading-5 text-[#f5eadc]/45">Acceso protegido por Supabase Auth. Los datos de cada cuenta están aislados mediante políticas de seguridad a nivel de fila.</p>
    </div>
  </main>;

  return <main className="min-h-screen bg-[#1b1015] px-4 py-7 text-[#f5eadc] md:px-8">
    <div className="mx-auto max-w-7xl">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#d8b978]/25 pb-5">
        <div><Link to="/" className="mb-3 inline-flex items-center gap-2 text-[10px] uppercase tracking-[.18em] text-[#d8b978]"><ArrowLeft size={13}/> Sitio personal</Link><p className="text-[10px] uppercase tracking-[.28em] text-[#d8b978]">Vilanova Group · Private workspace</p><h1 className="mt-1 font-serif text-3xl md:text-4xl">International Prospecting</h1></div>
        <div className="flex flex-wrap items-center gap-2"><span className="hidden text-xs text-[#f5eadc]/55 sm:block">{session.user.email}</span><button className={btnClass} onClick={()=>void connectLinkedIn()} disabled={loading}><Linkedin size={14}/> Conectar LinkedIn</button><button className={btnClass} onClick={()=>{signOut();setSession(null);}}><LogOut size={14}/> Salir</button></div>
      </header>
      <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[[Users,"Prospectos",counts.total],[BriefcaseBusiness,"Oportunidades activas",counts.active],[CalendarClock,"Reuniones",counts.meetings],[BriefcaseBusiness,"Clientes",counts.clients]].map(([Icon,title,value]:any)=><article key={title} className="border border-[#d8b978]/25 bg-[#25151d] p-5"><Icon size={17} className="text-[#d8b978]"/><p className="mt-3 text-[10px] uppercase tracking-[.16em] text-[#f5eadc]/55">{title}</p><p className="mt-1 text-3xl font-semibold tabular-nums">{value}</p></article>)}
      </div>
      {linkedinMessage && <p className="mt-5 border border-[#d8b978]/35 bg-[#25151d] p-3 text-sm text-[#d8b978]">{linkedinMessage}</p>}\n      <section className="mt-8 border border-[#d8b978]/25 bg-[#25151d] p-4 md:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="font-serif text-2xl">Pipeline comercial</h2><p className="mt-1 text-xs text-[#f5eadc]/55">EEUU · Reino Unido · Europa · Asia-Pacífico</p></div><button className={btnClass} onClick={()=>setEditing({...blank})}><Plus size={14}/> Nuevo prospecto</button></div>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row"><div className="relative flex-1"><Search size={15} className="absolute left-3 top-3 text-[#d8b978]"/><input className={fieldClass+" pl-9"} placeholder="Buscar por nombre, empresa, país..." value={query} onChange={e=>setQuery(e.target.value)}/></div><select className={fieldClass+" sm:max-w-52"} value={statusFilter} onChange={e=>setStatusFilter(e.target.value)}><option value="all">Todos los estados</option>{statuses.map(([v,l])=><option key={v} value={v}>{l}</option>)}</select></div>
        {error && <p role="alert" className="mt-4 text-sm text-red-300">{error}</p>}
        {loading && <p className="py-8 text-center text-sm text-[#d8b978]">Cargando...</p>}
        {!loading && filtered.length===0 && <div className="py-14 text-center"><Users size={25} className="mx-auto text-[#d8b978]/65"/><p className="mt-3 text-sm text-[#f5eadc]/70">Todavía no hay prospectos en esta vista.</p><p className="mt-1 text-xs text-[#f5eadc]/45">Agregá el primer contacto para comenzar a construir tu pipeline.</p></div>}
        <div className="mt-4 space-y-2">{filtered.map(p=><article key={p.id} className="grid gap-3 border border-[#d8b978]/15 bg-[#1d1117] p-4 md:grid-cols-[1.4fr_1fr_1fr_auto] md:items-center"><div><p className="font-semibold">{p.full_name}</p><p className="text-xs text-[#f5eadc]/55">{[p.job_title,p.company,p.country].filter(Boolean).join(" · ")||"Sin detalles"}</p>{p.email&&<p className="mt-1 text-xs text-[#d8b978]">{p.email}</p>}</div><div><span className="text-[10px] uppercase tracking-[.12em] text-[#d8b978]">{statuses.find(s=>s[0]===p.status)?.[1]||p.status}</span><p className="mt-1 text-xs text-[#f5eadc]/55">{p.next_follow_up?"Seguimiento: "+p.next_follow_up:"Sin seguimiento programado"}</p></div><div className="flex flex-wrap gap-2">{p.linkedin_url&&<a className="text-xs text-[#d8b978] underline" href={p.linkedin_url} target="_blank" rel="noreferrer">LinkedIn <ExternalLink size={11} className="inline"/></a>}{p.website&&<a className="text-xs text-[#d8b978] underline" href={p.website} target="_blank" rel="noreferrer">Web <ExternalLink size={11} className="inline"/></a>}</div><div className="flex gap-2"><button className={btnClass} onClick={()=>setEditing({...p})}>Editar</button><button aria-label="Eliminar" className="border border-red-900/70 px-3 text-red-300" onClick={()=>void handleDelete(p.id)}><Trash2 size={14}/></button></div></article>)}</div>
      </section>
      <p className="mt-6 text-[10px] leading-5 text-[#f5eadc]/40">Herramienta de apoyo comercial. Los mensajes se redactan y envían manualmente; no se automatizan acciones ni mensajes en LinkedIn.</p>
    </div>
    {editing && <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/75 p-3" onMouseDown={e=>{if(e.target===e.currentTarget)setEditing(null);}}><form onSubmit={handleSave} className="my-6 max-h-[92vh] w-full max-w-3xl overflow-y-auto border border-[#d8b978]/45 bg-[#21131a] p-5 md:p-7"><div className="mb-6 flex items-center justify-between"><div><p className="text-[10px] uppercase tracking-[.2em] text-[#d8b978]">CRM · Contacto</p><h2 className="mt-1 font-serif text-2xl">{editing.id?"Editar prospecto":"Nuevo prospecto"}</h2></div><button type="button" onClick={()=>setEditing(null)} className="text-[#d8b978]"><X/></button></div>
      <div className="grid gap-4 sm:grid-cols-2">{[
        ["Nombre completo","full_name"],["Cargo","job_title"],["Empresa","company"],["País","country"],["Email","email"],["LinkedIn URL","linkedin_url"],["Sitio web","website"],["Próximo seguimiento","next_follow_up"]
      ].map(([title,key])=><div key={key}><label className={labelClass}>{title}</label><input className={fieldClass} required={key==="full_name"} type={key==="next_follow_up"?"date":"text"} value={(editing as any)[key]||""} onChange={e=>setEditing({...editing,[key]:e.target.value})}/></div>)}
      <div><label className={labelClass}>Estado</label><select className={fieldClass} value={editing.status||"new"} onChange={e=>setEditing({...editing,status:e.target.value})}>{statuses.map(([v,l])=><option key={v} value={v}>{l}</option>)}</select></div>
      <div><label className={labelClass}>Prioridad</label><select className={fieldClass} value={editing.priority||"normal"} onChange={e=>setEditing({...editing,priority:e.target.value})}><option value="low">Baja</option><option value="normal">Normal</option><option value="high">Alta</option></select></div>
      </div><div className="mt-4"><label className={labelClass}>Notas e investigación</label><textarea className={fieldClass+" min-h-28"} value={editing.notes||""} onChange={e=>setEditing({...editing,notes:e.target.value})} placeholder="Necesidad detectada, oportunidad, contexto y próximo paso..."/></div>
      <div className="mt-6 flex flex-wrap justify-end gap-3"><button type="button" className={btnClass} onClick={()=>setEditing(null)}>Cancelar</button><button className={btnClass} disabled={loading}><Save size={14}/> Guardar contacto</button></div>
    </form></div>}
  </main>;
}
