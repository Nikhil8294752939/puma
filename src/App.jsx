import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/hero";
import FeatureText from "./components/FeatureText/FeatureText";
import ProductCatalog from "./components/ProductCatalog/ProductCatalog";
import SportsGrid from "./components/SportsGrid/SportsGrid";
import Footer from "./components/Footer/Footer";
function App() {
  return (
    <>
      <Navbar />

      {/* HERO 1 – EXISTING (UNCHANGED) */}
      <Hero />

  <div className="hero-divider"></div>

      {/* HERO 2 – NEW (BELOW FIRST) */}
      <Hero
        backgroundImage="/images/2.webp"  // <-- you add image
        logoText="OFFICIAL TEAM KIT PARTNER"
        title={"BACK IN BLUE.\nBUILT TO WIN."}
        subtitle=""   // optional
        offer="2026 PUMA X DELHI CAPITALS REPLICA JERSEY"
        note=""       // optional
        primaryBtn="FOR HER"
        secondaryBtn="FOR HIM"
      />
       <FeatureText />
       <ProductCatalog />
       <SportsGrid /> 
<Footer />
    </>
  );
}

export default App;
