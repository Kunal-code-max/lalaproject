import { NavLink, useNavigate } from "react-router-dom";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import HeaderAuthButtons from "./HeaderAuthButtons";
import ThemeToggle from "./ThemeToggle";

const LOGO_SRC = "/lovable-uploads/904a1604-0e40-4b49-b57d-97237dc318bb.png";

function HeaderInner({ navigate }: { navigate: ReturnType<typeof useNavigate> }) {
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      setUserEmail(session?.user?.email ?? null);
      if (session?.user) {
        const { data } = await supabase
          .from("user_roles")
          .select("role")
          .eq("user_id", session.user.id);
        setIsAdmin((data || []).some((r) => r.role === "admin"));
      } else {
        setIsAdmin(false);
      }
    });

    supabase.auth.getSession().then(({ data: { session } }) => {
      setUserEmail(session?.user?.email ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const onSubmit: React.FormEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const q = String(formData.get("q") || "").trim();
    if (q.length) {
      navigate(`/catalog?q=${encodeURIComponent(q)}`);
    } else {
      navigate(`/catalog`);
    }
  };

  const linkCls = ({ isActive }: { isActive: boolean }) =>
    `px-3 py-2 rounded-md text-sm font-medium ${
      isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
    }`;

  const categories = [
    {
      name: "Cricket Bats",
      slug: "cricket-bats",
      subcategories: [
        { name: "Kashmir Willow Bat", slug: "kashmir-willow-bats" },
        { name: "English Willow Bat", slug: "english-willow-bat" },
        { name: "Mongoose Bat", slug: "mongoose-bat" },
        { name: "Scoop Bat", slug: "scoop-bat" },
        { name: "Plastic Bat", slug: "plastic-bat" },
      ],
    },
    {
      name: "Balls",
      slug: "balls",
      subcategories: [
        { name: "Leather Ball", slug: "leather-ball" },
        { name: "Tennis Ball", slug: "tennis-ball" },
        { name: "Plastic Ball", slug: "plastic-balls" },
        { name: "Synthetic Ball", slug: "synthetic-ball" },
        { name: "Jumper Ball", slug: "jumper-ball" },
      ],
    },
    {
      name: "Gloves",
      slug: "gloves",
      subcategories: [
        { name: "Wicket Keeping Gloves", slug: "wicket-keeping-gloves" },
        { name: "PVC Dotted Gloves", slug: "pvc-dotted-gloves" },
        { name: "Batting Gloves", slug: "batting-gloves" },
        { name: "Inner Gloves", slug: "inner-gloves" },
        { name: "Catching Gloves", slug: "catching-gloves" },
      ],
    },
    {
      name: "Pads",
      slug: "pads",
      subcategories: [
        { name: "Wicket keeping Leg Guard", slug: "wicket-keeping-leg-guard" },
        { name: "Batting Leg Guard", slug: "batting-leg-guard" },
      ],
    },
    {
      name: "Shoes",
      slug: "shoes",
      subcategories: [{ name: "Cricket Shoes", slug: "cricket-shoes" }],
    },
    {
      name: "Helmets",
      slug: "helmets",
      subcategories: [{ name: "Helmet", slug: "helmet" }],
    },
    {
      name: "Accessories",
      slug: "accessories",
      subcategories: [
        { name: "Sunglasses", slug: "sunglasses" },
        { name: "Bat Covers", slug: "bat-covers" },
        { name: "Bat Oils", slug: "bat-oils" },
        { name: "Bat Care Kits", slug: "bat-care-kits" },
        { name: "Grip-Cone", slug: "grip-cone" },
        { name: "Cricket Hammer", slug: "cricket-hammer" },
        { name: "Bat Handle Grip", slug: "bat-handle-grip" },
        { name: "Bat Gauge", slug: "bat-gauge" },
      ],
    },
    {
      name: "Training Equipment",
      slug: "training-equipment",
      subcategories: [
        { name: "Stump", slug: "stump" },
        { name: "Miniature Bat", slug: "miniature-bat" },
        { name: "Badminton Rackets", slug: "badminton-rackets" },
        { name: "Cone Marker", slug: "cone-marker" },
        { name: "Cricket Batting Tee", slug: "cricket-batting-tee" },
        { name: "Arm Ball Thrower", slug: "arm-ball-thrower" },
      ],
    },
    {
      name: "Sportswear",
      slug: "sportswear",
      subcategories: [
        { name: "Socks", slug: "socks" },
        { name: "Cap", slug: "cap" },
        { name: "Umpire Hat", slug: "umpire-hat" },
        { name: "Finger Sleeves", slug: "finger-sleeves" },
        { name: "Head Band", slug: "head-band" },
        { name: "Bandana", slug: "bandana" },
      ],
    },
    {
      name: "Bags",
      slug: "bags",
      subcategories: [
        { name: "Duffle Kit Bag", slug: "duffle-kit-bag" },
        { name: "Backpacks", slug: "backpack-kit-bag" },
        { name: "Wheelie Kit Bag", slug: "wheelie-kit-bag" },
      ],
    },
    {
      name: "Others",
      slug: "others",
      subcategories: [],
    },
  ];

  return (
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur">
      <div className="container mx-auto flex h-16 items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <a href="/" className="flex items-center gap-2">
            <img
              src={LOGO_SRC}
              alt="Crickedions Sports logo"
              className="h-10 w-10 object-contain rounded-full"
              loading="eager"
            />
            <span className="font-display text-lg font-semibold tracking-wide">
              Crickedions Sports
            </span>
          </a>
        </div>

        {/* Nav */}
        <nav className="hidden md:flex items-center gap-1">
          <NavLink to="/" end className={linkCls}>
            Home
          </NavLink>

          {/* Multi-level Catalog dropdown */}
          <div className="relative group">
            <NavLink to="/catalog" className={linkCls}>
              Catalog
              <svg
                stroke="currentColor"
                fill="none"
                strokeWidth={2}
                viewBox="0 0 24 24"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="ml-1 inline-block h-4 w-4 transition-transform group-hover:rotate-180"
                xmlns="http://www.w3.org/2000/svg"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </NavLink>

            <div className="absolute left-0 top-full mt-1 w-56 bg-white dark:bg-gray-900 shadow-lg rounded-md overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 ease-in-out z-50 max-h-96 overflow-y-auto">
              {categories.map((cat) => (
                <div key={cat.slug} className="relative">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedCategory(
                        expandedCategory === cat.slug ? null : cat.slug
                      )
                    }
                    className="flex items-center justify-between w-full px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md"
                  >
                    {cat.name}
                    {cat.subcategories.length > 0 && (
                      <svg
                        stroke="currentColor"
                        fill="none"
                        strokeWidth={2}
                        viewBox="0 0 24 24"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className={`ml-2 h-4 w-4 transition-transform ${
                          expandedCategory === cat.slug ? "rotate-180" : ""
                        }`}
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    )}
                  </button>

                  {cat.subcategories.length > 0 &&
                    expandedCategory === cat.slug && (
                      <div className="pl-4 mt-1 space-y-1">
                        {cat.subcategories.map((sub) => (
                          <NavLink
                            key={sub.slug}
                            to={`/catalog?category=${sub.slug}`}
                            className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md"
                            onClick={() => setExpandedCategory(null)} // close on subcategory click
                          >
                            {sub.name}
                          </NavLink>
                        ))}
                      </div>
                    )}
                </div>
              ))}
            </div>
          </div>

          <NavLink to="/about" className={linkCls}>
            About Us
          </NavLink>
          <NavLink to="/contact" className={linkCls}>
            Contact
          </NavLink>
        </nav>

        {/* Right side: Search + Theme + Auth */}
        <div className="flex items-center gap-3">
          <form onSubmit={onSubmit} className="relative hidden sm:block w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              name="q"
              placeholder="Search products..."
              className="pl-9"
              aria-label="Search products by name or category"
            />
          </form>
          <ThemeToggle />
          <HeaderAuthButtons userEmail={userEmail} isAdmin={isAdmin} />
        </div>
      </div>
    </header>
  );
}

export default function Header() {
  const navigate = useNavigate();
  return <HeaderInner navigate={navigate} />;
}

function linkCls({ isActive }: { isActive: boolean }) {
  return `px-3 py-2 rounded-md text-sm font-medium ${
    isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
  }`;
}
