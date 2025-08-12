import { Facebook, Instagram, Linkedin, Twitter, Youtube } from "lucide-react";

const socials = [
  { name: "Facebook", icon: Facebook, href: "https://facebook.com/crickedionssports" },
  { name: "Instagram", icon: Instagram, href: "https://www.instagram.com/crickedionssports" },
  { name: "YouTube", icon: Youtube, href: "https://www.youtube.com/@crickedionssports" },
  { name: "LinkedIn", icon: Linkedin, href: "https://www.linkedin.com/company/crickedionssports" },
  { name: "Twitter", icon: Twitter, href: "https://twitter.com/crickedions" },
];

const shippingPartners = [
  
  { name: "ANHL", img: "src/assets/abnhsl.jpg" },
  { name: "BLUEDART", img: "src/assets/bluedart.jpg" },
  { name: "SAFE", img: "src/assets/safeexpress.jpg" },
  { name: "NITCO", img: "src/assets/nitco.jpg" },
  
];


export default function Footer() {
  return (
    <footer className="border-t bg-foreground text-background">
      <div className="container mx-auto py-10">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <h3 className="font-display text-xl mb-3">Crickedions Sports</h3>
            <p className="text-sm text-background/80">
              Manufacturer & supplier of premium cricket equipment.
            </p>
            <div className="mt-4 space-y-1 text-sm">
              <p>📞 +91 8445772995 | +91 8077961295</p>
              <p>📧 crickedionssports@gmail.com</p>
              <p>📍 Meerut, Uttar Pradesh, India</p>
            </div>
          </div>

          <div>
            <h4 className="font-medium tracking-wide">Shipping Partners</h4>
           <div className="mt-3 flex flex-wrap gap-4 items-center">
  {shippingPartners.map((sp) => (
    <img
      key={sp.name}
      src={sp.img}
      alt={sp.name}
      title={sp.name}
      className="h-8 object-contain"
    />
  ))}
</div>

            <h4 className="mt-6 font-medium tracking-wide">Find us on</h4>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-background/10 hover:bg-background/20 transition"
                  aria-label={s.name}
                >
                  <s.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-background/20 pt-6 text-xs text-background/60">
          © {new Date().getFullYear()} Crickedions Sports. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
