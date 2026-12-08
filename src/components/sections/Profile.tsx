import { ArrowUpRight, Instagram, Sparkles } from "lucide-react";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import portrait from "@/assets/evandro-portrait.jpg";

const INSTAGRAM_URL = "https://www.instagram.com/evandro_ia/";
const CRM_URL = "https://www.carvalhocrm.com/vendas";

export function Profile() {
  return (
    <section className="scan-line noise-overlay relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-dark-section px-5 py-14 text-dark-foreground">
      {/* Animated aurora background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="aurora-orb animate-aurora-1 -top-32 right-[5%] h-[520px] w-[520px] bg-electric/35" />
        <div className="aurora-orb animate-aurora-2 top-[30%] -left-32 h-[460px] w-[460px] bg-whatsapp/25" />
        <div className="aurora-orb animate-aurora-3 bottom-0 right-[15%] h-[380px] w-[380px] bg-gold/20" />
      </div>
      <div className="absolute inset-0 bg-grid-dark opacity-30 [mask-image:radial-gradient(ellipse_70%_55%_at_50%_40%,black,transparent)]" />

      <div className="relative flex w-full max-w-sm flex-col items-center text-center">
        {/* Avatar */}
        <div className="animate-fade-up relative mb-7 flex items-center justify-center">
          <div className="absolute inset-0 -m-3 rounded-full">
            <div className="orbital-ring absolute inset-0 rounded-full opacity-70 blur-[2px]" />
          </div>
          <div className="absolute inset-0 -m-8 rounded-full bg-gradient-to-br from-electric/30 via-whatsapp/20 to-gold/20 blur-3xl" />

          <div className="relative h-40 w-40 overflow-hidden rounded-full border-2 border-white/15 bg-dark shadow-[0_20px_70px_-15px_hsl(var(--electric)/0.6)] md:h-48 md:w-48">
            <img
              src={portrait}
              alt="Evandro Carvalho"
              width={400}
              height={400}
              className="h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark/40 via-transparent to-transparent" />
          </div>

          <div className="float-tag-a absolute -right-4 top-1 flex items-center gap-1 rounded-full border border-white/10 bg-dark/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-whatsapp-glow backdrop-blur">
            <span className="h-1.5 w-1.5 animate-ping rounded-full bg-whatsapp" />
            online
          </div>
        </div>

        {/* Name + role */}
        <div className="animate-fade-up delay-100 flex flex-col items-center gap-1.5">
          <h1 className="font-display text-2xl font-bold tracking-tight md:text-3xl">
            Evandro Carvalho
          </h1>
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-dark-muted md:text-[11px]">
            tráfego <span className="text-electric-glow">×</span> crm <span className="text-electric-glow">×</span> ia
          </p>
        </div>

        {/* Buttons */}
        <div className="animate-fade-up delay-300 mt-10 flex w-full flex-col gap-3.5">
          <WhatsAppButton size="lg" glow className="w-full">
            Chamar no WhatsApp
          </WhatsAppButton>

          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-5 py-4 text-[15px] font-semibold text-dark-foreground backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-electric-glow/50 hover:bg-white/10 hover:shadow-[0_0_30px_-6px_hsl(var(--electric)/0.5)] md:text-base"
          >
            <Instagram className="h-5 w-5" />
            Abrir Instagram
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>

          <a
            href={CRM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-gold/30 bg-gold/[0.06] px-5 py-4 text-[15px] font-semibold text-dark-foreground backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/60 hover:bg-gold/10 hover:shadow-[0_0_30px_-6px_hsl(var(--gold)/0.5)] md:text-base"
          >
            <Sparkles className="h-5 w-5 text-gold" />
            Conheça nossa solução comercial
            <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>

        <span className="animate-fade-up delay-500 mt-12 font-mono text-[10px] uppercase tracking-[0.18em] text-dark-muted">
          © 2026 Evandro Carvalho
        </span>
      </div>
    </section>
  );
}
