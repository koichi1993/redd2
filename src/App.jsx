// File: src/App.jsx
import Navbar from "./components/Navbar.jsx";
import Hero from "./sections/Hero.jsx";
import Concept from "./sections/Concept.jsx";
import Menu from "./sections/Menu.jsx";
import PopularDrinks from "./sections/PopularDrinks.jsx";
import Music from "./sections/Music.jsx";
import Private from "./sections/Private.jsx";
import Access from "./sections/Access.jsx";
import Footer from "./components/Footer.jsx";

function App() {
  return (
    <div className="app-root">
      <Navbar />

      {/* Add a bit of top padding so content below hero doesn't hide under the nav when you scroll to anchors later */}
      <div className="pt-16">
        <Hero />
        <Concept />
        <Menu />
        <PopularDrinks />
        <Music />
        <Private />
        <Access />
        <Footer />
      </div>
    </div>
  );
}

export default App;
