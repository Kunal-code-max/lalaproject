import { useEffect, useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";

const categories = [
  "bats",
  "balls",
  "leg-guards",
  "gloves",
  "kit-bags",
  "accessories",
  "protective-gears",
] as const;

type DbProduct = {
  id: string;
  slug: string;
  name: string;
  price: string | number;
  category: string;
  images: string[];
  description: string | null;
  sizes: string[] | null;
  material: string | null;
  warranty: string | null;
};

export default function Admin() {
  const navigate = useNavigate();
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [totalUsers, setTotalUsers] = useState<number>(0);
  const [items, setItems] = useState<DbProduct[]>([]);

  // Form state
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState<typeof categories[number]>("bats");
  const [description, setDescription] = useState("");
  const [sizes, setSizes] = useState("");
  const [material, setMaterial] = useState("");
  const [warranty, setWarranty] = useState("");
  const [files, setFiles] = useState<FileList | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const init = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.user) {
        navigate("/auth");
        return;
      }
      setUserId(session.user.id);

      const { data: roles } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", session.user.id);
      const admin = (roles || []).some(r => r.role === "admin");
      setIsAdmin(admin);
      if (!admin) {
        navigate("/");
        return;
      }

      // Load total users and products
      const { data: usersCount } = await supabase.rpc("get_total_users_count");
      setTotalUsers(usersCount ?? 0);

      const { data: prods } = await supabase.from("products").select("*").order("created_at", { ascending: false });
      setItems((prods as DbProduct[]) || []);
    };
    init();
  }, [navigate]);

  const slug = useMemo(() => name.toLowerCase().trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-"), [name]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userId) return;
    setSaving(true);
    try {
      let urls: string[] = [];
      if (files && files.length) {
        for (const file of Array.from(files)) {
          const path = `${userId}/${Date.now()}-${file.name}`;
          const { error: upErr } = await supabase.storage.from("products").upload(path, file, { upsert: false });
          if (upErr) throw upErr;
          const { data: pub } = supabase.storage.from("products").getPublicUrl(path);
          if (pub?.publicUrl) urls.push(pub.publicUrl);
        }
      }

      const { error: insErr } = await supabase.from("products").insert({
        slug,
        name,
        price: Number(price || 0),
        category,
        images: urls,
        description: description || null,
        sizes: sizes ? sizes.split(",").map(s => s.trim()) : null,
        material: material || null,
        warranty: warranty || null,
        created_by: userId,
      });
      if (insErr) throw insErr;

      // Refresh list
      const { data: prods } = await supabase.from("products").select("*").order("created_at", { ascending: false });
      setItems((prods as DbProduct[]) || []);

      // Reset form
      setName(""); setPrice(""); setCategory("bats"); setDescription(""); setSizes(""); setMaterial(""); setWarranty(""); setFiles(null);
      alert("Product added successfully.");
    } catch (err: any) {
      alert(err.message || "Failed to add product");
    } finally {
      setSaving(false);
    }
  };

  if (isAdmin === null) return null;

  return (
    <main className="container mx-auto py-10">
      <Helmet>
        <title>Admin Dashboard | Crickedions Sports</title>
        <meta name="description" content="Manage products and view total users." />
        <link rel="canonical" href="/admin" />
      </Helmet>

      <h1 className="font-display text-3xl mb-6">Admin Dashboard</h1>

      <section className="mb-8 grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Total Users</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold">{totalUsers}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Add Product</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={onSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input id="name" value={name} onChange={(e) => setName(e.target.value)} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="slug">Slug</Label>
                <Input id="slug" value={slug} readOnly />
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="price">Price (INR)</Label>
                  <Input id="price" type="number" value={price} onChange={(e) => setPrice(e.target.value)} required />
                </div>
                <div className="space-y-2">
                  <Label>Category</Label>
                  <Select value={category} onValueChange={(v) => setCategory(v as any)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map(c => (
                        <SelectItem key={c} value={c}>{c}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Input id="description" value={description} onChange={(e) => setDescription(e.target.value)} />
              </div>
              <div className="grid gap-4 md:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="sizes">Sizes (comma separated)</Label>
                  <Input id="sizes" value={sizes} onChange={(e) => setSizes(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="material">Material</Label>
                  <Input id="material" value={material} onChange={(e) => setMaterial(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="warranty">Warranty</Label>
                  <Input id="warranty" value={warranty} onChange={(e) => setWarranty(e.target.value)} />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="images">Images</Label>
                <Input id="images" type="file" multiple accept="image/*" onChange={(e) => setFiles(e.target.files)} />
              </div>
              <Button type="submit" disabled={saving}>{saving ? "Saving..." : "Add Product"}</Button>
            </form>
          </CardContent>
        </Card>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3">Products</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(p => (
            <Card key={p.id} className="overflow-hidden">
              {p.images?.[0] && <img src={p.images[0]} alt={`${p.name} image`} className="h-40 w-full object-cover" />}
              <CardHeader>
                <CardTitle className="text-lg">{p.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{p.category} • ₹{Number(p.price).toLocaleString("en-IN")}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
}
