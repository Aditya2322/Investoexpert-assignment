import Header from "@/components/Header/Header";
import Hero from "@/components/Hero/Hero";
import TrustedDevelopers from "@/components/TrustedDevelopers/TrustedDevelopers";
import FeaturedProjects from "@/components/FeaturedProjects/FeaturedProjects";
import Markets from "@/components/Markets/Markets";
import Insights from "@/components/Insights/Insights";
import Awards from "@/components/Awards/Awards";
import Consultation from "@/components/Consultation/Consultation";
import WhyUs from "@/components/WhyUs/WhyUs";
import Presence from "@/components/Presence/Presence";
import Testimonials from "@/components/Testimonials/Testimonials";
import Events from "@/components/Events/Events";
import Journey from "@/components/Journey/Journey";
import Values from "@/components/Values/Values";
import DreamHome from "@/components/DreamHome/DreamHome";
import Faq from "@/components/Faq/Faq";
import Footer from "@/components/Footer/Footer";
import { MODES, PROPERTY_TYPES, type SearchQuery } from "@/types/search";

type Params = Promise<Record<string, string | string[] | undefined>>;

function pick<T extends string>(value: unknown, allowed: readonly T[]): T {
  return allowed.includes(value as T) ? (value as T) : allowed[0];
}

// Server Component. Reading searchParams opts this route into per-request SSR.
export default async function HomePage({ searchParams }: { searchParams: Params }) {
  const params = await searchParams;
  const query: SearchQuery = {
    mode: pick(params.mode, MODES),
    type: pick(params.type, PROPERTY_TYPES),
    q: typeof params.q === "string" ? params.q.trim().slice(0, 100) : "",
  };

  return (
    <>
      <Header />
      <main>
        <Hero query={query} searched={params.mode !== undefined} />
        <TrustedDevelopers />
        <FeaturedProjects />
        <Markets />
        <Insights />
        <Awards />
        <Consultation />
        <WhyUs />
        <Presence />
        <Testimonials />
        <Events />
        <Journey />
        <Values />
        <DreamHome />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
