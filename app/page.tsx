import { Hero } from "./components/Hero";
import { Philosophy } from "./components/Philosophy";
import { Journey } from "./components/Journey";
import { Projects } from "./components/Projects";
import { Footer } from "./components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Hero Section */}
      <Hero />

      {/* Philosophy Section */}
      <Philosophy />

      {/* Journey Section */}
      <Journey />

      {/* Projects Section */}
      <Projects />

      {/* Footer */}
      <Footer />
    </div>
  );
}
