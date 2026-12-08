import { FloatingWhatsApp } from "@/components/layout/floating-whatsapp";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { TopBar } from "@/components/layout/top-bar";
import { whatsappMessageUrl } from "@/lib/whatsapp";

/**
 * Layout публичной части сайта (шапка + подвал).
 * Новые публичные страницы кладутся рядом: (site)/about/page.tsx → /about.
 * Разделы с другим оформлением (личный кабинет, админка) — в отдельных
 * группах, например (account)/ или (admin)/, со своим layout.
 */
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      {/* Первая остановка Tab: с клавиатуры не нужно проходить шапку на каждой странице */}
      <a
        href="#main"
        className="fixed top-3 left-3 z-60 -translate-y-24 rounded-btn bg-ink px-4 py-3 font-semibold text-white focus:translate-y-0 focus:outline-2 focus:outline-offset-2 focus:outline-brand"
      >
        Перейти к содержанию
      </a>
      <TopBar />
      <Header />
      <main
        id="main"
        tabIndex={-1}
        className="flex-1 scroll-mt-16 focus:outline-none md:scroll-mt-18"
      >
        {children}
      </main>
      <Footer />
      <FloatingWhatsApp href={whatsappMessageUrl("general")} />
    </>
  );
}
