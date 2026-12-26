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
import { profile } from "@/data/resume";
import { getGithubUsernameFromUrl } from "@/lib/github";
import Terminal from "@/sections/Terminal";
import SocialProof from "@/sections/SocialProof";
import { Faq } from "@/sections/Faq";
import { getFaqSchema, getProfilePageSchema } from "@/lib/seo";
import { getSiteUrl } from "@/lib/site";

export default function Home() {
  const githubUsername = getGithubUsernameFromUrl(profile.github);
  const avatarUrl = `https://avatars.githubusercontent.com/${githubUsername}?size=512&v=4`;
  const siteUrl = getSiteUrl();

  return (
    <div className="font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            getProfilePageSchema(siteUrl, `${siteUrl}/avatar`),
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
        <Hero avatarUrl={avatarUrl} />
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
