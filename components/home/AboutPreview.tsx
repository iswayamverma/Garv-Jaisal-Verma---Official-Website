import { artist } from "@/data/artist";
import { isPlaceholder } from "@/lib/utils";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { CtaLink } from "@/components/ui/CtaLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Container } from "@/components/ui/Container";

export function AboutPreview() {
  const bioReady = !isPlaceholder(artist.shortBio);

  return (
    <section id="about-preview" className="bg-transparent py-20 sm:py-24">
      <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <div className="relative isolate">
            <div
              aria-hidden="true"
              className="ambient-glow -inset-10 opacity-100"
              style={{
                background: "radial-gradient(ellipse at center, rgba(217,119,6,0.09), transparent 70%)",
              }}
            />
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0E0E12]/90 shadow-[0_24px_70px_rgba(217,119,6,0.08)]">
              <MediaSlot
                publicId={artist.profileImages?.[0]}
                alt={`${artist.name} portrait`}
                icon="portrait"
                label="Artist Portrait"
                aspect="portrait"
              />
            </div>
          </div>
          <p className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-ash">
            {artist.name}
          </p>
        </div>

        <div className="flex flex-col gap-8">
          <SectionHeading eyebrow="Our Story" title="About" />

          {bioReady ? (
            <p className="text-balance font-display text-3xl font-medium leading-[1.15] text-paper sm:text-4xl lg:text-[2.75rem]">
              {artist.shortBio}
            </p>
          ) : (
            <p className="max-w-prose text-pretty text-lg italic leading-relaxed text-ash">
              A full biography for {artist.name} is coming soon.
            </p>
          )}

          <div className="pt-2">
            <CtaLink href="/about" variant="primary" showArrow>
              Read More
            </CtaLink>
          </div>
        </div>
      </Container>
    </section>
  );
}