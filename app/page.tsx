import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import DarkVeil from "@/components/DarkVeil";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Layout, PageContainer } from "@/components/layout";
import { Services } from "@/components/services";
import { about, services } from "@/lib/data";

export default function HomePage() {
  return (
    <Layout>
      <Header />

      <main className="flex-1">
        <Hero />

        <PageContainer id="services" className="pt-28 md:pt-36">
          <Services categories={services} />
        </PageContainer>

        <PageContainer id="about" className="bg-chalk">
          <About about={about} />
        </PageContainer>

        <PageContainer id="contact" className="relative overflow-hidden bg-brand-deep text-white">
          {/* Animated WebGL veil behind the contact content; it pauses when offscreen. */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <DarkVeil
              color="#ffcb18"
              opacity={0.8}
              brightness={1.2}
              fade={0.3}
              speed={0.4}
              glow={0.5}
            />
          </div>
          <Contact />
        </PageContainer>
      </main>

      <Footer />
    </Layout>
  );
}
