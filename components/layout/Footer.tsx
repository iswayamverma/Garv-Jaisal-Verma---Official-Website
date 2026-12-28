import Link from "next/link";
import {
  SiInstagram,
  SiFacebook,
  SiSpotify,
  SiApplemusic,
  SiYoutubemusic,
} from "react-icons/si";
import { AudioLines } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { LEGAL_LINKS, SITE_NAME } from "@/lib/constants";
import { socialLinks } from "@/data/social";

const socialPlatforms = [
  { key: "instagram" as const, label: "Instagram", Icon: SiInstagram },
  { key: "facebook" as const, label: "Facebook", Icon: SiFacebook },
  { key: "spotify" as const, label: "Spotify", Icon: SiSpotify },
  { key: "appleMusic" as const, label: "Apple Music", Icon: SiApplemusic },
  { key: "youtube" as const, label: "YouTube Music", Icon: SiYoutubemusic },
];

export function Footer() {
  const activeSocials = socialPlatforms.filter(({ key }) => Boolean(socialLinks[key]));

  return (
    <footer className="mt-16 border-t border-white/10 bg-transparent">
      <Container className="flex flex-col gap-5 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center justify-center gap-4 sm:justify-start">
          <Link href="/" className="flex items-center gap-2 text-white">
            <AudioLines className="size-5" aria-hidden="true" />
            <span className="text-sm font-semibold tracking-tight">{SITE_NAME}</span>
          </Link>
          {activeSocials.length > 0 ? (
            <div className="flex items-center gap-3 border-l border-[#262626] pl-4">
              {activeSocials.map(({ key, label, Icon }) => (
                <a
                  key={key}
                  href={socialLinks[key]}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="text-[#71717A] transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  <Icon className="size-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          ) : null}
        </div>

        <div className="flex flex-col items-center gap-3 text-xs text-[#71717A] sm:flex-row sm:gap-5">
          <p>© {new Date().getFullYear()} {SITE_NAME}. All rights reserved.</p>
          <nav aria-label="Legal" className="flex items-center gap-3">
            {LEGAL_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </Container>
    </footer>
  );
}
