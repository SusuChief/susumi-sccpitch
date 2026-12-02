import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Session } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2 } from "lucide-react";

const fmt = (d?: string | null) =>
  d ? new Date(d).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" }) : "—";

const SignIn = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const signIn = async (e: React.FormEvent) => {
    e.preventDefault(); setBusy(true); setMsg("");
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setMsg(error.message);
    setBusy(false);
  };
  const sendLink = async () => {
    if (!email) return setMsg("Enter your email first.");
    setBusy(true);
    const { error } = await supabase.auth.signInWithOtp({
      email, options: { emailRedirectTo: `${window.location.origin}/admin`, shouldCreateUser: false },
    });
    setMsg(error ? error.message : "Check your inbox for a sign-in link.");
    setBusy(false);
  };
  return (
    <form onSubmit={signIn} className="mx-auto mt-24 max-w-sm space-y-4 rounded-lg border bg-card p-6">
      <h1 className="text-xl font-semibold">Admin sign-in</h1>
      <div className="space-y-1"><Label htmlFor="email">Email</Label>
        <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></div>
      <div className="space-y-1"><Label htmlFor="password">Password</Label>
        <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} /></div>
      <Button type="submit" className="w-full" disabled={busy}>Sign in</Button>
      <Button type="button" variant="outline" className="w-full" onClick={sendLink} disabled={busy}>Email me a sign-in link</Button>
      {msg && <p className="text-sm text-muted-foreground">{msg}</p>}
    </form>
  );
};

const AccessLog = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["admin-access-log"],
    queryFn: async () => {
      const [codes, atts] = await Promise.all([
        supabase.from("access_codes").select("code,is_used,used_at").order("used_at", { ascending: false, nullsFirst: false }),
        supabase.from("investor_attestations").select("*").order("created_at", { ascending: false }),
      ]);
      if (codes.error) throw codes.error;
      if (atts.error) throw atts.error;
      return { codes: codes.data, atts: atts.data };
    },
  });
  if (isLoading) return <Loader2 className="mx-auto mt-24 h-8 w-8 animate-spin" />;
  if (error) return <p className="mt-24 text-center">Could not load the log.</p>;
  const unused = data.codes.filter((c) => !c.is_used);
  return (
    <div className="mx-auto max-w-6xl space-y-10 p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Investor access log</h1>
        <Button variant="outline" onClick={() => supabase.auth.signOut()}>Sign out</Button>
      </div>
      <section>
        <h2 className="mb-3 text-lg font-semibold">Completed attestations ({data.atts.length})</h2>
        <div className="overflow-x-auto rounded-lg border">
          <table className="w-full text-sm">
            <thead className="bg-muted text-left"><tr>
              {["Date & time", "Code", "Name", "Email", "Country", "Investing as", "Indicative", "Referred by"].map((h) => <th key={h} className="p-2">{h}</th>)}
            </tr></thead>
            <tbody>{data.atts.map((a) => (
              <tr key={a.id} className="border-t">
                <td className="p-2 whitespace-nowrap">{fmt(a.created_at)}</td><td className="p-2">{a.access_code}</td>
                <td className="p-2">{a.full_name}{a.entity_name ? ` (${a.entity_name})` : ""}</td><td className="p-2">{a.email}</td>
                <td className="p-2">{a.country}</td><td className="p-2">{a.investing_as}</td>
                <td className="p-2">{a.indicative_investment ?? "—"}</td><td className="p-2">{a.referral ?? "—"}</td>
              </tr>))}</tbody>
          </table>
        </div>
      </section>
      <section>
        <h2 className="mb-3 text-lg font-semibold">Unused codes ({unused.length})</h2>
        <div className="flex flex-wrap gap-2">{unused.map((c) => <code key={c.code} className="rounded bg-muted px-2 py-1">{c.code}</code>)}</div>
      </section>
    </div>
  );
};

const Admin = () => {
  const [session, setSession] = useState<Session | null | undefined>(undefined);
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => subscription.unsubscribe();
  }, []);
  const { data: isAdmin, isLoading } = useQuery({
    queryKey: ["is-admin", session?.user.id],
    enabled: !!session,
    queryFn: async () => {
      const { data } = await supabase.rpc("has_role", { _user_id: session!.user.id, _role: "admin" });
      return !!data;
    },
  });
  if (session === undefined || (session && isLoading)) return <Loader2 className="mx-auto mt-24 h-8 w-8 animate-spin" />;
  if (!session) return <SignIn />;
  if (!isAdmin) return (
    <div className="mt-24 text-center space-y-4"><p>This account doesn't have admin access.</p>
      <Button variant="outline" onClick={() => supabase.auth.signOut()}>Sign out</Button></div>);
  return <AccessLog />;
};

export default Admin;
