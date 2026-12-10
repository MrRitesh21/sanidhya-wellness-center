import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Accessibility, ArrowUpRight, MapPin, MessageCircle, Phone } from "lucide-react";
import { clinic, formatTime, getOpenStatus, hours, whatsappLink } from "@/lib/clinic";
import { cn } from "@/lib/utils";
import { Reveal, SectionHeading } from "./primitives";

const MAP_EMBED =
  "https://www.google.com/maps?q=Sanidhya%20Naturopathy%20Center%2C%20Sector%20I%2C%20Jankipuram%2C%20Lucknow%2C%20Uttar%20Pradesh%20226021&output=embed";

export function LocationHours() {
  const [today, setToday] = useState<string | null>(null);
  const [status, setStatus] = useState<{ open: boolean; label: string } | null>(null);

  useEffect(() => {
    setToday(
      new Intl.DateTimeFormat("en-GB", {
        timeZone: clinic.timezone,
        weekday: "long",
      }).format(new Date()),
    );
    setStatus(getOpenStatus());
  }, []);

  return (
    <section id="contact" className="border-t border-beige bg-ivory py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          align="left"
          eyebrow="Location & Hours"
          title={
            <>
              Visit Sanidhya in <span className="italic text-gold-deep">Jankipuram</span>
            </>
          }
          description="Sector I, Janki Vihar Colony, Lucknow, with step-free entry and visitor parking."
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <Reveal className="flex flex-col gap-6 lg:col-span-5">
            <div className="rounded-2xl border border-beige bg-white p-6 sm:p-7">
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-gold-deep" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-xl font-semibold text-forest">{clinic.name}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {clinic.address.line1}, {clinic.address.line2},
                    <br />
                    {clinic.address.area}, {clinic.address.city}, {clinic.address.state}{" "}
                    {clinic.address.pin}
                  </p>
                </div>
              </div>

              {status && (
                <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-beige bg-ivory px-3.5 py-1.5 text-xs font-semibold text-forest">
                  <span
                    className={cn("h-2 w-2 rounded-full", status.open ? "bg-forest" : "bg-gold-deep")}
                    aria-hidden="true"
                  />
                  <span>{status.label}</span>
                </div>
              )}

              <div className="mt-6 flex flex-wrap gap-2.5">
                <a
                  href={clinic.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-primary px-5 text-xs font-semibold text-primary-foreground transition-colors hover:bg-forest-deep"
                >
                  <span>Get Directions</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={clinic.phoneHref}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-forest/25 bg-white px-4 text-xs font-semibold text-forest transition-colors hover:bg-cream"
                >
                  <Phone className="h-3.5 w-3.5 text-gold-deep" aria-hidden="true" />
                  <span>{clinic.phoneDisplay}</span>
                </a>
                <a
                  href={whatsappLink(
                    "Hello Sanidhya Naturopathy Center, I need directions or appointment details.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-forest/25 bg-white px-4 text-xs font-semibold text-forest transition-colors hover:bg-cream"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-forest" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>

              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-t border-beige pt-3">
                <Link
                  to="/contact"
                  className="text-xs font-semibold text-gold-deep underline underline-offset-4 hover:text-forest"
                >
                  Full route guide &amp; enquiry form →
                </Link>
                <Link
                  to="/lucknow"
                  className="text-xs font-semibold text-forest underline underline-offset-4 hover:text-gold-deep"
                >
                  Directions across 23 Lucknow areas →
                </Link>
              </div>
            </div>

            <div className="rounded-2xl border border-beige bg-white p-6 sm:p-7">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-xl font-semibold text-forest">Opening Hours</h3>
                <span className="text-xs font-medium text-muted-foreground">Asia/Kolkata</span>
              </div>
              <ul className="mt-4 divide-y divide-beige">
                {hours.map((row) => {
                  const isToday = today === row.day;
                  return (
                    <li
                      key={row.day}
                      className={cn(
                        "flex items-center justify-between py-2.5 text-sm",
                        isToday && "font-semibold text-forest",
                      )}
                    >
                      <span>
                        {row.day}
                        {isToday && (
                          <span className="ml-2 rounded-full bg-sage-soft px-2 py-0.5 text-[11px] font-semibold text-forest">
                            Today
                          </span>
                        )}
                      </span>
                      <span className="tabular-nums text-charcoal">
                        {formatTime(row.open)} – {formatTime(row.close)}
                      </span>
                    </li>
                  );
                })}
              </ul>
              <p className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                <Accessibility className="h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
                <span>{clinic.accessibility}</span>
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="h-full min-h-[26rem] overflow-hidden rounded-2xl border border-beige bg-cream">
              <iframe
                title="Map showing Sanidhya Naturopathy Center in Sector I, Jankipuram, Lucknow"
                src={MAP_EMBED}
                width={800}
                height={520}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="h-full min-h-[26rem] w-full border-0"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
