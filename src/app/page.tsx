import { Navbar } from "@/components/Navbar";
import { ScrollProgress } from "@/components/ScrollProgress";
import { ScrollToTop } from "@/components/ScrollToTop";
import { Footer } from "@/components/Footer";
import { Hero } from "@/sections/Hero";
import { About } from "@/sections/About";
import { Skills } from "@/sections/Skills";
import Projects from "@/sections/Projects";
import { Contact } from "@/sections/Contact";
import { Education } from "@/sections/Education";
import { Certifications } from "@/sections/Certifications";
import { Experience } from "@/sections/Experience";
import { Honors } from "@/sections/Honors";
import { Leadership } from "@/sections/Leadership";
import { Interests } from "@/sections/Interests";
import Terminal from "@/sections/Terminal";
import SocialProof from "@/sections/SocialProof";
import { Faq } from "@/sections/Faq";
import { getFaqSchema, getProfilePageSchema } from "@/lib/seo";
import { getSiteUrl, PORTRAIT_PATH } from "@/lib/site";
import { getSeason } from "@/lib/calendar";

export default function Home() {
  const avatarUrl = PORTRAIT_PATH;
  const siteUrl = getSiteUrl();
  const now = new Date();
  const fallbackYear = now.getFullYear();
  const fallbackSeason = getSeason(now.getMonth());

  return (
    <div className="font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            getProfilePageSchema(siteUrl, `${siteUrl}${PORTRAIT_PATH}`),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getFaqSchema(siteUrl)),
        }}
      />
      <ScrollProgress />
      <Navbar />
      <main id="main-content" tabIndex={-1} className="relative focus:outline-none">
        <Hero
          avatarUrl={avatarUrl}
          fallbackYear={fallbackYear}
          fallbackSeason={fallbackSeason}
        />
        <SocialProof />
        <Terminal />
        <About avatarUrl={avatarUrl} />
        <Interests />
        <Skills />
        <Education />
        <Experience />
        <Projects />
        <Certifications />
        <Honors />
        <Leadership />
        <Contact avatarUrl={avatarUrl} />
        <Faq />
      </main>
      <ScrollToTop />
      <Footer />
    </div>
  );
}
