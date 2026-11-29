import { Wheat, UsersRound, Landmark } from "lucide-react";

import Container from "@/components/ui/Container";
import SectionEyebrow from "@/components/ui/SectionEyebrow";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/animations/Reveal";

const highlights = [
  {
    icon: Wheat,
    title: "Freshly",
    subtitle: "Baked",
  },
  {
    icon: UsersRound,
    title: "A Family",
    subtitle: "Legacy",
  },
  {
    icon: Landmark,
    title: "Growing with",
    subtitle: "Miraj",
  },
];

const GrowingWithMiraj = () => {
  return (
    <section
      id="growing-with-miraj"
      className="relative isolate overflow-hidden bg-aepy-cream py-10 sm:py-14 lg:py-18"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 xl:grid-cols-[0.95fr_1.05fr] xl:gap-16">
          {/* Left: Heritage image composition */}

          {/* Left: Larger heritage composition */}
          <Reveal
            direction="left"
            className="relative mx-auto w-full max-w-2xl"
          >
            <div className="relative mx-auto h-105 w-full max-w-140 sm:h-135 md:h-150 xl:h-170">
              {/* Decorative orange circle */}
              <div
                aria-hidden="true"
                className="absolute left-[8%] top-[8%] z-0 aspect-square w-[82%] rounded-full bg-aepy-orange/60"
              />

              {/* Vintage illustration frame */}
              <div className="absolute left-[2%] top-[5%] z-10 w-[96%] -rotate-3">
                <div className="border-[6px] border-aepy-caramel bg-aepy-cream p-2 shadow-aepy-chocolate sm:border-8 sm:p-3">
                  <img
                    src="/images/original/story/ghee-toast-illustration.png"
                    alt="A traditional A P Bakery illustration"
                    className="h-auto w-full object-contain"
                  />
                </div>
              </div>

              {/* Ghee Toast packet */}
              <img
                src="/images/original/story/ghee-toast-transparent.png"
                alt="Aepy Bakery Ghee Toast packet"
                className="absolute bottom-[2%] right-[2%] z-20 w-[42%] max-w-90 rotate-[7deg] object-contain drop-shadow-2xl"
              />

              <div
                aria-hidden="true"
                className="absolute bottom-[30%] right-[-4%] md:right-[-2%] z-5 flex rotate-[-15deg] flex-col gap-2"
              >
                <span className="h-1 w-8 rounded-full bg-aepy-orange sm:w-10" />
                <span className="h-1 w-12 rounded-full bg-aepy-orange sm:w-14" />
                <span className="h-1 w-8 rounded-full bg-aepy-orange sm:w-10" />
              </div>
            </div>
          </Reveal>

          {/* Right: Story */}
          <div className="relative z-10">
            <Reveal direction="up" delay={0.1}>
              <SectionEyebrow className="mb-4">
                Growing with Miraj
              </SectionEyebrow>

              <SectionHeading
                as="h2"
                headingColor="chocolate"
                className="max-w-2xl"
              >
                From a Small Beginning to a{" "}
                <span className="text-aepy-orange">Lasting Legacy.</span>
              </SectionHeading>

              <div
                aria-hidden="true"
                className="mt-3 h-1 w-32 -rotate-2 rounded-full bg-aepy-orange sm:w-40"
              />
            </Reveal>

            <Reveal direction="up" delay={0.2}>
              <div className="mt-6 space-y-5 text-base leading-7 text-aepy-chocolate sm:text-lg sm:leading-8">
                <p>
                  What began with a small bakery founded by A.P. Mahamood in
                  1965 gradually grew into a name familiar to the people of
                  Miraj.
                </p>

                <p>
                  Built on a tradition of freshness, quality and care, A P
                  Bakery became more than a place to find freshly baked treats.
                  It became part of everyday life — a place people returned to
                  for their favourite tastes and familiar moments.
                </p>

                <p>
                  As the years passed, the bakery's legacy continued through the
                  family, carrying forward the values on which it was built.
                </p>
                <p>
                  Today, Aepy Bakery continues that journey, bringing the warmth
                  of its baking tradition to more people while staying connected
                  to the heritage that began in 1965.
                </p>
              </div>
            </Reveal>

            {/* Heritage highlights */}
            <Reveal direction="up" delay={0.3}>
              <div className="mt-8 grid grid-cols-3 divide-x divide-aepy-orange/50">
                {highlights.map(({ icon: Icon, title, subtitle }) => (
                  <div
                    key={title}
                    className="flex flex-col items-center px-2 text-center sm:px-4"
                  >
                    <Icon
                      aria-hidden="true"
                      className="mb-2 size-9 text-aepy-orange sm:size-11"
                      strokeWidth={1.8}
                    />

                    <p className="font-serif text-base font-semibold leading-tight text-aepy-chocolate sm:text-lg">
                      {title}
                    </p>

                    <p className="font-serif text-base font-semibold leading-tight text-aepy-chocolate sm:text-lg">
                      {subtitle}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default GrowingWithMiraj;
