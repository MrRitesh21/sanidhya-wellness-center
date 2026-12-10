import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, MessageCircle, Phone, X } from "lucide-react";
import { clinic, whatsappLink } from "@/lib/clinic";
import { cn } from "@/lib/utils";
import { CLINIC_LOGO_HEIGHT, CLINIC_LOGO_SRC, CLINIC_LOGO_WIDTH } from "./logoAsset";

type NavItem = {
  label: string;
  href: "/" | "/about" | "/doctor" | "/services" | "/results" | "/contact";
};

const NAV: readonly NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Doctor", href: "/doctor" },
  { label: "Services", href: "/services" },
  { label: "Results", href: "/results" },
  { label: "Contact", href: "/contact" },
];

export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  if (tone === "light") {
    return (
      <Link
        to="/"
        className="group inline-flex shrink-0 items-center gap-2.5 transition-opacity hover:opacity-90"
      >
        <span className="flex items-center justify-center rounded-lg bg-ivory p-1.5">
          <img
            src={CLINIC_LOGO_SRC}
            alt=""
            aria-hidden="true"
            width={CLINIC_LOGO_WIDTH}
            height={CLINIC_LOGO_HEIGHT}
            className="h-8 w-auto object-contain sm:h-9"
          />
        </span>
        <span className="flex flex-col leading-tight">
          <span className="font-display text-xl font-semibold tracking-wide text-ivory sm:text-[1.35rem]">
            Sanidhya
          </span>
          <span className="mt-0.5 text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-gold">
            Naturopathy Center
          </span>
        </span>
      </Link>
    );
  }

  return (
    <Link
      to="/"
      className="group flex shrink-0 items-center gap-2.5 transition-opacity hover:opacity-90 sm:gap-3"
    >
      <img
        src={CLINIC_LOGO_SRC}
        alt=""
        aria-hidden="true"
        width={CLINIC_LOGO_WIDTH}
        height={CLINIC_LOGO_HEIGHT}
        className="h-9 w-auto object-contain sm:h-11"
      />
      <span className="flex flex-col leading-tight">
        <span className="font-display text-[1.25rem] font-semibold tracking-wide text-forest sm:text-[1.4rem]">
          Sanidhya
        </span>
        <span className="mt-0.5 text-[0.625rem] font-bold uppercase tracking-[0.2em] text-gold-deep">
          Naturopathy Center
        </span>
      </span>
    </Link>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isHome = pathname === "/";

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.classList.add("mobile-menu-open");
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.classList.remove("mobile-menu-open");
      document.body.style.overflow = original;
    };
  }, [open]);

  const closeMenu = () => setOpen(false);
  const overHero = isHome && !scrolled && !open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-[60] transition-[background-color,border-color,color] duration-200",
        overHero
          ? "border-b border-transparent bg-transparent text-ivory"
          : "border-b border-beige bg-ivory text-forest",
      )}
    >
      <div className="relative z-[65] mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:h-[72px] sm:px-6">
        <Logo tone={overHero ? "light" : "dark"} />

        <nav aria-label="Main navigation" className="hidden shrink-0 items-center gap-6 lg:flex">
          {NAV.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                to={item.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "group relative py-1 text-sm font-medium transition-colors duration-150",
                  overHero
                    ? isActive
                      ? "font-semibold text-ivory"
                      : "text-ivory/85 hover:text-gold"
                    : isActive
                      ? "font-semibold text-forest"
                      : "text-charcoal hover:text-gold-deep",
                )}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-0 -bottom-0.5 h-0.5 origin-left transition-transform duration-150",
                    overHero ? "bg-gold" : "bg-forest",
                    isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                  )}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <a
            href={clinic.phoneHref}
            className={cn(
              "hidden xl:inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold transition-colors",
              overHero ? "text-ivory/90 hover:text-gold" : "text-forest hover:text-gold-deep",
            )}
          >
            <Phone
              className={cn("h-3.5 w-3.5", overHero ? "text-gold" : "text-gold-deep")}
              aria-hidden="true"
            />
            <span>{clinic.phoneDisplay}</span>
          </a>

          <Link
            to="/booking"
            preload="render"
            className={cn(
              "group hidden sm:inline-flex min-h-[44px] items-center gap-2 rounded-full pl-5 pr-2 py-1 text-sm font-semibold transition-colors duration-150 active:scale-[0.98]",
              overHero
                ? "bg-ivory text-forest-deep hover:bg-cream"
                : "bg-primary text-primary-foreground hover:bg-forest-deep",
            )}
          >
            <span>Book OPD Appointment</span>
            <span
              className={cn(
                "flex h-7 w-7 items-center justify-center rounded-full transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
                overHero ? "bg-forest-deep text-ivory" : "bg-ivory/15 text-ivory",
              )}
            >
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            className={cn(
              "relative flex h-11 w-11 touch-manipulation items-center justify-center rounded-lg border transition-colors lg:hidden",
              overHero
                ? "border-ivory/25 bg-forest-deep text-ivory hover:bg-forest"
                : "border-beige bg-white text-forest hover:bg-cream",
            )}
          >
            {open ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 bottom-0 top-16 z-[60] flex flex-col justify-between overflow-y-auto overscroll-contain bg-ivory px-5 pb-10 pt-6 lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="divide-y divide-beige">
              {NAV.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    to={item.href}
                    onClick={closeMenu}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "flex min-h-[56px] items-center justify-between font-display text-2xl transition-colors",
                      isActive ? "font-semibold text-forest" : "text-charcoal hover:text-forest",
                    )}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-2 w-2 rounded-full bg-gold-deep" aria-hidden="true" />
                    )}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-8 space-y-3 border-t border-beige pt-6">
              <Link
                to="/booking"
                preload="render"
                onClick={closeMenu}
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-primary px-6 text-base font-semibold text-primary-foreground transition-colors hover:bg-forest-deep"
              >
                <span>Book OPD Appointment</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={clinic.phoneHref}
                  className="flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-forest/20 bg-white px-4 text-sm font-semibold text-forest transition-colors hover:bg-cream"
                >
                  <Phone className="h-4 w-4 text-gold-deep" aria-hidden="true" />
                  <span>Call Clinic</span>
                </a>
                <a
                  href={whatsappLink(
                    "Hello Sanidhya Naturopathy Center, I would like to enquire about treatments and consultations.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-forest/20 bg-white px-4 text-sm font-semibold text-forest transition-colors hover:bg-cream"
                >
                  <MessageCircle className="h-4 w-4 text-forest" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
              <p className="pt-2 text-xs text-muted-foreground">
                {clinic.address.line1}, {clinic.address.area}, {clinic.address.city} · Mon–Sat 10 AM–9:30 PM
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
