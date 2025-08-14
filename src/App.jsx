import "./index.css";
import { Navbar } from "./components/navbar";
import { HeroSection } from "./components/herosection";
import { About } from "./components/about";
import { Service } from "./components/service";
import { WorkProcess } from "./components/workprocess";
import { ClientPartners } from "./components/clientpartners";
import { Footer } from "./components/footer";

function App() {
  return (
    <section className="bg-[#fdfdfd]">
      <Navbar />
      <main className="min-h-screen flex flex-col justify-center items-center">
        <HeroSection />
      </main>
      <About />
      <Service />
      <WorkProcess />
      <ClientPartners />
      <Footer />
    </section>
  );
}

export default App;
