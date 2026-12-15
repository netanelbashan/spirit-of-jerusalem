import { Link } from "@tanstack/react-router";
import { logo } from "@/lib/images";
import { useI18n } from "@/i18n";
import { WHATSAPP_DISPLAY, whatsappLink } from "@/lib/site";

export function SiteFooter() {
  const { t } = useI18n();
  return (
    <footer className="mt-16 bg-navy md:mt-24 text-background">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-10 px-5 py-12 md:grid-cols-[1.4fr_1fr_1fr] md:py-16 md:px-10">
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-4">
            <img
              src={logo.url}
              alt=""
              width={96}
              height={96}
              loading="lazy"
              className="size-16 rounded-full"
            />
            <div>
              <p className="font-serif text-2xl">Spirit of Jerusalem</p>
              <p className="text-sm text-gold">{t.common.tagline}</p>
            </div>
          </div>
          <p className="mt-5 max-w-sm leading-relaxed text-background/70">{t.common.footerLine}</p>
          <p className="mt-6 font-serif text-xl text-gold">Souvenir · Forever · Love</p>
        </div>
        <nav aria-label={t.common.explore} className="flex flex-col gap-3">
          <p className="mb-1 text-gold">{t.common.explore}</p>
          <Link to="/custom-preservation" className="link-line w-fit text-background/90">
            {t.nav.custom}
          </Link>
          <Link to="/family-keepsakes" className="link-line w-fit text-background/90">
            {t.nav.family}
          </Link>
          <Link to="/shop" className="link-line w-fit text-background/90">
            {t.nav.shop}
          </Link>
          <Link to="/about" className="link-line w-fit text-background/90">
            {t.nav.about}
          </Link>
          <Link to="/faq" className="link-line w-fit text-background/90">
            {t.nav.faq}
          </Link>
        </nav>
        <nav aria-label={t.common.studio} className="flex flex-col gap-3">
          <p className="mb-1 text-gold">{t.common.studio}</p>
          <Link to="/contact" className="link-line w-fit text-background/90">
            {t.nav.contact}
          </Link>
          <Link to="/shipping-returns" className="link-line w-fit text-background/90">
            {t.nav.shipping}
          </Link>
          <a
            href={whatsappLink(t.common.whatsappGreeting)}
            target="_blank"
            rel="noopener noreferrer"
            className="link-line w-fit text-background/90"
          >
            WhatsApp{" "}
            <span dir="ltr" className="whitespace-nowrap">
              {WHATSAPP_DISPLAY}
            </span>
          </a>
        </nav>
      </div>
      <div className="border-t border-background/15">
        <p className="mx-auto max-w-7xl px-5 py-6 text-sm text-background/70 md:px-10">
          © Spirit of Jerusalem. {t.common.rights}
        </p>
      </div>
    </footer>
  );
}
