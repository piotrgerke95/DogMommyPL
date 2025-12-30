import Link from "next/link";
import { Facebook, Instagram, Mail, Youtube } from "lucide-react";

const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://instagram.com", Icon: Instagram },
  { label: "Facebook", href: "https://facebook.com", Icon: Facebook },
  { label: "YouTube", href: "https://youtube.com", Icon: Youtube },
] as const;

export default function Footer() {
  return (
    <footer className="border-t border-black/10 bg-background">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <section aria-label="O nas">
            <h2 className="text-sm font-semibold tracking-tight">O nas</h2>
            <p className="mt-3 text-sm leading-6 text-foreground/70">
              Dog Mommy to sklep stworzony z myślą o codziennym komforcie psów i
              ich opiekunów. Wybieramy rzeczy praktyczne, trwałe i po prostu
              ładne.
            </p>
          </section>

          <section aria-label="Obsługa klienta">
            <h2 className="text-sm font-semibold tracking-tight">
              Obsługa Klienta
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link
                  href="/dostawa-i-zwroty"
                  className="text-foreground/70 hover:text-foreground"
                >
                  Dostawa i zwroty
                </Link>
              </li>
              <li>
                <Link
                  href="/regulamin"
                  className="text-foreground/70 hover:text-foreground"
                >
                  Regulamin
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  className="text-foreground/70 hover:text-foreground"
                >
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  href="/kontakt"
                  className="text-foreground/70 hover:text-foreground"
                >
                  Kontakt
                </Link>
              </li>
            </ul>
          </section>

          <section aria-label="Newsletter">
            <h2 className="text-sm font-semibold tracking-tight">Newsletter</h2>
            <p className="mt-3 text-sm leading-6 text-foreground/70">
              Nowości, promocje i porady dla Dog Moms & Dog Dads. Zero spamu —
              tylko konkrety.
            </p>

            <form className="mt-4 flex gap-2" action="#" method="post">
              <label htmlFor="newsletter-email" className="sr-only">
                Email
              </label>
              <input
                id="newsletter-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="Twój email"
                className="h-10 w-full rounded-md border border-black/10 bg-background px-3 text-sm text-foreground placeholder:text-foreground/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/20"
              />
              <button
                type="submit"
                className="inline-flex h-10 items-center justify-center rounded-md bg-foreground px-4 text-sm font-medium text-background hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/20"
              >
                Zapisz się
              </button>
            </form>
            <p className="mt-2 flex items-center gap-2 text-xs text-foreground/60">
              <Mail className="h-4 w-4" aria-hidden="true" />
              Możesz wypisać się w każdej chwili.
            </p>
          </section>

          <section aria-label="Social media">
            <h2 className="text-sm font-semibold tracking-tight">Social</h2>
            <div className="mt-3 flex items-center gap-3">
              {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md text-foreground/70 hover:bg-black/5 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/20"
                  aria-label={label}
                  title={label}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </section>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-black/10 pt-6 text-sm text-foreground/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Dog Mommy. Wszelkie prawa zastrzeżone.</p>
          <p className="text-foreground/60">
            Projekt i wdrożenie: Dog Mommy Team
          </p>
        </div>
      </div>
    </footer>
  );
}

