import Link from "next/link";
import { Computer, Mail, Phone, MapPin } from "lucide-react";
import { ROUTES } from "@/constants/routes";

const exploreLinks = [
  { label: "Products", href: ROUTES.products },
  { label: "Orders", href: ROUTES.orders },
  { label: "Cart", href: ROUTES.cart },
];

const accountLinks = [
  { label: "Sign in", href: ROUTES.login },
  { label: "Create account", href: ROUTES.register },
  { label: "Profile", href: ROUTES.profile },
];

export function Footer() {
  return (
    <footer className="border-border/80 border-t bg-muted/40">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.5fr_1fr_1fr_1.5fr] lg:px-8">
        <div className="space-y-4">
          <Link
            href={ROUTES.home}
            className="group inline-flex items-center gap-2.5"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[linear-gradient(140deg,oklch(0.55_0.18_250),oklch(0.65_0.16_190))] text-sm font-bold text-white shadow-md">
              <Computer className="size-5" strokeWidth={2.5} />
            </span>
            <span className="font-heading text-base font-bold tracking-tight">
              SVC Store
            </span>
          </Link>
          <p className="text-muted-foreground max-w-xs text-sm leading-relaxed">
            Cambodia&apos;s trusted destination for computers, accessories, and
            gaming gear. Fast delivery, transparent pricing, and quality
            support.
          </p>
          <div className="flex flex-col gap-2 text-sm text-muted-foreground">
            <a
              href="mailto:support@svcstore.com"
              className="hover:text-foreground inline-flex items-center gap-2 transition-colors"
            >
              <Mail className="size-4" />
              support@svcstore.com
            </a>
            <a
              href="tel:+85512345678"
              className="hover:text-foreground inline-flex items-center gap-2 transition-colors"
            >
              <Phone className="size-4" />
              +855 12 345 678
            </a>
            <span className="inline-flex items-center gap-2">
              <MapPin className="size-4" />
              Phnom Penh, Cambodia
            </span>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold tracking-tight">Explore</p>
          <div className="mt-4 grid gap-2.5 text-sm">
            {exploreLinks.map((link) => (
              <Link
                key={link.href}
                className="text-muted-foreground hover:text-foreground transition-colors"
                href={link.href}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold tracking-tight">Account</p>
          <div className="mt-4 grid gap-2.5 text-sm">
            {accountLinks.map((link) => (
              <Link
                key={link.href}
                className="text-muted-foreground hover:text-foreground transition-colors"
                href={link.href}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold tracking-tight">Stay updated</p>
          <p className="text-muted-foreground mt-4 max-w-sm text-sm leading-relaxed">
            Subscribe to our newsletter for the latest products, deals, and
            tech tips.
          </p>
          <form className="mt-4 flex gap-2" action="#">
            <input
              type="email"
              placeholder="Enter your email"
              className="border-input bg-background h-10 flex-1 rounded-lg border px-3 text-sm outline-none transition-colors focus:border-primary/60 focus:ring-[3px] focus:ring-primary/20"
            />
            <button
              type="submit"
              className="bg-primary text-primary-foreground h-10 rounded-lg px-4 text-sm font-semibold transition-colors hover:bg-primary/90"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
      <div className="border-border/60 border-t">
        <div className="text-muted-foreground mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs sm:flex-row sm:px-6 lg:px-8">
          <span>© {new Date().getFullYear()} SVC Store. All rights reserved.</span>
          <span>Built for modern shopping.</span>
        </div>
      </div>
    </footer>
  );
}
