import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import AdminDashboard from "./ui";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/admin");

  const { data: profile } = await supabase
    .from("profiles")
    .select("display_name, role")
    .eq("id", user.id)
    .maybeSingle();

  if (profile?.role !== "admin") {
    return (
      <main className="admin-denied">
        <div className="admin-panel">
          <span className="admin-kicker">NEXORA / ACCESS CONTROL</span>
          <h1>Administrator access required</h1>
          <p>This account is signed in, but it does not have the administrator role.</p>
          <Link href="/" className="button button-primary">Return home</Link>
        </div>
      </main>
    );
  }

  const { data: games } = await supabase
    .from("games")
    .select("id, title, slug, description, genre, cover_url, game_url, status, featured, created_at")
    .order("created_at", { ascending: false });

  return <AdminDashboard email={user.email ?? ""} displayName={profile.display_name ?? "Admin"} initialGames={games ?? []} />;
}
