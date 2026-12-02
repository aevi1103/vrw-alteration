import Image from "next/image";
import { Button } from "@/components/ui/button";
import { business } from "@/lib/data";
import StrokeText from "./StrokeText";
import { TapeMeasure } from "./tape-measure";

const telHref = `tel:+1${business.phone.replace(/\D/g, "")}`;

const HEADLINE = ["Clothes that", "finally fit."];

/**
 * Yellow hero that sits underneath the transparent sticky header (hence the
 * negative top margin). On load the headline rises, the stitch line and tape
 * measure unroll and the needle swings in; the needle then keeps sewing.
 */
export function Hero() {
  return (
    <section className="bg-pattern relative -mt-16 pt-16 md:-mt-20 md:pt-20">
      <div className="container relative grid items-center gap-10 pb-20 pt-10 md:pb-28 md:pt-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h1 className="text-ink">
            <span className="sr-only">Clothes that finally fit.</span>
            {/* Each line is drawn as an outline, then filled. Scales with the column. */}
            {/* Negative margins offset the component's built-in padding around each line. */}
            <span aria-hidden="true" className="-ml-[1.7%] block max-w-[36rem] [&_svg]:mx-0">
              {HEADLINE.map((line, index) => (
                <StrokeText
                  key={line}
                  text={line}
                  className={index > 0 ? "-mt-[4%]" : undefined}
                  fontSize={96}
                  fontWeight={800}
                  letterSpacing={-4}
                  strokeColor="#17262c"
                  strokeWidth={2}
                  fillColor="#17262c"
                  drawDuration={1.4}
                  stagger={0.04}
                  fillDelay={0.1}
                />
              ))}
            </span>
          </h1>

          {/* Running stitch, drawn left to right after the headline lands. */}
          <svg
            aria-hidden="true"
            className="mt-6 h-2 w-full max-w-md animate-unroll text-brand-teal [animation-delay:500ms]"
            preserveAspectRatio="none"
            viewBox="0 0 400 8"
          >
            <line
              x1="0"
              y1="4"
              x2="400"
              y2="4"
              stroke="currentColor"
              strokeWidth="4"
              strokeDasharray="14 10"
              strokeLinecap="round"
            />
          </svg>

          <p className="mt-6 max-w-xl animate-rise text-lg leading-relaxed text-ink/80 [animation-delay:250ms] md:text-xl">
            Hems, tapering, zippers, bridal bustles, repairs and custom pieces, sewn in{" "}
            {business.location}. Bring your garment in for a fitting and we&apos;ll tell you what it
            needs.
          </p>

          <div className="mt-9 flex animate-rise flex-wrap gap-3 [animation-delay:350ms]">
            <Button asChild variant="ink" size="xl">
              <a href="#services">See prices</a>
            </Button>
            <Button asChild variant="outline-ink" size="xl">
              <a href={telHref}>Call {business.phone}</a>
            </Button>
          </div>
        </div>

        {/* Needle that keeps sewing a running stitch. */}
        <div
          aria-hidden="true"
          className="relative mx-auto hidden aspect-square w-full max-w-[440px] lg:col-span-5 lg:block"
        >
          {/* Running stitch; dashes feed toward the needle tip like thread being pulled through. */}
          <svg
            aria-hidden="true"
            className="absolute inset-0 h-full w-full animate-unroll text-brand-teal [animation-delay:900ms]"
            viewBox="0 0 400 400"
            fill="none"
          >
            <path
              d="M80 332 C160 372 262 370 372 330"
              stroke="currentColor"
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray="14 10"
              className="animate-stitch"
            />
          </svg>

          <div className="absolute right-[2%] top-[4%] w-[78%] animate-needle-in [animation-delay:200ms]">
            <Image
              src="/needle.png"
              alt=""
              width={709}
              height={720}
              priority
              sizes="(min-width: 1024px) 344px, 0px"
              className="w-full animate-sew [animation-delay:1.4s]"
            />
          </div>
        </div>
      </div>

      {/* Centered on the hero's bottom edge so the tape always covers the seam. */}
      <TapeMeasure className="absolute inset-x-0 bottom-0 z-10 translate-y-1/2" />
    </section>
  );
}
