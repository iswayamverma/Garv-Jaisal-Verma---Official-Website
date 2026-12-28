import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { releases } from "@/data/releases";
import { SITE_NAME } from "@/lib/constants";
import { formatDate, primaryStreamingUrl, slugifyTrackTitle, sortTracks } from "@/lib/utils";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { CtaLink } from "@/components/ui/CtaLink";
import { Container } from "@/components/ui/Container";

interface ReleasePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return releases
    .filter((release) => release.type === "single" || release.type === "album")
    .map((release) => ({ slug: release.slug }));
}

export async function generateMetadata({ params }: ReleasePageProps): Promise<Metadata> {
  const { slug } = await params;
  const release = releases.find((item) => item.slug === slug);
  if (!release) return {};
  return {
    title: release.title,
    description: release.shortDescription ?? release.description,
  };
}

export default async function ReleasePage({ params }: ReleasePageProps) {
  const { slug } = await params;
  const release = releases.find((item) => item.slug === slug);

  if (!release || release.type === "collaboration") notFound();

  const listenUrl = primaryStreamingUrl(release);
  const artworkAura =
    release.slug === "teri-meri-dosti"
      ? {
          background:
            "radial-gradient(ellipse at center, #0E7490, #0891B2 38%, transparent 72%)",
          shadow: "0 32px 80px rgba(8,145,178,0.14)",
        }
      : release.slug === "kayi-sawan"
        ? {
            background:
              "radial-gradient(ellipse at center, #991B1B, #B91C1C 38%, transparent 72%)",
            shadow: "0 32px 80px rgba(185,28,28,0.14)",
          }
        : {
            background:
              "radial-gradient(ellipse at center, rgba(180,83,9,0.2), rgba(217,119,6,0.14) 38%, transparent 72%)",
            shadow: "0 32px 80px rgba(180,83,9,0.14)",
          };

  if (release.type === "album") {
    return (
      <div className="min-h-screen bg-transparent">
        <Container className="py-20 sm:py-24">
          <Link
            href="/music"
            className="inline-flex items-center text-xs font-mono uppercase tracking-widest text-white/50 transition-colors hover:text-white"
          >
            ← Back to Music
          </Link>

          <header className="mx-auto mt-10 max-w-2xl text-center">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/45">
              ALBUM · {formatDate(release.releaseDate).toUpperCase()}
            </p>
            <h1 className="mt-2 font-sans text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              {release.title}
            </h1>

            <div className="relative isolate mx-auto my-8 w-full max-w-sm">
              <div
                aria-hidden="true"
                className="ambient-glow -inset-16 z-0 opacity-20 blur-[110px]"
                style={{
                  background:
                    "radial-gradient(ellipse at center, #B45309, #D97706 38%, transparent 72%)",
                }}
              />
              <MediaSlot
                publicId={release.artwork}
                alt={`${release.title} album artwork`}
                icon="artwork"
                label="Album Artwork"
                aspect="square"
                imageWidth={900}
                sizes="(max-width: 640px) 100vw, 384px"
                priority
                className="relative z-10 w-full overflow-hidden rounded-2xl border border-white/10 shadow-2xl"
                imageClassName="shadow-[0_32px_80px_rgba(180,83,9,0.16)]"
              />
            </div>

            {release.shortDescription || release.description ? (
              <p className="mx-auto max-w-lg text-sm leading-relaxed text-white/65 sm:text-base">
                {release.shortDescription ?? release.description}
              </p>
            ) : null}

            <div className="mt-6 flex justify-center">
              {listenUrl ? (
                <CtaLink href={listenUrl} showArrow>
                  {release.status === "upcoming" ? "Pre-Save" : "Listen"}
                </CtaLink>
              ) : (
                <CtaLink disabled disabledReason="Streaming links coming soon">
                  {release.status === "upcoming" ? "Pre-Save" : "Listen"}
                </CtaLink>
              )}
            </div>
          </header>

          {release.tracks && release.tracks.length > 0 ? (
            <section className="mx-auto mt-16 max-w-2xl">
              <h2 className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-white/40">
                Tracklist
              </h2>
              <ol className="border-t border-white/10">
                {sortTracks(release.tracks).map((track) => {
                  const comingSoon = /coming soon/i.test(track.title);
                  const title = track.title.replace(/\s*\(coming soon[^)]*\)/i, "");
                  const trackHref = `/music/${release.slug}/${slugifyTrackTitle(track.title)}`;

                  return (
                    <li
                      key={track.id}
                      className="border-b border-white/10 transition-colors hover:border-amber-200/20"
                    >
                      <Link
                        href={trackHref}
                        className="group flex cursor-pointer items-center justify-between gap-4 rounded-xl px-3 py-4 transition-colors hover:bg-amber-500/[0.04]"
                      >
                        <div className="flex min-w-0 items-center gap-4">
                          <span className="w-6 shrink-0 font-mono text-xs text-white/40">
                            {String(track.trackNumber).padStart(2, "0")}
                          </span>
                          <div className="min-w-0">
                            <p className="truncate text-sm font-medium text-white/85 transition-colors group-hover:text-white sm:text-base">
                              {title}
                            </p>
                            <p className="mt-0.5 text-xs text-white/45">{SITE_NAME}</p>
                          </div>
                        </div>

                        <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-white/40 transition-colors group-hover:text-white/70">
                          {track.streamingUrl ? "Listen" : comingSoon ? "Coming Soon" : "Album Track"}
                          <ArrowUpRight className="size-3" aria-hidden="true" />
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ol>
            </section>
          ) : null}
        </Container>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-transparent">
      <Container className="flex flex-col items-center gap-10 py-20 text-center sm:py-24">
        <div className="flex flex-col gap-3">
          <h1 className="font-sans text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            {release.title}
          </h1>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/45">
            Released: {formatDate(release.releaseDate).toUpperCase()}
          </p>
        </div>

        <div className="relative isolate w-full max-w-sm">
          <div
            aria-hidden="true"
            className="ambient-glow -inset-16 z-0 opacity-20 blur-[110px]"
            style={{ background: artworkAura.background }}
          />
          <div
            className="relative z-10 overflow-hidden rounded-2xl border border-white/10 shadow-2xl"
            style={{ boxShadow: artworkAura.shadow }}
          >
            <MediaSlot
              publicId={release.artwork}
              alt={`${release.title} artwork`}
              icon="artwork"
              label="Album Artwork"
              aspect="square"
              imageWidth={900}
              sizes="(max-width: 640px) 100vw, 384px"
              className="w-full"
            />
          </div>
        </div>

        {listenUrl ? (
          <CtaLink href={listenUrl} showArrow>
            Listen
          </CtaLink>
        ) : (
          <CtaLink disabled disabledReason="Streaming link coming soon">
            Listen
          </CtaLink>
        )}
      </Container>
    </div>
  );
}
