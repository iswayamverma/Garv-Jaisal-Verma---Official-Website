import type { Metadata } from "next";
import { artist } from "@/data/artist";
import { releases } from "@/data/releases";
import { getLatestReleases } from "@/lib/utils";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { CtaLink } from "@/components/ui/CtaLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Container } from "@/components/ui/Container";
import { ArtistIdentity } from "@/components/about/ArtistIdentity";
import { ReleaseCard } from "@/components/music/ReleaseCard";
import { AboutBio } from "@/components/about/AboutBio";

export const metadata: Metadata = {
  title: "About",
  description: `About ${artist.name} — ${artist.profession.join(", ")}.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const selectedWork = getLatestReleases(releases, 3);

  return (
    <Container className="relative isolate flex flex-col gap-20 py-20 sm:gap-24 sm:py-24">
      <div
        aria-hidden="true"
        className="ambient-glow -top-28 left-[18%] -z-10 h-[30rem] w-[30rem] opacity-100"
        style={{
          background: "radial-gradient(ellipse at center, rgba(217,119,6,0.08), transparent 70%)",
        }}
      />
      <SectionHeading eyebrow="About" title={artist.name} as="h1" />

      <MediaSlot
        publicId="media--media-coverage_rghdl5"
        alt={`${artist.name} portrait`}
        icon="portrait"
        label="Artist Photo"
        aspect="landscape"
      />

      <AboutBio name={artist.name} bio={artist.longBio} />

      <ArtistIdentity />

      {selectedWork.length > 0 ? (
        <div>
          <SectionHeading title="Selected Work" as="h2" className="mb-10" />
          <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {selectedWork.map((release) => (
              <ReleaseCard key={release.id} release={release} />
            ))}
          </div>
        </div>
      ) : null}

      <div>
        <CtaLink href="/music" showArrow>
          Explore Music
        </CtaLink>
      </div>
    </Container>
  );
}