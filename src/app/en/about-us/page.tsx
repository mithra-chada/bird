import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CookieBanner } from "@/components/CookieBanner";
import { SplitBlurText } from "@/components/SplitBlurText";
import { ABOUT_FACILITIES, FOUNDER_QUOTES, SITE_ASSETS } from "@/data/vantara";

export const metadata = {
  title: "About Us",
  description:
    "Securing the future of wildlife through science-led care across RKTEWT and GZRRC in Jamnagar, India.",
};

const TEAM_DEPARTMENTS = ["All", "CEO", "Leadership", "Operations", "Animal Care", "Laboratory", "Support Functions"];

const FEATURED_LEADERS = [
  { name: "Shri. Vivaan Karani", dept: "CEO" },
  { name: "Mr. Aakash Pratap Singh", dept: "Leadership" },
  { name: "Mr. Ramakant Singru", dept: "Leadership" },
  { name: "Dr. Brij Kishor Gupta", dept: "Animal Care" },
  { name: "Mr. Arun Salatia", dept: "Operations" },
  { name: "Dr. Shamshad Alam", dept: "Laboratory" },
  { name: "Dr. Nikita Salian", dept: "Animal Care" },
  { name: "Dr. Samshul Ali", dept: "Animal Care" },
];

export default function AboutUsPage() {
  return (
    <div className="min-h-screen bg-[#FBF8F2] text-[#1E1916]">
      <Navbar />

      {/* Hero */}
      <section className="relative flex min-h-[68vh] items-end bg-[#0B2B22] px-6 pb-16 pt-36 text-[#FBF8F2] md:px-14">
        <img
          src={SITE_ASSETS.heroPoster}
          alt="Vantara Sanctuary Wildlife"
          className="absolute inset-0 h-full w-full object-cover opacity-45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B2B22] via-[#0B2B22]/55 to-black/35"
        />
        <div className="relative z-10 mx-auto w-full max-w-[1360px]">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#D8C8B0]">About Vantara</p>
          <SplitBlurText
            as="h1"
            text="Securing the Future of Wildlife Through Science Led Care"
            mode="word"
            staggerMs={70}
            immediate
            className="mt-3 max-w-3xl font-display text-[42px] leading-[1.03] md:text-[60px]"
          />
          <Link
            href="#visionary"
            className="btn-tactile mt-7 inline-flex h-11 items-center gap-2 rounded-full bg-[#FBF8F2] px-6 text-sm font-medium text-[#1E1916] hover:bg-[#EAE0D0]"
          >
            Learn more <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Founding Visionary */}
      <section id="visionary" className="bg-[#EAE0D0] px-6 py-20 md:px-14 md:py-28">
        <div className="mx-auto grid max-w-[1360px] gap-10 lg:grid-cols-12">
          <div className="rounded-2xl bg-[#FAF6EE] p-8 md:p-10 lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#70665E]">Founding Visionary</p>
            <h2 className="mt-2 font-display text-3xl text-[#1E1916] md:text-4xl">Shri. Dhirubhai Ambani</h2>
            <p className="mt-5 text-[15px] leading-[1.65] text-[#2F2924]">
              Shri. Dhirubhai Ambani transformed Jamnagar by establishing a refinery on once-barren land that had
              scarce drinking water. The land&apos;s green cover significantly increased. His visionary efforts to
              preserve India&apos;s natural heritage laid the foundation for Vantara. This legacy, carried forward by
              Shri. Mukesh Ambani, inspired Shri. Anant Ambani to create a place dedicated to conserving biodiversity
              and honouring wildlife.
            </p>
          </div>
          <div className="space-y-6 lg:col-span-6">
            {FOUNDER_QUOTES.slice().reverse().map((q) => (
              <div key={q.id} className="rounded-2xl bg-[#FAF6EE] p-8">
                <p className="text-[11px] font-semibold tracking-widest text-[#70665E]">{q.role}</p>
                <h3 className="mt-1 font-display text-2xl text-[#1E1916]">{q.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#2F2924]">{q.quote}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Highlights */}
      <section className="px-6 py-20 md:px-14">
        <div className="mx-auto max-w-[1360px]">
          <h2 className="font-display text-[40px] text-[#1E1916] md:text-[52px]">
            The Faces Behind Our Mission
          </h2>
          <div className="mt-6 flex flex-wrap gap-2">
            {TEAM_DEPARTMENTS.map((d) => (
              <span
                key={d}
                className={`rounded-full px-4 py-1.5 text-xs font-medium ${
                  d === "All"
                    ? "bg-[#1E1916] text-[#FBF8F2]"
                    : "border border-[#1E1916]/20 bg-white/60 text-[#1E1916]"
                }`}
              >
                {d}
              </span>
            ))}
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURED_LEADERS.map((person) => (
              <div key={person.name} className="rounded-2xl border border-[#1E1916]/10 bg-[#F3ECE0] p-6">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-[#70665E]">{person.dept}</p>
                <h3 className="mt-2 font-display text-2xl text-[#1E1916]">{person.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities to Nurture and Care */}
      <section className="bg-[#0B2B22] px-6 py-20 text-[#FBF8F2] md:px-14 md:py-28">
        <div className="mx-auto max-w-[1360px]">
          <h2 className="font-display text-[40px] leading-tight md:text-[52px]">
            Facilities to Nurture and Care
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {ABOUT_FACILITIES.map((fac) => (
              <article key={fac.title} className="rounded-2xl border border-white/12 bg-[#061E17] p-7">
                <h3 className="font-display text-2xl text-[#D8C8B0]">{fac.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#CFDAD5]">{fac.description}</p>
              </article>
            ))}
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-white/15 bg-white/5 p-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#D8C8B0]">Our Guiding Force</p>
              <h3 className="mt-1 font-display text-3xl">Reliance Foundation</h3>
            </div>
            <img src={SITE_ASSETS.relianceLogo} alt="Reliance Foundation" className="h-12 w-auto" />
          </div>
        </div>
      </section>

      <Footer />
      <CookieBanner />
    </div>
  );
}

