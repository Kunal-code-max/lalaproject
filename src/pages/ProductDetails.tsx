import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { products as staticProducts, formatINR } from "@/data/products";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Helmet } from "react-helmet-async";

export default function ProductDetails() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [dbProduct, setDbProduct] = useState<any | null>(null);

  useEffect(() => {
    if (!slug) return;

    fetch(`http://localhost:8080/api/products/${slug}`) // Your Spring Boot endpoint
      .then((res) => {
        if (!res.ok) throw new Error("Product not found");
        return res.json();
      })
      .then((data) => setDbProduct(data))
      .catch(() => setDbProduct(null));
  }, [slug]);

  const product = dbProduct || staticProducts.find((p) => p.slug === slug);

  if (!product) {
    return (
      <main className="container mx-auto py-16">
        <p>Product not found.</p>
        <Button className="mt-4" onClick={() => navigate(-1)}>Go Back</Button>
      </main>
    );
  }

  return (
    <main className="container mx-auto py-10">
      <Helmet>
        <title>{product.name} | Crickedions Sports</title>
        <meta name="description" content={product.description} />
        <link rel="canonical" href={`/product/${product.slug}`} />
      </Helmet>

      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          <div className="grid grid-cols-1 gap-3">
            {product.images.map((src, i) => (
              <Card key={i} className="overflow-hidden">
                <img src={src} alt={`${product.name} image ${i + 1}`} loading="lazy" className="w-full object-cover" />
              </Card>
            ))}
          </div>
        </div>

        <div>
          <h1 className="font-display text-3xl">{product.name}</h1>
          <p className="mt-2 text-primary font-semibold">{formatINR(product.price)}</p>

          <section className="mt-6 space-y-4">
            <article>
              <h2 className="font-medium">Description</h2>
              <p className="text-muted-foreground mt-1">{product.description}</p>
            </article>

            {product.sizes && (
              <article>
                <h2 className="font-medium">Available sizes/specs</h2>
                <p className="text-muted-foreground mt-1">{product.sizes.join(", ")}</p>
              </article>
            )}

            {product.material && (
              <article>
                <h2 className="font-medium">Material info</h2>
                <p className="text-muted-foreground mt-1">{product.material}</p>
              </article>
            )}

            {product.warranty && (
              <article>
                <h2 className="font-medium">Warranty details</h2>
                <p className="text-muted-foreground mt-1">{product.warranty}</p>
              </article>
            )}

            <article>
              <h2 className="font-medium">Customer reviews</h2>
              <p className="text-muted-foreground mt-1">Reviews coming soon.</p>
            </article>
          </section>
        </div>
      </div>
    </main>
  );
}
