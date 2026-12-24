"use client";
import { useEffect, useState } from "react";
import { supabase } from "../supabase";
import { projects as saved } from "../data";

const events = { "LegalAid Pakistan": "HEC Generative AI Hackathon", "Vision Draft": "Lablab AI, IBM BOB", "AI Support Triage": "HackerRank Orchestrate", "Smart AI Tutor": "Lablab AI, AI Genesis" };
const empty = { name: "", description: "", stack: "", tags: [], note: "", event: "", repo_url: "", cert_url: "", image_url: "", sort_order: 0 };
const fields = [["name", "Project name"], ["stack", "Tech stack"], ["repo_url", "GitHub repository link"], ["cert_url", "Certificate link"], ["event", "Hackathon name (leave empty if none)"], ["note", "Highlight or result"]];

export default function Admin() {
  const [user, setUser] = useState(null);
  const [rows, setRows] = useState([]);
  const [item, setItem] = useState(empty);
  const [file, setFile] = useState(null);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const set = (k, v) => setItem(i => ({ ...i, [k]: v }));

  async function load() {
    const { data, error } = await supabase.from("projects").select("*").order("sort_order");
    if (error) setMsg(error.message); else setRows(data);
  }
  useEffect(() => {
    if (!supabase) return;
    const { data } = supabase.auth.onAuthStateChange((_, s) => setUser(s?.user ?? null));
    return () => data.subscription.unsubscribe();
  }, []);
  useEffect(() => { if (user) load(); }, [user]);

  async function login(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const { error } = await supabase.auth.signInWithPassword({ email: f.get("email"), password: f.get("password") });
    setMsg(error ? error.message : "");
  }

  async function save(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setBusy(true); setMsg("Saving…");
    try {
      const { id, created_at, ...row } = item;
      if (file) {
        const path = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.]/g, "-")}`;
        const up = await supabase.storage.from("project-images").upload(path, file);
        if (up.error) throw up.error;
        row.image_url = supabase.storage.from("project-images").getPublicUrl(path).data.publicUrl;
      }
      const table = supabase.from("projects");
      const res = await (id ? table.update(row).eq("id", id) : table.insert(row)).select();
      if (res.error) throw res.error;
      if (!res.data.length) throw new Error("Nothing was saved. Check that you are signed in as the admin.");
      setItem(empty); setFile(null); form.reset(); setMsg("Saved."); await load();
    } catch (err) { setMsg(err.message); }
    setBusy(false);
  }

  async function remove(r) {
    if (!confirm(`Delete "${r.name}"?`)) return;
    const { error } = await supabase.from("projects").delete().eq("id", r.id);
    setMsg(error ? error.message : "Deleted."); load();
  }

  async function importCurrent() {
    setBusy(true);
    const { error } = await supabase.from("projects").insert(saved.map((p, i) => ({
      name: p.name, description: p.text, stack: p.stack, tags: p.tags, note: p.note || "",
      event: events[p.name] || "", repo_url: p.url, cert_url: p.cert || "", sort_order: i + 1 })));
    setMsg(error ? error.message : "Projects imported."); await load(); setBusy(false);
  }

  if (!supabase) return <main><h2>Supabase is not connected</h2><p>Check .env.local, then restart the server.</p></main>;
  if (!user) return <main style={{ paddingTop: "3rem" }}><h2>Admin login</h2>
    <form onSubmit={login}>
      <label className="wide">Email<input name="email" type="email" required /></label>
      <label className="wide">Password<input name="password" type="password" required /></label>
      <button className="btn">Sign in</button><p role="status">{msg}</p>
    </form></main>;

  return <main style={{ padding: "2rem 1.25rem" }}>
    <p className="actions"><a href="/">View website</a><button onClick={() => supabase.auth.signOut()}>Sign out</button></p>
    <h2>{item.id ? "Edit project" : "Add project"}</h2>
    <form onSubmit={save}>
      {fields.map(([k, label]) => <label key={k}>{label}<input value={item[k] || ""} required={k === "name"} onChange={e => set(k, e.target.value)} /></label>)}
      <label className="wide">Description<textarea rows="4" required value={item.description} onChange={e => set("description", e.target.value)} /></label>
      <label>Image<input type="file" accept="image/*" onChange={e => setFile(e.target.files[0] || null)} /></label>
      <label>Order (lower shows first)<input type="number" value={item.sort_order} onChange={e => set("sort_order", Number(e.target.value))} /></label>
      <div className="wide links">{["AI/ML", "Full stack"].map(t => <span key={t}><input type="checkbox" id={t} style={{ width: "auto" }} checked={item.tags.includes(t)}
        onChange={e => set("tags", e.target.checked ? [...item.tags, t] : item.tags.filter(x => x !== t))} /> <label htmlFor={t} style={{ display: "inline" }}>{t}</label></span>)}</div>
      <button className="btn" disabled={busy}>{item.id ? "Save changes" : "Add project"}</button>
      {item.id && <button type="button" onClick={() => { setItem(empty); setFile(null); }}>Cancel</button>}
      <p role="status">{msg}</p>
    </form>
    <h2 style={{ marginTop: "3rem" }}>Your projects ({rows.length})</h2>
    {!rows.length && <button disabled={busy} onClick={importCurrent}>Import my current projects</button>}
    {rows.map(r => <div key={r.id} className="vol links"><strong>{r.name}</strong>
      <button onClick={() => { setItem({ ...empty, ...r, tags: r.tags || [] }); setFile(null); scrollTo(0, 0); }}>Edit</button>
      <button onClick={() => remove(r)}>Delete</button></div>)}
  </main>;
}