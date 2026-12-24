import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import Brands from "./sections/Brands";
import About from "./sections/About";
import Work from "./sections/Work";
import Services from "./sections/Services";
import Contact from "./sections/Contact";

function App() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#080808] text-white">
      <Navbar />

      <Hero />

      <Brands />

      <About />

      <Work />

      <Services />

     <Contact />
     
    </main>
  );
}

export default App;