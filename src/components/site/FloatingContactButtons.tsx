import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Calendar, MessageCircle, Phone } from "lucide-react";
import { clinic, whatsappLink } from "@/lib/clinic";
import { useLanguage } from "@/lib/i18n";

export function FloatingContactButtons() {
  const { pick } = useLanguage();
  const [mounted, setMounted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
    const checkMenu = () => setMenuOpen(document.body.classList.contains("mobile-menu-open"));
    checkMenu();
    const observer = new MutationObserver(checkMenu);
    observer.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  if (!mounted || menuOpen) return null;

  return (
    <div
      id="mobile-bottom-bar"
      data-nosnippet=""
      className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-between gap-2 border-t border-beige bg-ivory px-3 pt-2 pb-[calc(env(safe-area-inset-bottom,0px)+0.5rem)] sm:hidden"
    >
      <a
        href={clinic.phoneHref}
        className="flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-full border border-forest/25 bg-white px-2 text-xs font-semibold text-forest transition-colors active:bg-cream"
        aria-label={`Call Now ${clinic.phoneDisplay}`}
      >
        <Phone className="h-3.5 w-3.5 text-gold-deep" aria-hidden="true" />
        <span>{pick("Call Now", "कॉल करें")}</span>
      </a>

      <a
        href={whatsappLink(
          "Hello Sanidhya Naturopathy Center, I would like to enquire about treatments and consultations.",
        )}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-full border border-forest/25 bg-cream px-2 text-xs font-semibold text-forest transition-colors active:bg-sage-soft"
        aria-label="WhatsApp Enquiry"
      >
        <MessageCircle className="h-3.5 w-3.5 text-forest" aria-hidden="true" />
        <span>{pick("WhatsApp", "व्हाट्सएप")}</span>
      </a>

      <Link
        to="/booking"
        preload="render"
        className="flex min-h-[44px] flex-[1.15] items-center justify-center gap-1.5 rounded-full bg-primary px-3 text-xs font-semibold text-primary-foreground transition-colors active:bg-forest-deep"
      >
        <Calendar className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
        <span>{pick("Book OPD", "OPD बुक करें")}</span>
      </Link>
    </div>
  );
}
