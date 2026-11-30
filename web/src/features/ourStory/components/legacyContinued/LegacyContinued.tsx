import SectionEyebrow from "@/components/ui/SectionEyebrow";
import SectionHeading from "@/components/ui/SectionHeading";
import Container from "@/components/ui/Container";
import Reveal from "@/components/animations/Reveal";

const LegacyContinued = () => {
  return (
    <section
      id="legacy-continued"
      className="relative isolate overflow-hidden bg-aepy-cream py-10 sm:py-14 lg:py-18"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <Reveal className="order-1 lg:order-2" direction="right">
            <div className="relative mx-auto w-full max-w-xl">
              <div
                aria-hidden="true"
                className="absolute -right-4 -top-5 h-40 w-40 rounded-full bg-aepy-orange/70 sm:h-56 sm:w-56"
              />
              <div className="relative z-10 overflow-hidden rounded-4xl border-8 border-white shadow-aepy-chocolate">
                <img
                  src="/images/original/story/modern-production.png"
                  alt="Farshid P.K. and Firoz P.K. carrying forward the A P Bakery family business"
                  className="aspect-4/3 w-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </Reveal>

          <div className="order-2 relative z-10 lg:order-1">
            <Reveal direction="up" delay={0.1}>
              <SectionEyebrow className="mb-4">
                A Legacy Continued
              </SectionEyebrow>

              <SectionHeading as="h2">
                A Tradition Passed Down Through{" "}
                <span className="text-aepy-orange">Generations.</span>
              </SectionHeading>
            </Reveal>

            <Reveal direction="up" delay={0.2}>
              <div className="mt-6 space-y-5 text-base leading-7 text-aepy-chocolate/80 sm:text-lg sm:leading-8">
                <p>
                  The legacy of A.P. Mahamood continues through the next
                  generation.
                </p>

                <p>
                  Today,{" "}
                  <strong className="font-semibold text-aepy-chocolate">
                    Farshid P.K. and Firoz P.K.
                  </strong>{" "}
                  lead the business, carrying forward the values and traditions
                  that have been part of AEPY Bakery since the beginning.
                </p>

                <p>
                  With a deep interest in the business and a commitment to its
                  continued growth, they remain closely involved in its
                  day-to-day operations and work towards building on the
                  foundation their father created.
                </p>

                <p>
                  What began as a small bakery in 1965 continues to grow,
                  bringing the familiar taste and warmth of A P Bakery to new
                  generations — while keeping alive the spirit of dedication,
                  care and passion that started it all.
                </p>
              </div>
            </Reveal>

            {/* Heritage badge */}
            <Reveal direction="up" delay={0.3}>
              <div className="mt-8 flex items-center gap-4">
                <span
                  aria-hidden="true"
                  className="h-px w-8 shrink-0 bg-aepy-orange sm:w-12"
                />

                <div className="rounded-full border border-aepy-orange px-5 py-3 text-center">
                  <p className="text-xs font-bold tracking-[0.16em] text-aepy-chocolate sm:text-sm">
                    CRAFTED WITH CARE
                    <span className="mx-2 text-aepy-orange">·</span>
                    SINCE 1965
                  </p>
                </div>

                <span
                  aria-hidden="true"
                  className="h-px w-8 shrink-0 bg-aepy-orange sm:w-12"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default LegacyContinued;
