import { Link } from "@tanstack/react-router";
import logo from "@/assets/logo-round.jpg.asset.json";
import { useI18n } from "@/i18n";
import { WHATSAPP_DISPLAY, whatsappLink } from "@/lib/site";

export function SiteFooter() {
  const { t } = useI18n();
  return (
    <footer className="mt-24 bg-navy text-background">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-[1.4fr_1fr_1fr] md:px-10">
        <div>
          <div className="flex items-center gap-4">
            <img src={logo.url} alt="" width={96} height={96} loading="lazy" className="size-16 rounded-full" />
            <div>
              <p className="font-serif text-2xl">Spirit of Jerusalem</p>
              <p className="text-[0.65rem] tracking-[0.26em] text-gold uppercase">{t.common.tagline}</p>
            </div>
          </div>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-background/70">{t.common.footerLine}</p>
          <p className="mt-6 font-serif text-xl text-gold italic">Souvenir · Forever · Love</p>
        </div>
        <nav aria-label={t.common.explore} className="flex flex-col gap-3 text-sm">
          <p className="mb-2 text-[0.65rem] tracking-[0.26em] text-gold uppercase">{t.common.explore}</p>
          <Link to="/custom-preservation" className="link-line w-fit text-background/80">{t.nav.custom}</Link>
          <Link to="/shop" className="link-line w-fit text-background/80">{t.nav.shop}</Link>
          <Link to="/about" className="link-line w-fit text-background/80">{t.nav.about}</Link>
          <Link to="/faq" className="link-line w-fit text-background/80">{t.nav.faq}</Link>
        </nav>
        <nav aria-label={t.common.studio} className="flex flex-col gap-3 text-sm">
          <p className="mb-2 text-[0.65rem] tracking-[0.26em] text-gold uppercase">{t.common.studio}</p>
          <Link to="/contact" className="link-line w-fit text-background/80">{t.nav.contact}</Link>
          <Link to="/shipping-returns" className="link-line w-fit text-background/80">{t.nav.shipping}</Link>
          <a
            href={whatsappLink(t.common.whatsappGreeting)}
            target="_blank"
            rel="noopener noreferrer"
            className="link-line w-fit text-background/80"
          >
            WhatsApp · <span dir="ltr">{WHATSAPP_DISPLAY}</span>
          </a>
        </nav>
      </div>
      <div className="border-t border-background/15">
        <p className="mx-auto max-w-7xl px-5 py-6 text-xs text-background/55 md:px-10">
          © Spirit of Jerusalem. {t.common.rights}
        </p>
      </div>
    </footer>
  );
}
