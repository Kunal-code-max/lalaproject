import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate } from "react-router-dom";

export default function HeaderAuthButtons({ userEmail, isAdmin }: { userEmail: string | null; isAdmin: boolean; }) {
  const navigate = useNavigate();
  if (!userEmail) {
    return <Button variant="secondary" onClick={() => navigate("/auth")}>Login / Register</Button>;
  }
  return (
    <div className="flex items-center gap-2">
      {isAdmin && <Button variant="outline" onClick={() => navigate("/admin")}>Admin</Button>}
      <Button variant="ghost" onClick={() => supabase.auth.signOut()}>Logout</Button>
    </div>
  );
}
