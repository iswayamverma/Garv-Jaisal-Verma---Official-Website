import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { releases } from "@/data/releases";
import { SITE_NAME } from "@/lib/constants";
import { CtaLink } from "@/components/ui/CtaLink";
import { Container } from "@/components/ui/Container";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { formatDate, primaryStreamingUrl, slugifyTrackTitle, sortTracks } from "@/lib/utils";

interface TrackPageProps {
  params: Promise<{ slug: string; trackSlug: string }>;
}

function getTrack(slug: string, trackSlug: string) {
  const release = releases.find((item) => item.slug === slug && item.type === "album");
  const tracks = sortTracks(release?.tracks);
  const track = tracks.find((item) => slugifyTrackTitle(item.title) === trackSlug);
  return release && track ? { release, track, tracks } : null;
}

export function generateStaticParams() {
  return releases
    .filter((release) => release.type === "album")
    .flatMap((release) =>
      sortTracks(release.tracks).map((track) => ({
        slug: release.slug,
        trackSlug: slugifyTrackTitle(track.title),
      }))
    );
}

export async function generateMetadata({ params }: TrackPageProps): Promise<Metadata> {
  const { slug, trackSlug } = await params;
  const result = getTrack(slug, trackSlug);
  if (!result) return {};
  const title = result.track.title.replace(/\s*\(coming soon[^)]*\)/i, "");
  return {
    title,
    description: `${title} from ${result.release.title} by ${SITE_NAME}.`,
  };
}

export default async function AlbumTrackPage({ params }: TrackPageProps) {
  const { slug, trackSlug } = await params;
  const result = getTrack(slug, trackSlug);
  if (!result) notFound();

  const { release, track, tracks } = result;
  const trackIndex = tracks.findIndex((item) => item.id === track.id);
  const previousTrack = tracks[trackIndex - 1];
  const nextTrack = tracks[trackIndex + 1];
  const trackTitle = track.title.replace(/\s*\(coming soon[^)]*\)/i, "");
  const preSaveUrl = primaryStreamingUrl(release);
  const comingSoon = /coming soon/i.test(track.title);
  const actionUrl = track.streamingUrl ?? preSaveUrl;
  const actionLabel = track.streamingUrl ? "Listen" : release.status === "upcoming" ? "Pre-Save" : "Coming Soon";

  return (
    <div className="min-h-screen bg-transparent">
      <Container className="py-20 sm:py-24">
        <Link
          href={`/music/${release.slug}`}
          className="inline-flex text-xs font-mono uppercase tracking-[0.2em] text-white/45 transition-colors hover:text-white"
        >
          ← Back to {release.title}
        </Link>

        <main className="mx-auto mt-10 flex max-w-2xl flex-col items-center text-center">
          <h1 className="font-sans text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            {trackTitle}
          </h1>
          <p className="mt-2 font-mono text-xs uppercase tracking-[0.2em] text-white/45">
            {release.title} · Track {String(track.trackNumber).padStart(2, "0")} ·{" "}
            {formatDate(release.releaseDate).toUpperCase()}
          </p>

          <div className="relative isolate mx-auto my-8 w-full max-w-sm">
            <div
              aria-hidden="true"
              className="ambient-glow -inset-16 z-0 opacity-20 blur-[110px]"
              style={{
                background:
                  "radial-gradient(ellipse at center, #B45309, #D97706 38%, transparent 72%)",
              }}
            />
            <div className="relative z-10 overflow-hidden rounded-xl border border-white/10 shadow-[0_32px_80px_rgba(180,83,9,0.16)]">
              <MediaSlot
                publicId={track.artwork ?? release.artwork}
                alt={`${trackTitle} artwork`}
                icon="artwork"
                label="Track Artwork"
                aspect="square"
                imageWidth={900}
                sizes="(max-width: 640px) 100vw, 384px"
                priority
                className="w-full"
              />
            </div>
          </div>

          {actionUrl ? (
            <CtaLink
              href={actionUrl}
              showArrow
              className="rounded-lg px-6 py-2.5 text-sm font-semibold"
            >
              {actionLabel}
            </CtaLink>
          ) : (
            <CtaLink
              disabled
              disabledReason={comingSoon ? "This track is coming soon" : "Streaming link coming soon"}
              className="rounded-lg px-6 py-2.5 text-sm font-semibold"
            >
              {comingSoon || release.status === "upcoming" ? "Coming Soon" : "Listen"}
            </CtaLink>
          )}

          {tracks.length > 1 ? (
            <nav
              aria-label="Album tracks"
              className="mt-10 flex w-full max-w-sm items-center justify-between border-t border-white/10 pt-6 font-mono text-xs text-white/45"
            >
              {previousTrack ? (
                <Link
                  href={`/music/${release.slug}/${slugifyTrackTitle(previousTrack.title)}`}
                  className="transition-colors hover:text-white"
                >
                  ← Prev Track
                </Link>
              ) : (
                <span aria-disabled="true" className="opacity-40">
                  ← Prev Track
                </span>
              )}
              {nextTrack ? (
                <Link
                  href={`/music/${release.slug}/${slugifyTrackTitle(nextTrack.title)}`}
                  className="transition-colors hover:text-white"
                >
                  Next Track →
                </Link>
              ) : (
                <span aria-disabled="true" className="opacity-40">
                  Next Track →
                </span>
              )}
            </nav>
          ) : null}
        </main>
      </Container>
    </div>
  );
}
