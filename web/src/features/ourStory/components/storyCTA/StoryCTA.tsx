import { ArrowRight, MapPin } from "lucide-react";

import Reveal from "@/components/animations/Reveal";
import Container from "@/components/ui/Container";
import SectionEyebrow from "@/components/ui/SectionEyebrow";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";

const StoryCTA = () => {
  return (
    <section
      id="story-cta"
      className="relative isolate overflow-hidden bg-aepy-cream py-10 sm:py-14 lg:py-18"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-8">
          <div className="relative z-10 order-2 lg:order-1">
            <Reveal direction="up" delay={0.1}>
              <SectionEyebrow className="mb-4">
                A Part of Your Everyday
              </SectionEyebrow>
            </Reveal>

            <Reveal direction="up" delay={0.2}>
              <SectionHeading as="h2">
                The Story Continues{" "}
                <span className="text-aepy-orange">with You.</span>
              </SectionHeading>
            </Reveal>

            <Reveal direction="up" delay={0.3}>
              <p className="mt-6 max-w-xl text-base leading-7 text-aepy-chocolate/80 sm:text-lg sm:leading-8">
                From the first loaf in 1965 to the treats you enjoy today, A P
                Bakery is grateful to be part of your moments. We look forward
                to being part of many more.
              </p>
            </Reveal>

            <Reveal direction="up" delay={0.4}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button
                  to="/products"
                  variant="primary"
                  size="lg"
                  className="bg-aepy-orange hover:bg-aepy-burnt"
                >
                  Explore Our Products
                  <ArrowRight
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Button>

                <Button
                  to="/outlets"
                  variant="ghost"
                  size="lg"
                  className="text-aepy-orange border border-aepy-orange/10"
                >
                  <MapPin size={18} />
                  Find Our Outlets
                </Button>
              </div>
            </Reveal>
          </div>

          {/* Right: Bakery Image */}
          <Reveal direction="right" delay={0.3} className="order-1 lg:order-2">
            <div className="relative mx-auto aspect-4/3 w-full max-w-2xl lg:aspect-5/4">
              {/* Decorative Halo */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-[48%] z-0 aspect-square w-[85%] -translate-x-1/2 -translate-y-1/2 
                rounded-full bg-[radial-gradient(circle,rgba(230,201,163,0.35)_0%,rgba(230,201,163,0.12)_45%,transparent_72%)] bg-aepy-orange/80"
              />

              {/* Vintage Circular Outline */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-[48%] z-0 aspect-square w-[72%] -translate-x-1/2 -translate-y-1/2 
                rounded-full border border-aepy-caramel/40"
              />
              {/* Storefront Illustration */}
              <img
                src="/images/original/story/aepy-storefront-illustration.png"
                alt="A P Bakery storefront"
                className="absolute right-0 top-0 z-0 w-[58%] object-contain"
              />

              {/* Bakery Products - Foreground */}
              <img
                src="/images/original/story/story-cta-products.png"
                alt="Fresh breads, cakes and bakery treats"
                className="absolute bottom-0 right-[-3%] z-10 w-[105%] object-contain"
              />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
};

export default StoryCTA;
