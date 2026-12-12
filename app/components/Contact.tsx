import { CONTACT_LINKS } from '@/app/lib/data';
import { ACCENT_BG, ACCENT_HEX } from '@/app/lib/sprites';
import { PixelSprite } from './PixelSprite';
import { Reveal } from './Reveal';
import { ContactForm } from './ContactForm';

export function Contact() {
  return (
    <section id="contact" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-12 md:grid-cols-2 md:items-start">
          <div>
            <Reveal>
              <p className="eyebrow">03 — Contact</p>
              <h2 className="section-title mt-2">
                Punya ide? <span className="text-primary">Ngobrol yuk</span>.
              </h2>
              <p className="mt-4 max-w-md text-[16px] leading-[26px] text-on-surface/70">
                Terbuka untuk kolaborasi desain, kebutuhan publikasi &amp; dokumentasi
                acara, atau sekadar tukar pikiran soal pixel-art dan web.
              </p>
            </Reveal>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {CONTACT_LINKS.map((link, i) => (
                <Reveal key={link.label} delay={i * 70}>
                  <a
                    href={link.href}
                    target={link.href.startsWith('http') ? '_blank' : '_self'}
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 rounded-xl border border-on-surface/10 bg-surface p-4 shadow-paper transition duration-300 hover:-translate-y-1 hover:border-primary/30"
                  >
                    <div
                      className={`grid h-11 w-11 shrink-0 place-items-center rounded-md ${ACCENT_BG[link.accent]}`}
                    >
                      <PixelSprite
                        rows={link.sprite}
                        color={ACCENT_HEX[link.accent]}
                        px={4}
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-widest text-on-surface/40">
                        {link.label}
                      </p>
                      <p className="truncate text-[14px] font-semibold">{link.value}</p>
                    </div>
                    <span className="ml-auto text-primary transition group-hover:translate-x-1">
                      →
                    </span>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}