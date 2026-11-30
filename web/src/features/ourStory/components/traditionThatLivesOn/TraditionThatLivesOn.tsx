import { Users, Store } from "lucide-react";
import { LuCroissant } from "react-icons/lu";

import Container from "@/components/ui/Container";
import SectionEyebrow from "@/components/ui/SectionEyebrow";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/animations/Reveal";

const highlights = [
  {
    icon: Users,
    title: "The People Behind the Bakery",
    description:
      "A dedicated team that works with the same care and commitment that started it all.",
  },
  {
    icon: LuCroissant,
    title: "The Familiar Taste",
    description:
      "A wide range of freshly baked breads, cakes, snacks and sweets, enjoyed by generations.",
  },
  {
    icon: Store,
    title: "A Bakery That Continues to Grow",
    description:
      "From a single bakery to multiple outlets, we keep growing while staying true to our roots.",
  },
];

const TraditionThatLivesOn = () => {
  return (
    <section
      id="tradition-that-lives-on"
      className="relative isolate overflow-hidden bg-aepy-cream py-10 sm:py-14 lg:py-18"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal direction="left">
            <div className="relative mx-auto aspect-4/3 w-full max-w-xl sm:aspect-5/4 lg:aspect-square">
              {/* Decorative orange circle */}
              <div
                aria-hidden="true"
                className="absolute right-[8%] top-[2%] aspect-square w-[42%] rounded-full bg-aepy-orange/70"
              />

              {/* Main team image */}
              <div
                className="absolute right-[3%] top-[7%] z-10 h-[62%] w-[88%] -rotate-3 overflow-hidden rounded-4xl 
              border-6 md:border-8 border-aepy-cream shadow-[0_18px_35px_rgba(75,46,34,0.16)] transition-transform duration-500 
              hover:rotate-0 sm:rounded-[2.5rem]"
              >
                <img
                  src="/images/original/manufacturing/manufacturing-enquiry-placeholder.png"
                  alt="The people behind A P Bakery"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>

              {/* Product image */}
              <div
                className="absolute bottom-[8%] left-[2%] z-20 h-[44%] w-[48%] rotate-[-5deg] overflow-hidden rounded-[1.75rem] 
              border-6 md:border-8 border-aepy-cream shadow-[0_18px_35px_rgba(75,46,34,0.18)] transition-transform duration-500 
              hover:rotate-0 sm:rounded-[2.25rem]"
              >
                <img
                  src="/images/original/categories/kadak.png"
                  alt="A selection of A P Bakery products"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>

              {/* Outlet image */}
              <div
                className="absolute bottom-0 right-[3%] z-30 h-[40%] w-[54%] rotate-[4deg] overflow-hidden rounded-[1.75rem] 
              border-6 md:border-8 border-aepy-cream shadow-[0_18px_35px_rgba(75,46,34,0.18)] transition-transform duration-500 
              hover:rotate-0 sm:rounded-[2.25rem]"
              >
                <img
                  src="/images/original/outlets/aepy-store-placeholder.png"
                  alt="An A P Bakery outlet"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </Reveal>

          <div className="relative z-10">
            <Reveal direction="up" delay={0.1}>
              <SectionEyebrow className="mb-4">
                A Tradition That Lives On
              </SectionEyebrow>

              <SectionHeading
                as="h2"
                headingColor="chocolate"
                className="max-w-2xl"
              >
                From 1965 to Today, Our Story{" "}
                <span className="text-aepy-orange">Continues.</span>
              </SectionHeading>
            </Reveal>

            <Reveal direction="up" delay={0.2}>
              <div className="mt-6 space-y-5 text-base leading-7 text-aepy-chocolate/80 sm:text-lg sm:leading-8">
                <p className="mt-6 max-w-xl text-base leading-relaxed text-aepy-chocolate/80 sm:text-lg">
                  What began as a small bakery in 1965 has grown into a trusted
                  and much-loved name, thanks to the people, the products and
                  the community that continue to be a part of our journey.
                </p>
              </div>
            </Reveal>
            {/* Highlights */}
            <div className="mt-8 space-y-5 sm:mt-10">
              {highlights.map((item, index) => {
                const Icon = item.icon;

                return (
                  <Reveal key={item.title}>
                    <div
                      className={`flex items-start gap-4  sm:gap-5 ${
                        index !== highlights.length - 1
                          ? "border-b border-aepy-caramel/60 pb-5"
                          : ""
                      }`}
                    >
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-aepy-caramel/40 sm:h-16 sm:w-16">
                        <Icon
                          aria-hidden="true"
                          className="h-7 w-7 text-aepy-burnt sm:h-8 sm:w-8"
                          strokeWidth={1.6}
                        />
                      </div>

                      {/* Text */}
                      <div className="flex-1 pt-1">
                        <h3 className="text-lg font-semibold text-aepy-chocolate sm:text-xl">
                          {item.title}
                        </h3>

                        <p className="mt-1.5 text-sm leading-relaxed text-aepy-chocolate/75 sm:text-base">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </Container>

      {/* Soft curved bottom transition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 left-[-5%] h-24 w-[110%] rounded-[50%] bg-aepy-hero sm:-bottom-20 sm:h-32"
      />
    </section>
  );
};

export default TraditionThatLivesOn;
