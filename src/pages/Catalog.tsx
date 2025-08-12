import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { categories, products as staticProducts, formatINR } from "@/data/products";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Helmet } from "react-helmet-async";
import { supabase } from "@/integrations/supabase/client";

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

export default function Catalog() {
  const navigate = useNavigate();
  const q = useQuery();
  const search = (q.get("q") || "").toLowerCase();
  const cat = (q.get("category") || "") as string;

  const [dbProducts, setDbProducts] = useState<any[]>([]);

  useEffect(() => {
    supabase
      .from("products")
      .select("*")
      .then(({ data }) => setDbProducts((data as any[]) || []));
  }, []);

  const source = dbProducts.length ? dbProducts : staticProducts;

  const filtered = useMemo(() => {
    return source.filter((p: any) => {
      const bySearch = search
        ? p.name.toLowerCase().includes(search) || String(p.category).replace(/-/g, " ").includes(search)
        : true;
      const byCat = cat ? String(p.category) === cat : true;
      return bySearch && byCat;
    });
  }, [search, cat, source]);

  const onSearch: React.FormEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const text = String(fd.get("q") || "");
    navigate(`/catalog?q=${encodeURIComponent(text)}${cat ? `&category=${cat}` : ""}`);
  };

  return (
    <main className="container mx-auto py-10">
      <Helmet>
        <title>Catalog | Crickedions Sports</title>
        <meta name="description" content="Browse premium cricket bats, balls, pads, gloves, bags, and protective gear." />
        <link rel="canonical" href="/catalog" />
      </Helmet>

      <h1 className="font-display text-3xl mb-4">Catalog</h1>

      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <Button
              key={c.slug}
              variant={c.slug === cat ? "default" : "secondary"}
              onClick={() => navigate(`/catalog?category=${c.slug}${search ? `&q=${encodeURIComponent(search)}` : ""}`)}
            >
              {c.name}
            </Button>
          ))}
          {cat && (
            <Button variant="ghost" onClick={() => navigate(`/catalog${search ? `?q=${encodeURIComponent(search)}` : ""}`)}>
              Clear category
            </Button>
          )}
        </div>

        <form onSubmit={onSearch} className="w-full md:w-80">
          <Input name="q" defaultValue={search} placeholder="Search products..." />
        </form>
      </div>

      <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p: any) => (
          <Card key={p.id} className="overflow-hidden animate-enter">
            <img src={p.images?.[0]} alt={`${p.name} image`} loading="lazy" className="h-44 w-full object-cover" />
            <CardHeader>
              <CardTitle className="text-lg">{p.name}</CardTitle>
            </CardHeader>
            <CardContent className="flex items-center justify-between">
              <span className="font-semibold text-primary">{formatINR(Number(p.price))}</span>
              <Button onClick={() => navigate(`/product/${p.slug}`)}>View</Button>
            </CardContent>
          </Card>
        ))}
      </section>

      {filtered.length === 0 && (
        <p className="text-muted-foreground mt-10">No products match your search. Try a different keyword.</p>
      )}
    </main>
  );
}
