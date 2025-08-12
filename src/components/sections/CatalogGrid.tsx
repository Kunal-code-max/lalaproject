import { categories } from "@/data/products";
import { useNavigate } from "react-router-dom";

export default function CatalogGrid() {
  const navigate = useNavigate();
  return (
    <section className="container mx-auto py-12">
      <header className="mb-6">
        <h2 className="font-display text-3xl">Explore Our Catalog</h2>
        <p className="text-muted-foreground">Premium equipment for every player.</p>
      </header>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((c) => (
          <button
            key={c.slug}
            onClick={() => navigate(`/catalog?category=${c.slug}`)}
            className="group overflow-hidden rounded-lg border bg-card text-left shadow-sm hover-scale"
          >
            <img src={c.image} alt={`${c.name} category image`} loading="lazy" className="h-44 w-full object-cover" />
            <div className="p-4">
              <h3 className="font-medium group-hover:text-primary transition-colors">{c.name}</h3>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
