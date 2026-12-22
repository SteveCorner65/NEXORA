"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

type Game = {
  id: string; title: string; slug: string; description: string; genre: string;
  cover_url: string | null; game_url: string | null; status: "draft" | "published" | "archived";
  featured: boolean; created_at: string;
};

const emptyForm = { title: "", slug: "", description: "", genre: "Arcade", cover_url: "", game_url: "" };

export default function AdminDashboard({ email, displayName, initialGames }: { email: string; displayName: string; initialGames: Game[] }) {
  const router = useRouter();
  const [games, setGames] = useState(initialGames);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function signOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.replace("/");
    router.refresh();
  }

  async function saveGame(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true); setError(""); setMessage("");
    const supabase = createClient();
    const payload = {
      title: form.title.trim(), slug: form.slug.trim().toLowerCase(),
      description: form.description.trim(), genre: form.genre,
      cover_url: form.cover_url.trim() || null, game_url: form.game_url.trim() || null
    };
    const result = editingId
      ? await supabase.from("games").update(payload).eq("id", editingId).select().single()
      : await supabase.from("games").insert(payload).select().single();

    if (result.error) setError(result.error.message);
    else {
      setGames(current => editingId ? current.map(game => game.id === editingId ? result.data as Game : game) : [result.data as Game, ...current]);
      setForm(emptyForm); setEditingId(null); setMessage("Game saved successfully.");
    }
    setBusy(false);
  }

  function editGame(game: Game) {
    setEditingId(game.id);
    setForm({ title: game.title, slug: game.slug, description: game.description, genre: game.genre, cover_url: game.cover_url ?? "", game_url: game.game_url ?? "" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function changeStatus(game: Game, status: Game["status"]) {
    setError(""); setMessage("");
    const supabase = createClient();
    const { data, error: updateError } = await supabase.from("games").update({
      status, published_at: status === "published" ? new Date().toISOString() : null
    }).eq("id", game.id).select().single();
    if (updateError) setError(updateError.message);
    else { setGames(current => current.map(item => item.id === game.id ? data as Game : item)); setMessage("Game status updated."); }
  }

  async function removeGame(game: Game) {
    if (!window.confirm(`Delete "${game.title}" permanently?`)) return;
    const supabase = createClient();
    const { error: deleteError } = await supabase.from("games").delete().eq("id", game.id);
    if (deleteError) setError(deleteError.message);
    else { setGames(current => current.filter(item => item.id !== game.id)); setMessage("Game deleted."); }
  }

  return (
    <main className="admin-page">
      <header className="admin-topbar">
        <Link href="/" className="auth-brand">NEXORA<span>.</span></Link>
        <div className="admin-account"><span>{displayName} · {email}</span><button onClick={signOut}>Sign out</button></div>
      </header>
      <div className="admin-content">
        <div className="admin-heading"><div><span className="admin-kicker">NEXORA / CONTROL CENTER</span><h1>Admin dashboard</h1><p>Manage the game catalogue and publishing status.</p></div><Link href="/" className="admin-home-link">View website ↗</Link></div>
        <div className="admin-stats">
          <div><span>Total games</span><strong>{games.length}</strong></div>
          <div><span>Published</span><strong>{games.filter(g => g.status === "published").length}</strong></div>
          <div><span>Drafts</span><strong>{games.filter(g => g.status === "draft").length}</strong></div>
          <div><span>Archived</span><strong>{games.filter(g => g.status === "archived").length}</strong></div>
        </div>
        <section className="admin-panel">
          <div className="admin-section-title"><div><span className="admin-kicker">CATALOGUE</span><h2>{editingId ? "Edit game" : "Add a game"}</h2></div></div>
          <form className="admin-form" onSubmit={saveGame}>
            <label>Game title<input required maxLength={80} value={form.title} onChange={e => setForm({...form, title:e.target.value})} placeholder="Neon Drift" /></label>
            <label>URL slug<input required pattern="[a-z0-9]+(-[a-z0-9]+)*" value={form.slug} onChange={e => setForm({...form, slug:e.target.value})} placeholder="neon-drift" /></label>
            <label>Genre<select value={form.genre} onChange={e => setForm({...form, genre:e.target.value})}><option>Arcade</option><option>Adventure</option><option>Action</option><option>Strategy</option><option>Puzzle</option><option>Other</option></select></label>
            <label>Game URL<input type="url" value={form.game_url} onChange={e => setForm({...form, game_url:e.target.value})} placeholder="https://..." /></label>
            <label className="admin-full">Cover image URL<input type="url" value={form.cover_url} onChange={e => setForm({...form, cover_url:e.target.value})} placeholder="https://..." /></label>
            <label className="admin-full">Description<textarea maxLength={2000} rows={3} value={form.description} onChange={e => setForm({...form, description:e.target.value})} /></label>
            {error && <p className="admin-error admin-full" role="alert">{error}</p>}
            {message && <p className="admin-success admin-full" role="status">{message}</p>}
            <div className="admin-form-actions admin-full"><button className="button button-primary" disabled={busy}>{busy ? "Saving..." : editingId ? "Save changes" : "Add game"}</button>{editingId && <button type="button" className="admin-cancel" onClick={() => {setEditingId(null);setForm(emptyForm);}}>Cancel edit</button>}</div>
          </form>
        </section>
        <section className="admin-panel">
          <div className="admin-section-title"><div><span className="admin-kicker">LIBRARY</span><h2>Games ({games.length})</h2></div></div>
          {games.length === 0 ? <p className="admin-empty">No games yet. Add your first game above.</p> : <div className="admin-game-list">{games.map(game => <article className="admin-game" key={game.id}>
            <div className="admin-game-main"><strong>{game.title}</strong><span>/{game.slug} · {game.genre}</span><small>{game.description || "No description"}</small></div>
            <span className={`status-pill status-${game.status}`}>{game.status}</span>
            <div className="admin-game-actions"><button onClick={() => editGame(game)}>Edit</button>{game.status !== "published" ? <button onClick={() => changeStatus(game, "published")}>Publish</button> : <button onClick={() => changeStatus(game, "draft")}>Unpublish</button>}{game.status !== "archived" && <button onClick={() => changeStatus(game, "archived")}>Archive</button>}<button className="danger-action" onClick={() => removeGame(game)}>Delete</button></div>
          </article>)}</div>}
        </section>
      </div>
    </main>
  );
}
