import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";

export default function Auth() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (session?.user) {
        // Check if admin, then route to admin; else home
        setTimeout(async () => {
          const { data } = await supabase
            .from("user_roles")
            .select("role")
            .eq("user_id", session.user.id);
          const isAdmin = (data || []).some(r => r.role === "admin");
          navigate(isAdmin ? "/admin" : "/");
        }, 0);
      }
    });

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setTimeout(async () => {
          const { data } = await supabase
            .from("user_roles")
            .select("role")
            .eq("user_id", session.user.id);
          const isAdmin = (data || []).some(r => r.role === "admin");
          navigate(isAdmin ? "/admin" : "/");
        }, 0);
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  const handleLogin = async () => {
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) alert(error.message);
  };

  const handleRegister = async () => {
    setLoading(true);
    const redirectUrl = `${window.location.origin}/`;
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { emailRedirectTo: redirectUrl, data: { display_name: displayName } }
    });
    setLoading(false);
    if (error) alert(error.message);
    else alert("Check your email to confirm your account.");
  };

  return (
    <main className="container mx-auto py-10">
      <Helmet>
        <title>{mode === "login" ? "Login" : "Register"} | Crickedions Sports</title>
        <meta name="description" content="Login or register to manage products as admin." />
        <link rel="canonical" href="/auth" />
      </Helmet>

      <h1 className="font-display text-3xl mb-6">{mode === "login" ? "Login" : "Register"}</h1>

      <Card className="max-w-md">
        <CardHeader>
          <CardTitle>{mode === "login" ? "Welcome back" : "Create your account"}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {mode === "register" && (
            <div className="space-y-2">
              <Label htmlFor="display_name">Name</Label>
              <Input id="display_name" type="text" value={displayName} onChange={(e) => setDisplayName(e.target.value)} />
            </div>
          )}
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>
          {mode === "login" ? (
            <Button onClick={handleLogin} disabled={loading} className="w-full">Login</Button>
          ) : (
            <Button onClick={handleRegister} disabled={loading} className="w-full">Register</Button>
          )}
          <Button variant="ghost" className="w-full" onClick={() => setMode(mode === "login" ? "register" : "login")}>
            {mode === "login" ? "New here? Register" : "Have an account? Login"}
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}
