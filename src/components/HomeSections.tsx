import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Experience } from "@/components/Experience";
import { Explore } from "@/components/Explore";
import { Cta } from "@/components/Cta";
import { Footer } from "@/components/Footer";

// Hiring portfolio home: who I am, where I've worked, the work you can open, how to reach me.
export function HomeSections() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Experience />
        <Explore />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
