import Header from "@/components/header";
import Hero from "@/components/hero";
import About from "@/components/about";
import Skills from "@/components/skills";
import Projects from "@/components/projects";
import Collaborations from "@/components/collaborations";
import Articles from "@/components/articles";
import Contact from "@/components/contact";
import Footer from "@/components/footer";
import Organizations from "@/components/organizations";
import Achievements from "@/components/achievements";
import Speaking from "@/components/speaking";
import Certifications from "@/components/certifications";

export default function Home() {
  return (
    <>
      <Header />
      <main className="bg-background">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Achievements />
        <Speaking />
        <Certifications />
        {/* <Collaborations /> */}
        {/* <Organizations /> */}
        <Articles />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
