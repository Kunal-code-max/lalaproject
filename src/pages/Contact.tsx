import { Helmet } from "react-helmet-async";

export default function Contact() {
  return (
    <main className="container mx-auto py-10">
      <Helmet>
        <title>Contact | Crickedions Sports</title>
        <meta name="description" content="Reach Crickedions Sports for orders, partnerships, and support." />
        <link rel="canonical" href="/contact" />
      </Helmet>

      <h1 className="font-display text-3xl mb-6">Contact</h1>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <p>Phone: <a className="story-link" href="tel:+918445772995">+91 8445772995</a> | <a className="story-link" href="tel:+918077961295">+91 8077961295</a></p>
          <p>Email: <a className="story-link" href="mailto:crickedionssports@gmail.com">crickedionssports@gmail.com</a></p>
          <p>Address: Meerut, Uttar Pradesh, India</p>
        </div>
        <div>
          <p className="text-muted-foreground">For product enquiries and distribution, reach us via phone or email. We'll get back within 24–48 hours.</p>
        </div>
      </div>
    </main>
  );
}
