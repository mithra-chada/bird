import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CookieBanner } from "@/components/CookieBanner";
import { ResourcesClient } from "@/components/ResourcesClient";
import { SplitBlurText } from "@/components/SplitBlurText";

export const metadata = {
  title: "Wildlife Rescue Resources | Vantara Insights & Updates",
  description:
    "Insights, discoveries, peer-reviewed research papers, conservation partnerships, and media releases from Vantara.",
};

export default function ResourcesPage() {
  return (
    <div className="min-h-screen bg-[#FBF8F2] text-[#1E1916]">
      <Navbar />
      <section className="bg-[#0B2B22] px-6 pb-16 pt-36 text-[#FBF8F2] md:px-14">
        <div className="mx-auto max-w-[1360px]">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#D8C8B0]">Resource Hub</p>
          <SplitBlurText
            as="h1"
            text="Insights, Discoveries, and Evolution in Wildlife"
            mode="word"
            staggerMs={70}
            immediate
            className="mt-3 max-w-3xl font-display text-[42px] leading-[1.03] md:text-[60px]"
          />
        </div>
      </section>
      <ResourcesClient />
      <Footer />
      <CookieBanner />
    </div>
  );
}

