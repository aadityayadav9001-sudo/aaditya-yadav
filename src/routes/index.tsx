import { createFileRoute } from "@tanstack/react-router";

import { Contact } from "@/components/site/Contact";
import { BackToTop, Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { About, Achievements, Projects, Services, Skills } from "@/components/site/Sections";

const TITLE = "Aaditya Yadav — Computer Science Engineering Student & Developer";
const DESCRIPTION =
  "Portfolio of Aaditya Yadav, B.E. Computer Science and Engineering student at KPRIET: projects, skills, hackathon win and certifications.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Services />
        <Achievements />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
