import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CookieBanner } from "@/components/CookieBanner";
import { ContactClient } from "@/components/ContactClient";
import { SplitBlurText } from "@/components/SplitBlurText";

export const metadata = {
  title: "Contact Vantara | Join Our Mission to Protect Wildlife",
  description:
    "Have a question, idea, or wish to help animals in need? Get in touch with Vantara for general, media, and career inquiries.",
};

export default function ContactUsPage() {
  return (
    <div className="min-h-screen bg-[#FBF8F2] text-[#1E1916]">
      <Navbar />
      <section className="bg-[#0B2B22] px-6 pb-16 pt-36 text-[#FBF8F2] md:px-14">
        <div className="mx-auto max-w-[1360px]">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#D8C8B0]">Contact Us</p>
          <SplitBlurText
            as="h1"
            text="Have a question, idea, or wish to help animals in need? Get in touch and be part of our mission — because every life matters."
            mode="word"
            staggerMs={45}
            immediate
            className="mt-3 max-w-3xl font-display text-[38px] leading-[1.06] md:text-[54px]"
          />
        </div>
      </section>
      <ContactClient />
      <Footer />
      <CookieBanner />
    </div>
  );
}

