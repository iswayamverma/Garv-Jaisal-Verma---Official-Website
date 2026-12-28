import { CtaLink } from "@/components/ui/CtaLink";
import { Waveform } from "@/components/ui/Waveform";
import { Container } from "@/components/ui/Container";

export function ContactCTA() {
  return (
    <section id="contact-cta" className="relative isolate overflow-hidden bg-transparent py-20 sm:py-24">
      <div
        aria-hidden="true"
        className="ambient-glow -inset-16 opacity-100"
        style={{
          background: "radial-gradient(ellipse at center, rgba(217,119,6,0.09), transparent 70%)",
        }}
      />
      <Waveform bars={70} className="absolute inset-x-0 top-0 h-20 w-full text-amber-200/[0.06]" />
      <Container className="relative">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-white/10 bg-[#0E0E12]/90 p-8 shadow-[0_0_60px_rgba(217,119,6,0.06)] backdrop-blur-xl sm:flex-row sm:items-center sm:p-12">
          <div className="flex max-w-2xl flex-col gap-4">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-amber-200/70">Get in touch</p>
            <h2 className="font-sans text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Work With Garv
            </h2>
            <p className="text-pretty text-base leading-relaxed text-ash">
              For bookings, collaborations, production work, or media inquiries — reach out directly
              and the team will follow up.
            </p>
          </div>
          <CtaLink href="/contact" showArrow>
            Get In Touch
          </CtaLink>
        </div>
      </Container>
    </section>
  );
}
