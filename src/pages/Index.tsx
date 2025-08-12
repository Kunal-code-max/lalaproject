import Hero from "@/components/sections/Hero";
import CatalogGrid from "@/components/sections/CatalogGrid";
import { Helmet } from "react-helmet-async";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Crickedions Sports | Premium Cricket Gear in Meerut</title>
        <meta name="description" content="Manufacturer & supplier of premium cricket bats, balls, gloves, pads, bags, and protective gear." />
        <link rel="canonical" href="/" />
      </Helmet>
      <Hero />
      <CatalogGrid />
    </>
  );
};

export default Index;
